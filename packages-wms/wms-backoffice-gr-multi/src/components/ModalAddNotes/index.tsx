/** React Imports */
import React, { useMemo, useCallback, useEffect } from 'react'

/** MUI Imports */
import {
  Dialog,
  DialogActions,
  Button,
  DialogTitle,
  DialogContent,
  Typography,
  IconButton,
  TextField
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imports */
import { useForm, Controller } from 'react-hook-form'

/** Types Imports */
interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: (motes: string) => void
  defaultValueNotes: string
}

type TForm = {
  notes: string
}

export function ModalAddNotes(props: IProps) {
  const { openModal, toggle, onClickOk, defaultValueNotes } = props

  /** Stores */
  const { control, watch, handleSubmit, setValue } = useForm<TForm>({ defaultValues: { notes: '' } })

  /** Side Effects */
  useEffect(() => {
    if (openModal) {
      setValue('notes', defaultValueNotes)
    }
  }, [defaultValueNotes, openModal, setValue])

  /** Functions */
  const onSubmitNotes = useCallback(
    (data: TForm) => {
      onClickOk(data.notes)
      toggle()
    },
    [onClickOk, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='md'>
          <DialogTitle id='full-screen-dialog-title'>
            <Typography variant='h6' component='span'>
              Add Notes
            </Typography>
            <IconButton
              aria-label='close'
              onClick={() => {
                toggle()
              }}
              sx={{ top: 8, right: 10, position: 'absolute', color: theme => theme.palette.grey[500] }}
            >
              <Close />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center' }} dividers>
            <Controller
              name={'notes'}
              control={control}
              render={({ field: { value, onChange } }) => (
                <>
                  <TextField
                    fullWidth
                    rows={4}
                    onChange={onChange}
                    value={value ?? ''}
                    multiline
                    placeholder='Enter Notes'
                    inputProps={{ maxLength: 200 }}
                  />
                  <Typography align='right' marginTop={1}>
                    {watch('notes') ? watch('notes').length : 0} / 200
                  </Typography>
                </>
              )}
            />
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'space-between', alignItem: 'center', mt: 3 }}>
            <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
              Cancel
            </Button>
            <LoadingButton size='large' color='primary' variant='contained' onClick={handleSubmit(onSubmitNotes)}>
              Submit
            </LoadingButton>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, control, handleSubmit, onSubmitNotes, watch])

  return renderMain
}

export default ModalAddNotes
