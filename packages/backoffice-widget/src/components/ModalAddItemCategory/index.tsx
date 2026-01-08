import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Autocomplete from '@mui/material/Autocomplete'
import { Dropzone } from '../index'
import { get } from 'lodash'
import moment from 'moment'
interface IFormInput {
  itemId: any
  lineUpName: any
  widgetId: number | null
  name: any
  url?: string | null
  linkUrl?: string | null
  time?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

const positionOptions = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 },
  { label: '10', value: 10 }
]

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string] | any
  setFormData: (_val: IFormInput) => void
  setLinkImage: any
  linkImage: any
  validFromPage: any
  validToPage: any
  fetchingSubmit: any
}

export function ModalAddItemCategory(props: IProps) {
  const {
    openModal,
    toggle,
    options,
    setFormData,
    fetchingSubmit,
    linkImage,
    setLinkImage,
    validFromPage,
    validToPage
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      itemId: '',
      widgetId: null,
      name: '',
      brandsId: [],
      brandsName: [],
      lineUpName: '',
      url: '',
      linkUrl: '',
      time: '',
      position: '',
      validFrom: '',
      validTo: ''
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        itemId: '',
        widgetId: null,
        name: '',
        url: '',
        linkUrl: '',
        time: '',
        brandsId: [],
        brandsName: [],
        position: '',
        validFrom: '',
        validTo: ''
      })
      setLinkImage(null)
    }
  }, [openModal, reset, setLinkImage])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Item
            </Typography>
            <Typography variant='body2'>Add item category widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <Autocomplete
                        multiple
                        disablePortal
                        id='combo-box-demo'
                        options={options || []}
                        defaultValue={[]}
                        onChange={(e, values) => setValue('name', values)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            sx={{ mb: 5 }}
                            className='form-control'
                            placeholder='Choose Category Name'
                            size='small'
                            color='error'
                            label='Category'
                            error={get(errors, 'name.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={positionOptions}
                        sx={{ width: '100%' }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('position', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Position'
                            size='small'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                            label='Position'
                            sx={{ mb: 5 }}
                            error={get(errors, 'position.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validFrom', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        label='Valid From'
                        onChange={(e: any) => {
                          setValidFromChild(e.target.value)
                        }}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
                        }}
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validFrom.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validTo', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        label='Valid To'
                        type='datetime-local'
                        fullWidth
                        disabled={validFromChild === null}
                        inputProps={{
                          min: moment(validFromChild).format('YYYY-MM-DD')
                        }}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validTo.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Upload Image</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button color='primary' disabled={fetchingSubmit} type='submit' variant='contained'>
                  Submit
                </Button>
                <Button disabled={fetchingSubmit} onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    errors,
    handleSubmit,
    fetchingSubmit,
    onSubmit,
    openModal,
    register,
    toggle,
    options,
    setValue,
    setLinkImage,
    linkImage,
    validFromPage,
    validToPage,
    validFromChild
  ])

  return renderMain
}

export default ModalAddItemCategory
