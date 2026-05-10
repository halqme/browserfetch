<script setup lang="ts">
import { computed } from "vue";

type OS = "macOS" | "Windows" | "Linux" | "Android" | "iOS" | "default";

const props = withDefaults(
  defineProps<{
    os?: string;
  }>(),
  {
    os: "default",
  },
);

const normalizedOS = computed((): OS => {
  const osMap: Record<string, OS> = {
    macOS: "macOS",
    Mac: "macOS",
    Windows: "Windows",
    Linux: "Linux",
    Android: "Android",
    iOS: "iOS",
    iPadOS: "iOS",
  };
  return osMap[props.os] || "default";
});

const asciiArt = computed(() => {
  const arts: Record<OS, string> = {
    macOS: `                     ..'
                 ,xNMM.
               .OMMMMo
               lMM"
     .;loddo:.  .olloddol;.
   cKMMMMMMMMMMNWMMMMMMMMMM0:
 .KMMMMMMMMMMMMMMMMMMMMMMMWd.
 XMMMMMMMMMMMMMMMMMMMMMMMX.
;MMMMMMMMMMMMMMMMMMMMMMMM:
:MMMMMMMMMMMMMMMMMMMMMMMM:
.MMMMMMMMMMMMMMMMMMMMMMMMX.
 kMMMMMMMMMMMMMMMMMMMMMMMMWd.
 'XMMMMMMMMMMMMMMMMMMMMMMMMMMk
  'XMMMMMMMMMMMMMMMMMMMMMMMMK.
    kMMMMMMMMMMMMMMMMMMMMMMd
     ;KMMMMMMMWXXWMMMMMMMk.
       "cooc*"    "*coo'"`,
    Windows: `        ,.=:!!t3Z3z.,
       :tt:::tt333EE3
       Et:::ztt33EEEL @Ee.,      ..,
       ;tt:::tt333EE7 ;EEEEEEttttt33#
       :Et:::zt33EEQ. $EEEEEttttt33QL
       it::::tt333EEF @EEEEEEttttt33F
      ;3=^*\`"*4EEV :EEEEEEttttt33@.
      ,.=::::!t=., \` @EEEEEEtttz33QF
     ;::::::::zt33)   "4EEEtttttji3P*
    :t::::::::tt33.$4:Z3z..   \`\`,..g.
    i::::::::zt33F AEEEtttt::::ztF
   ;:::::::::t33V ;EEEttttt::::t3
   E::::::::zt33L @EEEtttt::::z3F
  {3=^*\`"*4E3) ;EEEtttt:::::tZ\`
              \`$4 :EEEEtttt::::z7
                  "VEzjt:;;z>*\`\``,
    Linux: `        #####
       #######
       ##O##$O##
       #$##$###$#
     ##$###$###$##
    ###############
    ###############
    ###############
   ##$##$###$##$##
  ######$#####$######
  #######$#####$#######
    #####$#######$#####`,
    Android: `              ..
            .PLw..
         .P:.  .:w.
        w::     ::
        w::      ::
       w::   ..   ::
      .::.  .PLw.:.
       :w..      ..
        ..`,
    iOS: `              .-.
              (   )
               '-'
            .--.      .--.
           (    )    (    )
            '--'      '--'
      .--.      .--.      .--.
     (    )    (    )    (    )
      '--'      '--'      '--'`,
    default: `                    ..,
                  .:nNMNMMMMMNmn:,.
               .:nMMMMMMMMMMMMMMMMMmn:,
             .nMMMMMMMMMMMMMMMMMMMMMMMm.
            .MMMMMMMMMMMMMMMMMMMMMMMMMMM.
            MMMMMMMMMMMMMMMMMMMMMMMMMMMMM
           .MMMMMMMMMMMMMMMMMMMMMMMMMMMMM.
           .MMMMMMMMMMMMMMMMMMMMMMMMMMMMM.
           .MMMMMMMMMMMMMMMMMMMMMMMMMMMMM.
           .MMMMMMMMMMMMMMMMMMMMMMMMMMMMM.
            MMMMMMMMMMMMMMMMMMMMMMMMMMMMM
            .MMMMMMMMMMMMMMMMMMMMMMMMMMM.
             .NMMMMMMMMMMMMMMMMMMMMMMMMN.
               .:NMMMMMMMMMMMMMMMMMMN:.
                   ..,::://::,..`,
  };

  return arts[normalizedOS.value];
});
</script>

<template>
  <div>
    <pre>&nbsp;</pre>
    <pre class="ascii">{{ asciiArt }}</pre>
  </div>
</template>

<style scoped>
.ascii {
  font-family:
    "SF Mono", "Monaco", "Inconsolata", "Fira Mono", "Droid Sans Mono", "Source Code Pro", monospace;
  font-size: 11px;
  line-height: 1.15;
  color: #bf616a;
  flex-shrink: 0;
  margin: 0;
  white-space: pre;
}

@media (max-width: 1024px) {
  .ascii {
    font-size: 9px;
  }
}
</style>
