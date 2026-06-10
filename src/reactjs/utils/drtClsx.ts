import { clsx, ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const drtClsx = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
