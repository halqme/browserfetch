# BrowserFetch 詳細診断ページ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップを fastfetch 風の要約に絞り、詳細ページで取得可否と理由を見せる診断ビューを追加する。

**Architecture:** 取得ロジックは共通のデータ定義にまとめ、トップと詳細で表示方法だけを変える。URL クエリでビューを切り替え、SPA 依存を増やさずに共有しやすい導線にする。詳細ページはカテゴリ別カードで `取得可 / 条件付き / 取得不可` を示す。

**Tech Stack:** Vue 3 `<script setup>`, TypeScript, Vite, Vitest, 純ブラウザ API, Bun, Wrangler

## Global Constraints

- トップページを fastfetch らしい概要表示として維持する
- 詳細ページで各情報の取得可否を分かりやすく示す
- 取れない項目を失敗ではなく、ブラウザの制約として説明できるようにする
- スコア化やランキング化をしない
- 長文の解説記事化をしない
- フィルタや検索を追加しない
- 取得ロジックを全面的に書き換えない
- トップページは fastfetch に近い定番情報へ絞る
- 詳細ページはカテゴリ別カードで表示する
- 各項目にステータスを付ける: `取得可`, `条件付き`, `取得不可`
- 必要に応じて短い理由を添える
- トップ/詳細の切り替えは URL クエリで行う
- `bun run build` が通ること
- ブラウザでトップページと詳細ページを手動確認すること
- 代表的な未対応環境では、`unavailable` と理由が表示されること

---

### Task 1: 診断データモデルとテスト基盤を導入する

**Files:**
- Modify: `package.json`
- Modify: `src/composables/useSystemInfo.ts`
- Create: `src/composables/info/types.ts`
- Create: `src/composables/info/catalog.ts`
- Create: `src/composables/info/catalog.test.ts`

**Interfaces:**
- Consumes: 既存の `getOSInfo()`, `getBrowserInfo()`, `getScreenInfo()` などの各取得関数
- Produces: `InfoStatus` / `InfoCategory` / `DiagnosticItem` / `DiagnosticSources` の型と、カテゴリ・ステータス付きの情報一覧

- [ ] **Step 1: 失敗するテストを先に書く**

`src/composables/info/catalog.test.ts` を追加し、`buildDiagnostics()` が入力に応じてステータスを付けることを確認する。

```ts
import { describe, expect, it } from "vitest";
import { buildDiagnostics } from "./catalog";

describe("buildDiagnostics", () => {
  it("marks unavailable items and keeps top items", () => {
    const diagnostics = buildDiagnostics({
      os: "macOS",
      host: "local",
      browser: { engine: "WebKit", browser: "Safari", version: "18" },
      display: {
        resolution: "1440x900",
        orientation: "landscape",
        colorDepth: 24,
        pixelRatio: 2,
        theme: "dark",
      },
      hardware: {
        cpuCores: 8,
        memory: "16 GB",
        jsMemory: "—",
        gpu: "Apple GPU",
        gpuVendor: "Apple",
        webgl: "WebGL 2",
        battery: null,
        touch: "No",
        maxTouchPoints: 0,
        vibration: "No",
      },
      network: {
        connection: "wifi",
        online: "Yes",
        referrer: "",
      },
      storage: {
        cookies: "Enabled",
        localStorage: "Enabled",
        sessionStorage: "Enabled",
        indexedDB: "Enabled",
        pdfViewer: "Enabled",
      },
      features: {
        webdriver: "No",
        doNotTrack: "1",
        webAssembly: "Yes",
        serviceWorker: "Yes",
        geolocation: "available",
        bluetooth: "unavailable",
        usb: "unavailable",
        serial: "unavailable",
      },
    });

    expect(diagnostics.some((item) => item.label === "OS" && item.showOnTop)).toBe(true);
    expect(diagnostics.some((item) => item.label === "USB" && item.status === "unavailable")).toBe(true);
  });
});
```

- [ ] **Step 2: 既存の取得データを受け取る純関数を実装する**

