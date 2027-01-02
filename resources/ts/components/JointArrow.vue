<template>
  <span aria-hidden="true" class="joint-arrow shrink-0 h-px w-4 text-neutral-400">
    <span class="joint-arrow-line" />
    <span class="joint-arrow-head" />
  </span>
</template>

<style>
.joint-arrow {
  --arrow-head-length: 700cqh;

  position: relative;
  container-type: size;

  > .joint-arrow-head {
    position: absolute;
    inset: 0;
    &::before, &::after {
      content: '';
      position: absolute;
      width: var(--arrow-head-length);
      height: 100%;
      background: currentColor;
      right: 0;
    }
    &::before {
      top: 50%;
      transform-origin: right top;
      rotate: 45deg;
    }
    &::after {
      bottom: 50%;
      transform-origin: right bottom;
      rotate: -45deg;
    }
  }

  > .joint-arrow-line {
    position: absolute;
    inset: 0;
    right: 50cqh;
    background: currentColor;
  }
}
</style>
