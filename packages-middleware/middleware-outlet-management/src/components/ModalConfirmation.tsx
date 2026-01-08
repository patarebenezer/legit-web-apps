import React, { useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material';

interface IProps {
  openModal: boolean;
  isLoading: boolean;
  toggle: () => void;
  onSubmit: () => void;
}

export function ModalConfirmation(props: IProps) {
  const { openModal, toggle, onSubmit, isLoading } = props;

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby="alert-dialog-slide-title"
          fullWidth>
          <DialogTitle>
            <Typography variant="h6" sx={{ marginBottom: '10px' }}>
              Save Outlet Changes?
            </Typography>
            <Typography variant="body1" sx={{ marginTop: '2px' }}>
              This will update the information of the outlet and affect other
              information that is related to it.
            </Typography>
          </DialogTitle>
          <DialogActions
            sx={{
              pt: 0,
              display: 'flex',
              justifyContent: 'flex-end',
              alignItem: 'center'
            }}>
            <Box className="demo-space-x">
              <Button
                size="large"
                color="primary"
                variant="outlined"
                onClick={toggle}>
                Check Again
              </Button>
              <Button
                size="large"
                color="primary"
                variant="contained"
                disabled={isLoading}
                onClick={onSubmit}>
                Submit Changes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    );
  }, [toggle, openModal, isLoading]);

  return renderMain;
}

export default ModalConfirmation;
