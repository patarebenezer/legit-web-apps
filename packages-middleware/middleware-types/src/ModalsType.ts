export type ModalCustomProps = {
  title: string;
  textInfo: string;
  negativeText?: string;
  negativeColor?:
    | 'primary'
    | 'secondary'
    | 'error'
    | 'warning'
    | 'success'
    | 'info';
  negativeVariant?: 'text' | 'outlined' | 'contained';
  negativeAction?: () => void;
  positiveText?: string;
  positiveColor?:
    | 'primary'
    | 'secondary'
    | 'error'
    | 'warning'
    | 'success'
    | 'info';
  positiveVariant?: 'text' | 'outlined' | 'contained';
  positiveAction?: () => void;
};
