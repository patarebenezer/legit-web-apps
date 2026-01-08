import { useCallback, useMemo, useState, useEffect } from 'react'
import { Button, Dialog, DialogContent, Grid, TextField, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { get, useForm } from 'react-hook-form'
import { Save } from '@mui/icons-material'

interface IProps {
  setFormData: (_val: any) => void
  openModal: boolean
  toggle?: () => void
  btnSendAttachment: boolean
}

export function ModalFormAttachment(props: IProps) {
  const { openModal, toggle, setFormData, btnSendAttachment } = props
  const [listAttachment, setListAttachment] = useState<number[]>([1])

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<any>({
    defaultValues: {}
  })

  const onSubmit = useCallback(
    (data: any) => {
      let tempAttachment: any = []

      data.attachment.map((e: any, idx: any) => {
        idx > 0 && tempAttachment.push(e)
      })

      data.attachment = tempAttachment

      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    setListAttachment([1])
  }, [openModal])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='sm'>
          <Grid>
            <DialogContent>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid item xs={12}>
                  <Typography variant='h5' sx={{ my: 2 }}>
                    Upload Attachment
                  </Typography>
                  {listAttachment.map(index => (
                    <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                      <Grid item xs={listAttachment.length > 1 ? 10.7 : 12}>
                        <>
                          <TextField
                            type='file'
                            size='small'
                            fullWidth
                            color='primary'
                            {...register(`attachment.${index}`, { required: 'This is required.' })}
                            error={get(errors, `attachment.${index}.message`, '') === '' ? false : true}
                          />
                        </>
                      </Grid>
                    </Grid>
                  ))}
                </Grid>
                <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'space-between', gap: 5 }}>
                  <>
                    {!btnSendAttachment ? (
                      <Button type='submit' color='primary' variant='contained' size='medium'>
                        Submit
                      </Button>
                    ) : (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Submit
                      </LoadingButton>
                    )}
                    <Button type='button' color='error' variant='contained' size='medium' onClick={toggle}>
                      Cancel
                    </Button>
                  </>
                </Grid>
              </form>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [openModal, toggle, handleSubmit, onSubmit, listAttachment, btnSendAttachment, register, errors])

  return renderMain
}

export default ModalFormAttachment
