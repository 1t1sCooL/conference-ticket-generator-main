// The stencil test environment replaces the global Event with a class happy-dom rejects in dispatchEvent;
// CustomEvent is still the DOM implementation, so every synthetic event is built from it.
const createEvent = (type: string, init: EventInit = { bubbles: true, cancelable: true }): Event =>
  new CustomEvent(type, init);

export const fireEvent = (target: Element, type: string, init?: EventInit): Event => {
  const event = createEvent(type, init);
  target.dispatchEvent(event);
  return event;
};

export const typeInto = (input: HTMLInputElement, value: string): void => {
  input.value = value;
  fireEvent(input, 'input');
};

export const createFile = (name: string, type: string, size: number): File =>
  new File([new Uint8Array(size)], name, { type });

const fileList = (files: File[]): FileList =>
  ({ length: files.length, item: (index: number) => files[index] ?? null }) as unknown as FileList;

export const chooseFile = (input: HTMLInputElement, file: File): void => {
  Object.defineProperty(input, 'files', { configurable: true, value: fileList([file]) });
  fireEvent(input, 'change');
};

export const dropFile = (target: Element, file: File | null, type = 'drop'): Event => {
  const event = createEvent(type);
  Object.defineProperty(event, 'dataTransfer', {
    value: { types: file ? ['Files'] : ['text/plain'], files: fileList(file ? [file] : []), dropEffect: 'none' },
  });
  target.dispatchEvent(event);
  return event;
};
