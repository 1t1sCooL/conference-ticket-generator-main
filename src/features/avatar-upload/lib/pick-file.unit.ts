import { describe, expect, it } from 'vitest';
import { hasDraggedFiles, pickFirstFile } from './pick-file';

const fileList = (...files: File[]): FileList =>
  ({ length: files.length, item: (index: number) => files[index] ?? null }) as unknown as FileList;

const dataTransfer = (...types: string[]): DataTransfer => ({ types }) as unknown as DataTransfer;

describe('pickFirstFile', () => {
  it('returns the first file', () => {
    const first = new File(['a'], 'a.png');
    expect(pickFirstFile(fileList(first, new File(['b'], 'b.png')))).toBe(first);
  });

  it('returns null for empty or missing lists', () => {
    expect(pickFirstFile(fileList())).toBeNull();
    expect(pickFirstFile(null)).toBeNull();
    expect(pickFirstFile(undefined)).toBeNull();
  });
});

describe('hasDraggedFiles', () => {
  it('detects file drags only', () => {
    expect(hasDraggedFiles(dataTransfer('Files'))).toBe(true);
    expect(hasDraggedFiles(dataTransfer('text/plain'))).toBe(false);
    expect(hasDraggedFiles(null)).toBe(false);
  });
});
