import { Component, h } from '@stencil/core';

@Component({ tag: 'ctg-app' })
export class CtgApp {
  render() {
    return <ctg-ticket-generator-page />;
  }
}
