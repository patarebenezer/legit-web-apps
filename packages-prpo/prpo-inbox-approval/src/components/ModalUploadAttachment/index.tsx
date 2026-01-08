import { useCallback, useMemo, useState, useEffect } from 'react'
import { Button, Dialog, DialogContent, Grid, TextField, Typography, Box, CircularProgress } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { get, useForm } from 'react-hook-form'
import { Save, Clear } from '@mui/icons-material'

interface IProps {
  setFormData: (_val: any) => void
  openModal: boolean
  toggle?: () => void
  btnSendAttachment: boolean
  listDataAttachment: any[]
  hasAttachment: boolean
  isLoading: boolean
  updateAttachment: boolean
}

export function ModalFormAttachment(props: IProps) {
  const {
    openModal,
    toggle,
    setFormData,
    btnSendAttachment,
    listDataAttachment,
    hasAttachment,
    isLoading,
    updateAttachment
  } = props
  const [id, setId] = useState<number[]>([])
  const [listAttachment, setListAttachment] = useState<number[]>([1])
  const [allListAttachment, setAllListAttachment] = useState<any>([])
  const [listTempAttachment, setListTempAttachment] = useState<any>([])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<any>({
    defaultValues: {}
  })

  const objectsEqual = (o1: any, o2: any) => {
    return Object.keys(o1).length === Object.keys(o2).length && Object.keys(o1).every(p => o1[p] === o2[p])
  }
  const arraysEqual = useCallback((a1: any, a2: any) => {
    return a1.length === a2.length && a1.every((o: any, idx: number) => objectsEqual(o, a2[idx]))
  }, [])

  const handleDeleteAttachment = useCallback(
    (numberId: number) => {
      let numberID: number[] = []
      const temp = allListAttachment.filter((e: any) => {
        return e.id != numberId
      })
      setAllListAttachment(temp)
      setId(numberID)
      setValue('arrayId', [...id, numberId])
      numberID.push(...id, numberId)
    },
    [id, allListAttachment, setValue]
  )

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
    if (updateAttachment && !arraysEqual(listTempAttachment, listDataAttachment)) {
      setListTempAttachment(listDataAttachment)
      setAllListAttachment(listDataAttachment)
    } else if (!updateAttachment) {
      setListTempAttachment(listDataAttachment)
      setAllListAttachment(listDataAttachment)
    }
  }, [arraysEqual, listDataAttachment, listTempAttachment, updateAttachment])

  useEffect(() => {
    setListAttachment([1])
    setId([])
    setValue('attachment', [])
    if (openModal === false) {
      setAllListAttachment([])
    }
  }, [openModal])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='sm'>
          <Grid>
            <DialogContent>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid item xs={12}>
                  {hasAttachment && isLoading ? (
                    <Box sx={{ display: 'flex', p: 10, justifyContent: 'center' }}>
                      <CircularProgress disableShrink />
                    </Box>
                  ) : allListAttachment && allListAttachment.length ? (
                    <>
                      <Typography variant='h5' sx={{ my: 2 }}>
                        List Attachment
                      </Typography>
                      {allListAttachment.map((item: any, index: number) => (
                        <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                          <Grid item xs={10.7}>
                            <>
                              <TextField
                                fullWidth
                                value={item.filename}
                                disabled={true}
                                size='small'
                                variant='outlined'
                              />
                            </>
                          </Grid>
                          <Grid item xs={1}>
                            <Button
                              sx={{ minWidth: '50px !important', width: 50 }}
                              type='button'
                              variant='contained'
                              color='error'
                              size='medium'
                              onClick={() => handleDeleteAttachment(item.id)}
                            >
                              <Clear />
                            </Button>
                          </Grid>
                        </Grid>
                      ))}
                    </>
                  ) : null}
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
                            {...register(`attachment.${index}`, { required: id.length ? false : 'This is required.' })}
                            error={get(errors, `attachment.${index}.message`, '') === '' ? false : true}
                          />
                        </>
                      </Grid>
                      {listAttachment.length > 1 && (
                        <Grid item xs={1}>
                          <Button
                            sx={{ minWidth: '50px !important', width: 50 }}
                            type='button'
                            variant='contained'
                            color='error'
                            size='medium'
                            onClick={() => {
                              setListAttachment(current => current.filter(e => e !== index))
                            }}
                          >
                            <Clear />
                          </Button>
                        </Grid>
                      )}
                    </Grid>
                  ))}
                  <Grid item xs={5} sx={{ mt: 5 }}>
                    <Button
                      type='button'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        setListAttachment(current => [...current, listAttachment[listAttachment.length - 1] + 1])
                      }}
                    >
                      Add Attachment
                    </Button>
                  </Grid>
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
  }, [
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    hasAttachment,
    isLoading,
    allListAttachment,
    listAttachment,
    btnSendAttachment,
    handleDeleteAttachment,
    register,
    id.length,
    errors
  ])

  return renderMain
}

export default ModalFormAttachment
