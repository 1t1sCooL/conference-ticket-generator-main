import { chooseFile, createFile, typeInto } from './dom';

const KB = 1024;

type AttendeeValues = Record<'fullName' | 'email' | 'github', string>;

export const VALID_ATTENDEE: Readonly<AttendeeValues> = {
  fullName: 'Jonatan Kristof',
  email: 'jonatan@email.com',
  github: '@jonatankristof0101',
};

export const validPhoto = (): File => createFile('avatar.jpg', 'image/jpeg', 100 * KB);
export const hugePhoto = (): File => createFile('huge.png', 'image/png', 600 * KB);

export const formControls = (root: ParentNode) => ({
  avatar: root.querySelector('#avatar') as HTMLInputElement,
  fullName: root.querySelector('#fullName') as HTMLInputElement,
  email: root.querySelector('#email') as HTMLInputElement,
  github: root.querySelector('#github') as HTMLInputElement,
  submit: root.querySelector('button[type="submit"]') as HTMLButtonElement,
});

export const messageOf = (root: ParentNode, field: string): string =>
  root.querySelector(`#${field}-message`)?.textContent?.trim() ?? '';

export const fillAttendee = (root: ParentNode, values: Partial<AttendeeValues> = VALID_ATTENDEE): void => {
  const controls = formControls(root);
  (Object.keys(values) as (keyof AttendeeValues)[]).forEach((field) => {
    typeInto(controls[field], values[field] ?? '');
  });
};

export const uploadPhoto = (root: ParentNode, file: File = validPhoto()): void => {
  chooseFile(formControls(root).avatar, file);
};
