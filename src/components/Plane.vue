<template>
  <svg
    class="flight"
    viewBox="0 0 130 66"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      d="M3 60C26 61 59 46 48 33C39 22 20 36 32 47C42 56 65 52 86 32"
      stroke-width="1.15"
      stroke-dasharray="3 4.5"
    />
    <g class="plane" stroke-width="1.3">
      <path d="M77 16 125 4 106 35 96 28 88 35 88 23Z" />
      <path d="M88 23 125 4 93 26 88 35M93 26 96 28" />
    </g>
  </svg>
</template>

<style scoped>
.flight {
  width: 2.23em;
  margin-left: 0.24em;
  align-self: end;
  transform: translateY(-0.12em);
  overflow: visible;
}
@media (prefers-reduced-motion: no-preference) {
  .plane {
    animation: drift 5s ease-in-out infinite;
  }
  .flight:hover .plane {
    animation: fly 1.5s ease-in-out;
  }
  @keyframes drift {
    50% {
      transform: translate(2px, -3px);
    }
  }
  @keyframes fly {
    35% {
      transform: translate(22px, -13px);
      opacity: 0;
    }
    36% {
      transform: translate(-12px, 6px);
      opacity: 0;
    }
    85%,
    100% {
      transform: translate(0, 0);
    }
  }
}
</style>
