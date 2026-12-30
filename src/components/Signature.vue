<template>
  <svg viewBox="0 0 260 126" aria-hidden="true" focusable="false" fill="currentColor" class="signature">
    <g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path
        class="initial"
        pathLength="1"
        d="M27 49 C10 51 37 29 72 21 C103 14 108 26 87 40 C71 51 54 54 62 38
           C67 28 88 3 88 16 C88 29 58 95 30 111 C4 126 -5 107 17 90 C39 73 68 70 80 62"
      />
      <path
        class="letters"
        pathLength="1"
        d="M100 59 C95 45 63 85 82 80 C89 78 98 65 103 56 C98 68 91 81 104 76
           C112 73 123 51 118 52 C114 55 125 54 131 53 C138 54 121 68 115 75
           C129 68 143 76 122 91 C99 107 110 90 117 85 C135 73 154 54 150 49
           C144 45 147 56 161 49 C177 43 155 61 151 69 C171 60 170 76 149 88
           C134 96 145 79 159 73 C169 67 175 63 179 57 C187 58 200 41 192 42
           C184 43 166 69 185 65 C194 63 204 51 210 40 Q202 52 200 63
           C205 56 221 37 226 39 C233 41 209 65 231 56 C239 53 246 48 254 48"
      />
    </g>
    <!-- Tapered downstrokes give the ink a little weight as each pen stroke settles. -->
    <path
      class="initial-ink"
      d="M87 12 C99 14 60 97 26 113 C52 95 83 30 87 12Z
         M17 90 C5 100 4 113 14 115 C1 115 1 101 17 90Z"
    />
    <path
      class="letters-ink"
      d="M99 57 C92 50 69 76 80 80 C68 78 86 50 99 57Z
         M103 56 C102 65 94 77 100 77 C90 78 97 67 103 56Z
         M132 52 C140 54 120 72 115 75 C117 70 131 57 132 52Z
         M122 73 C140 69 137 87 113 96 C134 82 131 74 122 73Z
         M164 48 C169 47 169 51 151 70 C151 65 164 51 164 48Z
         M155 67 C171 59 174 77 145 90 C161 77 170 66 155 67Z
         M192 42 C183 41 166 66 184 65 C176 65 182 48 192 42Z
         M210 40 Q207 50 201 63 L199 61 Q199 55 210 40Z
         M226 39 C235 40 218 57 224 58 C215 58 227 40 226 39Z"
    />
  </svg>
</template>

<style scoped>
.signature {
  display: block;
  width: 100%;
  height: auto;
}

@media (prefers-reduced-motion: no-preference) {
  .initial,
  .letters {
    stroke-dasharray: 1 1.1;
    animation: write 800ms cubic-bezier(0.28, 0.12, 0.6, 1) both;
  }

  .letters {
    animation: write 1.1s cubic-bezier(0.27, 0.09, 0.64, 1) 760ms both;
  }

  .initial-ink,
  .letters-ink {
    animation: settle 220ms ease-out 670ms both;
  }

  .letters-ink {
    animation-delay: 1.78s;
  }
}

@keyframes write {
  from {
    stroke-dashoffset: 1.05;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes settle {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
