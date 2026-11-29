import { FunctionalComponent, h } from '@stencil/core';

export const InfoIcon: FunctionalComponent<{ class?: string }> = (props) => (
  <svg
    class={props.class}
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
  >
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z" />
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M8.004 10.462V7.596M8 5.569v-.042" />
  </svg>
);