```ts
export type InfoStatus = "available" | "conditional" | "unavailable";

export type InfoCategory =
  | "System"
  | "Browser"
  | "Display"
  | "Hardware"
  | "Platform"
  | "Storage / Privacy"
  | "Web APIs";

export interface DiagnosticItem {
  label: string;
  category: InfoCategory;
  value: string | number;
  status: InfoStatus;
  reason?: string;
  showOnTop: boolean;
}

export interface DiagnosticSources {
  os: string;
  host: string;
  browser: {
    engine: string;
    browser: string;
    version: string;
  };
  display: {
    resolution: string;
    orientation: string;
    colorDepth: string | number;
    pixelRatio: string | number;
    theme: string;
  };
  hardware: {
    cpuCores: string | number;
    memory: string;
    jsMemory: string;
    gpu: string;
    gpuVendor: string;
    webgl: string;
    battery: string | null;
    touch: string;
    maxTouchPoints: string | number;
    vibration: string;
  };
  network: {
    connection: string;
    online: string;
    referrer: string;
  };
  storage: {
    cookies: string;
    localStorage: string;
    sessionStorage: string;
    indexedDB: string;
    pdfViewer: string;
  };
  features: {
    webdriver: string;
    doNotTrack: string;
    webAssembly: string;
    serviceWorker: string;
    geolocation: string;
    bluetooth: string;
    usb: string;
    serial: string;
  };
}

export function buildDiagnostics(sources: DiagnosticSources): DiagnosticItem[];
export function groupDiagnosticsByCategory(items: DiagnosticItem[]): Record<InfoCategory, DiagnosticItem[]>;
```

`buildDiagnostics()` は、既存の各 `get*()` を `useSystemInfo()` 側で集めた値を受け取って一覧化する。`showOnTop: true` はトップ用の項目だけに付ける。

- [ ] **Step 3: `useSystemInfo` をトップ用と詳細用で再利用できる形に整える**

`useSystemInfo()` は `diagnostics` と `topInfo` を返す。トップ表示用は `showOnTop: true` のみ抽出し、詳細表示用は全件返す。

```ts
return {
  diagnostics,
  topInfo,
  loading,
};
```

- [ ] **Step 4: テストと型の整合を確認する**

実行コマンド:

```bash
bunx vitest run src/composables/info/catalog.test.ts
bun run build
```

期待結果:
- `buildDiagnostics()` のテストが通る
- TypeScript の型エラーが出ない
- 既存の取得モジュールが壊れていない

- [ ] **Step 5: コミットする**

```bash
git add package.json src/composables/useSystemInfo.ts src/composables/info/types.ts src/composables/info/catalog.ts src/composables/info/catalog.test.ts
git commit -m "feat: add diagnostics data model"
```

### Task 2: トップページを要約表示に絞る

**Files:**
- Modify: `src/App.vue`
- Modify: `src/components/AsciiHeader.vue`
- Modify: `src/components/InfoList.vue`

**Interfaces:**
- Consumes: `topInfo`, `detectedOS`
- Produces: fastfetch 風の短い要約一覧と詳細ページへの導線

- [ ] **Step 1: トップで残す項目を固定するテスト観点を決める**

`InfoList` が `topInfo` のみを描画することを前提に、表示項目が 6〜8 件に収まることを確認する。必要なら `topInfo` 生成の順序を固定する。

- [ ] **Step 2: トップ用の表示項目だけを描画する**

`App.vue` 側で `view=detail` がないときだけ既存の fastfetch 風レイアウトを出し、`topInfo` を `InfoList` に渡す。

```vue
<template>
  <div class="fastfetch">
    <div class="content">
      <AsciiHeader :os="detectedOS" />
      <InfoList :info="topInfo" :loading="loading" />
    </div>
  </div>
</template>
```

- [ ] **Step 3: 詳細ページへの導線を追加する**

トップ画面に `/?view=detail` へ移動する軽いリンクを置く。UI は既存のターミナル風デザインを壊さない場所に置く。

- [ ] **Step 4: ASCII アートとラベル表示の崩れを確認する**

実行コマンド:

```bash
bun run build
```

期待結果:
- トップ画面の型エラーなし
- 既存レイアウトが壊れていない

- [ ] **Step 5: コミットする**

