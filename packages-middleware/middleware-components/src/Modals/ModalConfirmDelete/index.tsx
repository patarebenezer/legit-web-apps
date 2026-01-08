import { Delete } from '@mui/icons-material';
import { Button, Dialog, DialogActions, DialogContent, Typography } from '@mui/material';
import React from 'react';

type ModalConfirmDeleteProps = {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  label?: string;
};

const ModalConfirmDelete = (props: ModalConfirmDeleteProps) => {
  const { isOpen, onClose, onDelete, label } = props;

  return (
    <Dialog open={isOpen} maxWidth='sm' onClose={onClose}>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
        <Delete color='error' sx={{ height: 40, width: 40, mb: 4 }} />
        {label && (
          <>
            <Typography variant='h6' align='center'>Delete {label}</Typography>
            <Typography align='center'>Are you sure want to delete {label}</Typography>
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4 }}>
        <Button variant='outlined' color='secondary' onClick={onClose}>Cancel</Button>
        <Button variant='contained' color='error' onClick={onDelete}>Delete</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ModalConfirmDelete;