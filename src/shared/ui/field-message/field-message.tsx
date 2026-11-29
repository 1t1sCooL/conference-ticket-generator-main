import { FunctionalComponent, h } from '@stencil/core';
import { InfoIcon } from '../info-icon/info-icon';

export type FieldMessageTone = 'hint' | 'error';

export interface FieldMessageProps {
  tone: FieldMessageTone;
  message: string;
}

export const FieldMessage: FunctionalComponent<FieldMessageProps> = ({ tone, message }) => (
  <p class={{ 'field-message': true, 'field-message--error': tone === 'error' }}>
    <InfoIcon class="field-message__icon" />
    <span class="field-message__text">{message}</span>
  </p>
);
