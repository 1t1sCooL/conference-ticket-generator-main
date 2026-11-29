export const createObjectUrl = (file: Blob): string => URL.createObjectURL(file);

export const revokeObjectUrl = (url: string | undefined): void => {
  if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
};
