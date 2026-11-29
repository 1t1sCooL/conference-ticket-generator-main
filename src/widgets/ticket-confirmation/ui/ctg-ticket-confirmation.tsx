import { Component, Prop, h } from '@stencil/core';
import type { Ticket } from '../../../entities/ticket';

@Component({
  tag: 'ctg-ticket-confirmation',
  styleUrls: ['../../../shared/ui/page-intro/page-intro.css', 'ctg-ticket-confirmation.css'],
  scoped: true,
})
export class CtgTicketConfirmation {
  private heading?: HTMLHeadingElement;

  @Prop() ticket!: Ticket;

  componentDidLoad() {
    this.heading?.focus();
  }

  private setHeadingRef = (element?: HTMLHeadingElement): void => {
    this.heading = element;
  };

  render() {
    const { fullName, email } = this.ticket;

    return (
      <section class="confirmation" aria-labelledby="confirmation-title">
        <header class="page-intro">
          <h1 class="page-intro__title" id="confirmation-title" tabIndex={-1} ref={this.setHeadingRef}>
            Congrats, <span class="page-intro__gradient">{fullName}</span>! Your ticket is ready.
          </h1>
          <p class="page-intro__text confirmation__text">
            We've emailed your ticket to <span class="page-intro__accent">{email}</span> and will send updates in the run
            up to the event.
          </p>
        </header>
        <ctg-ticket-card class="confirmation__ticket" ticket={this.ticket} />
      </section>
    );
  }
}
