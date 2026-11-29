import { Component, Event, EventEmitter, Method, Prop, State, h } from '@stencil/core';
import { AVATAR_ACCEPTED_TYPES } from '../../../shared/config';
import { assetUrl } from '../../../shared/lib/asset-url';
import { FieldMessage } from '../../../shared/ui';
import { AVATAR_UPLOAD_COPY } from '../config/copy';
import { hasDraggedFiles, pickFirstFile } from '../lib/pick-file';

@Component({
  tag: 'ctg-avatar-upload',
  styleUrls: [
    'ctg-avatar-upload.css',
    '../../../shared/ui/field-label/field-label.css',
    '../../../shared/ui/field-message/field-message.css',
  ],
  scoped: true,
})
export class CtgAvatarUpload {
  private input?: HTMLInputElement;

  @Prop() inputId = 'avatar';
  @Prop() previewUrl?: string;
  @Prop() error?: string;

  @State() isDragging = false;

  @Event({ eventName: 'ctgAvatarSelect' }) avatarSelect!: EventEmitter<File>;
  @Event({ eventName: 'ctgAvatarRemove' }) avatarRemove!: EventEmitter<void>;

  @Method()
  async setFocus(): Promise<void> {
    this.input?.focus();
  }

  private select = (file: File | null): void => {
    if (file) this.avatarSelect.emit(file);
  };

  private handleChange = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    this.select(pickFirstFile(input.files));
    input.value = '';
  };

  private handleDragOver = (event: DragEvent): void => {
    if (!hasDraggedFiles(event.dataTransfer)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    this.isDragging = true;
  };

  private handleDragLeave = (event: DragEvent): void => {
    const next = event.relatedTarget as Node | null;
    if (next && (event.currentTarget as HTMLElement).contains(next)) return;
    this.isDragging = false;
  };

  private handleDrop = (event: DragEvent): void => {
    event.preventDefault();
    this.isDragging = false;
    this.select(pickFirstFile(event.dataTransfer?.files));
  };

  private handleRemove = (): void => {
    this.avatarRemove.emit();
    this.input?.focus();
  };

  private handleChangeClick = (): void => {
    this.input?.click();
  };

  private setInputRef = (element?: HTMLInputElement): void => {
    this.input = element;
  };

  private renderEmpty = () => (
    <label class="dropzone__trigger" htmlFor={this.inputId}>
      <span class="dropzone__frame">
        <img class="dropzone__icon" src={assetUrl('icon-upload.svg')} alt="" width="30" height="30" />
      </span>
      <span class="dropzone__text">{AVATAR_UPLOAD_COPY.dropzone}</span>
    </label>
  );

  private renderFilled = (previewUrl: string) => [
    <span class="dropzone__frame">
      <img class="dropzone__preview" src={previewUrl} alt={AVATAR_UPLOAD_COPY.previewAlt} width="50" height="50" />
    </span>,
    <div class="dropzone__actions">
      <button class="dropzone__action dropzone__action--remove" type="button" onClick={this.handleRemove}>
        {AVATAR_UPLOAD_COPY.remove}
      </button>
      <button class="dropzone__action dropzone__action--change" type="button" onClick={this.handleChangeClick}>
        {AVATAR_UPLOAD_COPY.change}
      </button>
    </div>,
  ];

  render() {
    const { previewUrl, error, inputId } = this;
    const messageId = `${inputId}-message`;

    return (
      <div class="avatar-upload">
        <label class="field-label" htmlFor={inputId}>
          {AVATAR_UPLOAD_COPY.label}
        </label>
        <div
          class={{ dropzone: true, 'dropzone--dragging': this.isDragging, 'dropzone--filled': Boolean(previewUrl) }}
          onDragEnter={this.handleDragOver}
          onDragOver={this.handleDragOver}
          onDragLeave={this.handleDragLeave}
          onDrop={this.handleDrop}
        >
          <input
            ref={this.setInputRef}
            class="dropzone__input visually-hidden"
            id={inputId}
            name="avatar"
            type="file"
            accept={AVATAR_ACCEPTED_TYPES.join(',')}
            tabIndex={previewUrl ? -1 : 0}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={messageId}
            onChange={this.handleChange}
          />
          {previewUrl ? this.renderFilled(previewUrl) : this.renderEmpty()}
        </div>
        <div id={messageId} aria-live="polite">
          <FieldMessage tone={error ? 'error' : 'hint'} message={error ?? AVATAR_UPLOAD_COPY.hint} />
        </div>
      </div>
    );
  }
}
