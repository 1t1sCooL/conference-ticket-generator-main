import { Component, Event, EventEmitter, Method, Prop, h } from '@stencil/core';
import { FieldMessage } from '../field-message/field-message';

export interface TextFieldChange {
  name: string;
  value: string;
}

@Component({
  tag: 'ctg-text-field',
  styleUrls: ['ctg-text-field.css', '../field-label/field-label.css', '../field-message/field-message.css'],
  scoped: true,
})
export class CtgTextField {
  private input?: HTMLInputElement;

  @Prop() fieldId!: string;
  @Prop() name!: string;
  @Prop() label!: string;
  @Prop() type: 'text' | 'email' = 'text';
  @Prop() value = '';
  @Prop() placeholder?: string;
  @Prop() autocomplete?: string;
  @Prop() keyboard?: 'text' | 'email';
  @Prop() error?: string;

  @Event({ eventName: 'ctgValueChange' }) valueChange!: EventEmitter<TextFieldChange>;

  @Method()
  async setFocus(): Promise<void> {
    this.input?.focus();
  }

  private handleInput = (event: Event): void => {
    const { value } = event.target as HTMLInputElement;
    this.valueChange.emit({ name: this.name, value });
  };

  private setInputRef = (element?: HTMLInputElement): void => {
    this.input = element;
  };

  render() {
    const messageId = `${this.fieldId}-message`;

    return (
      <div class="text-field">
        <label class="field-label" htmlFor={this.fieldId}>
          {this.label}
        </label>
        <input
          ref={this.setInputRef}
          class={{ 'text-field__input': true, 'text-field__input--invalid': Boolean(this.error) }}
          id={this.fieldId}
          name={this.name}
          type={this.type}
          value={this.value}
          placeholder={this.placeholder}
          autocomplete={this.autocomplete}
          inputMode={this.keyboard}
          spellcheck={false}
          aria-invalid={this.error ? 'true' : 'false'}
          aria-describedby={messageId}
          onInput={this.handleInput}
        />
        <div id={messageId} aria-live="polite">
          {this.error && <FieldMessage tone="error" message={this.error} />}
        </div>
      </div>
    );
  }
}
