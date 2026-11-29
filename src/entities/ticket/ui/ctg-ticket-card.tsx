import { Component, Prop, h } from '@stencil/core';
import { CONFERENCE } from '../../../shared/config';
import { assetUrl } from '../../../shared/lib/asset-url';
import type { Ticket } from '../model/ticket';

@Component({
  tag: 'ctg-ticket-card',
  styleUrl: 'ctg-ticket-card.css',
  scoped: true,
})
export class CtgTicketCard {
  @Prop() ticket!: Ticket;

  render() {
    const { fullName, github, avatarUrl, number } = this.ticket;

    return (
      <article class="ticket" aria-label={`${CONFERENCE.name} ticket for ${fullName}`}>
        <div class="ticket__event">
          <img class="ticket__mark" src={assetUrl('logo-mark.svg')} alt="" width="40" height="40" />
          <div class="ticket__event-info">
            <p class="ticket__title">{CONFERENCE.name}</p>
            <p class="ticket__meta">
              <span>{CONFERENCE.date}</span>
              <span class="ticket__separator" aria-hidden="true">
                /
              </span>
              <span>{CONFERENCE.location}</span>
            </p>
          </div>
        </div>
        <div class="ticket__attendee">
          <img class="ticket__avatar" src={avatarUrl} alt="" width="80" height="80" />
          <div class="ticket__person">
            <p class="ticket__name">{fullName}</p>
            <p class="ticket__github">
              <img class="ticket__github-icon" src={assetUrl('icon-github.svg')} alt="GitHub:" width="22" height="23" />
              <span>{github}</span>
            </p>
          </div>
        </div>
        <p class="ticket__number">
          <span class="visually-hidden">Ticket number </span>
          {number}
        </p>
      </article>
    );
  }
}
