export interface AccessibleButtonTheme {
  readonly label: string;
  readonly focusRingClass: string;
  readonly contrastClass: string;
}

export const primaryButtonTheme: AccessibleButtonTheme = {
  label: 'primary',
  focusRingClass: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
  contrastClass: 'bg-pink-700 text-white hover:bg-pink-800'
};