```bash
git add src/App.vue src/components/AsciiHeader.vue src/components/InfoList.vue
git commit -m "feat: simplify top summary view"
```

### Task 3: 詳細診断ページを追加する

**Files:**
- Create: `src/components/DiagnosticsPage.vue`
- Create: `src/components/DiagnosticsCard.vue`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `diagnostics`, `loading`
- Produces: カテゴリ別カード表示、取得可否ラベル、短い理由表示

- [ ] **Step 1: 詳細ページ用コンポーネントのテスト観点を決める**

`DiagnosticsCard` は `category` ごとに項目を受け取り、`status` と `reason` を見せる。`DiagnosticsPage` はカテゴリ単位でカードを並べる。

- [ ] **Step 2: カード表示を実装する**

```vue
<script setup lang="ts">
import type { DiagnosticItem } from "../composables/info/types";

defineProps<{
  category: string;
  items: DiagnosticItem[];
}>();
</script>
```

各行は `label`, `value`, `status`, `reason` を表示する。`status` は視覚的に区別できる短いバッジにする。

- [ ] **Step 3: 詳細ページ全体を実装する**

カテゴリごとに `DiagnosticsCard` を並べ、ページ上部にトップへ戻るリンクを置く。`loading` 中は簡単なプレースホルダを表示する。

- [ ] **Step 4: `App.vue` でビュー切り替えを入れる**

URL クエリ `view=detail` を読んで、トップ/詳細を切り替える。`history.pushState()` や `URLSearchParams` を使い、リロード可能な共有 URL にする。

- [ ] **Step 5: 手動確認とビルド検証を行う**

実行コマンド:

```bash
bun run build
```

期待結果:
- トップ `/` が表示される
- 詳細 `/?view=detail` が表示される
- 戻る導線でトップに戻れる

- [ ] **Step 6: コミットする**

```bash
git add src/App.vue src/components/DiagnosticsPage.vue src/components/DiagnosticsCard.vue
git commit -m "feat: add diagnostics detail page"
```

### Task 4: ステータス判定とフォールバックを整える

**Files:**
- Modify: `src/composables/info/browser.ts`
- Modify: `src/composables/info/display.ts`
- Modify: `src/composables/info/hardware.ts`
- Modify: `src/composables/info/network.ts`
- Modify: `src/composables/info/storage.ts`
- Modify: `src/composables/info/features.ts`

**Interfaces:**
- Consumes: 各ブラウザ API の存在確認と取得結果
- Produces: `available / conditional / unavailable` と短い理由

- [ ] **Step 1: 条件付き・非対応の分岐を洗い出す**

各取得関数で、API の存在確認が必要な箇所を列挙する。`navigator.connection`, `navigator.getBattery`, `navigator.usb`, `navigator.serial` のような存在差を中心に確認する。

- [ ] **Step 2: 各取得関数が値だけでなく状態も返せるようにする**

たとえば次の形に揃える。

```ts
export interface DiagnosticValue {
  value: string | number;
  status: "available" | "conditional" | "unavailable";
  reason?: string;
}
```

- [ ] **Step 3: 未対応時の表示文言を統一する**

`ブラウザ非対応` / `HTTPS 限定` / `ユーザー操作が必要` のような短い日本語に統一する。長文は避ける。

- [ ] **Step 4: ビルドして差分を確認する**

実行コマンド:

```bash
bun run build
```

期待結果:
- 条件付き API が `conditional` として扱われる
- 未対応 API が `unavailable` として扱われる
- 既存の表示値が壊れていない

- [ ] **Step 5: コミットする**

```bash
git add src/composables/info/browser.ts src/composables/info/display.ts src/composables/info/hardware.ts src/composables/info/network.ts src/composables/info/storage.ts src/composables/info/features.ts
git commit -m "feat: add diagnostics status metadata"
```

## Self-Check

- Spec の「トップは要約」「詳細は診断」「URL クエリ切り替え」「カテゴリ別カード」「ステータス表示」「短い理由」「ビルド確認」を各タスクでカバーしている
- プレースホルダ文言は残していない
- 型名とデータの流れは Task 1 → Task 2/3 → Task 4 の順に依存が成立する
- 詳細ページ追加が独立した最終成果として成立する
