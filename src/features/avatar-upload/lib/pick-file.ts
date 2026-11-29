export const pickFirstFile = (files: FileList | null | undefined): File | null => files?.item(0) ?? null;

export const hasDraggedFiles = (dataTransfer: DataTransfer | null): boolean =>
  Boolean(dataTransfer && Array.from(dataTransfer.types).includes('Files'));
