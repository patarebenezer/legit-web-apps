import { ModalsType } from '@middleware/types';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography
} from '@mui/material';
import { useMemo } from 'react';

type ModalConfirmActionProps = {
  isOpen: boolean;
  onClose: () => void;
} & ModalsType.ModalCustomProps;

const ModalConfirmAction = (props: ModalConfirmActionProps) => {
  const {
    isOpen,
    onClose,
    title,
    textInfo,
    negativeText = 'cancek',
    negativeColor = 'primary',
    negativeVariant = 'outlined',
    negativeAction,
    positiveText = 'confirm',
    positiveColor = 'primary',
    positiveVariant = 'contained',
    positiveAction
  } = props;

  const renderMain = useMemo(
    () => (
      <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Typography>{textInfo}</Typography>
        </DialogContent>
        <DialogActions
          sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
          <Button
            color={negativeColor}
            variant={negativeVariant}
            onClick={negativeAction}>
            {negativeText}
          </Button>
          <Button
            color={positiveColor}
            variant={positiveVariant}
            onClick={positiveAction}>
            {positiveText}
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [
      isOpen,
      negativeAction,
      negativeColor,
      negativeText,
      negativeVariant,
      onClose,
      positiveAction,
      positiveColor,
      positiveText,
      positiveVariant,
      textInfo,
      title
    ]
  );

  return renderMain;
};

export default ModalConfirmAction;
