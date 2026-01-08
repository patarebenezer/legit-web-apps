import React, { useCallback, useEffect, useMemo } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  Typography,
} from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
// import PickersRange from '../PickersRange'

interface IFormInput {
  username: string;
  userfullname: string;
  useremail: string;
  dept_code: string;
  file: string;
}

interface IProps {
  openModal: boolean;
  toggle?: () => void;
  setFormData: (_val: IFormInput) => void;
}

export function ModalAddBrand(props: IProps) {
  const { openModal, toggle, setFormData } = props;

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IFormInput>({
    defaultValues: {},
  });

  useEffect(() => {
    if (openModal) {
      reset({});
    }
  }, [openModal, reset]);

  const onSubmit = useCallback(
    (data: IFormInput) => {
      data.username = 'esbadmin';
      data.userfullname = 'esb admin';
      data.useremail = 'esbadmin@mailinator.com';
      data.dept_code = '02';
      setFormData(data);
    },
    [setFormData],
  );

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby="alert-dialog-slide-title"
          fullWidth
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid>
              <DialogContent>
                <Typography variant="h5" gutterBottom>
                  Upload Bank Statement
                </Typography>
                <Grid item xs={12} sx={{ marginTop: 5 }}>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Controller
                      name="file"
                      control={control}
                      defaultValue=""
                      render={({ field }) => (
                        <input
                          style={{
                            border: '1px solid #ccc',
                            display: 'inline-block',
                            padding: '8px 12px',
                            cursor: 'pointer',
                            borderRadius: '8px',
                          }}
                          type="file"
                          onChange={(e) => {
                            // console.log("e", e.target.files)
                            field.onChange(e.target.files);
                          }}
                        />
                      )}
                    />
                    {errors.file && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors.file.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                  <DialogActions sx={{ px: 2, pt: 12, pb: 0 }}>
                    <Button onClick={toggle}>Cancel</Button>
                    <Button type="submit"> Submit</Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    );
  }, [control, errors.file, handleSubmit, onSubmit, openModal, toggle]);

  return renderMain;
}

export default ModalAddBrand;
