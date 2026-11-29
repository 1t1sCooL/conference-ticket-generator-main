import { Component, State, h } from '@stencil/core';
import type { Ticket } from '../../../entities/ticket';

@Component({
  tag: 'ctg-ticket-generator-page',
  styleUrl: 'ctg-ticket-generator-page.css',
  scoped: true,
})
export class CtgTicketGeneratorPage {
  @State() ticket: Ticket | null = null;

  private handleTicketGenerate = (event: CustomEvent<Ticket>): void => {
    this.ticket = event.detail;
  };

  render() {
    return (
      <div class="page">
        <ctg-page-decor />
        <ctg-site-header class="page__header" />
        <main class="page__main">
          {this.ticket ? (
            <ctg-ticket-confirmation ticket={this.ticket} />
          ) : (
            <ctg-ticket-form onCtgTicketGenerate={this.handleTicketGenerate} />
          )}
        </main>
        <ctg-site-footer class="page__footer" />
      </div>
    );
  }
}
