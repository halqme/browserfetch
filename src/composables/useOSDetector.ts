import { computed } from "vue";
import type { Ref } from "vue";
import type { InfoItem } from "./useSystemInfo";

export function useOSDetector(info: Ref<InfoItem[]>) {
  const detectedOS = computed(() => {
    const osItem = info.value.find((item) => item.label === "OS");
    return String(osItem?.value || "default");
  });

  return {
    detectedOS,
  };
}
