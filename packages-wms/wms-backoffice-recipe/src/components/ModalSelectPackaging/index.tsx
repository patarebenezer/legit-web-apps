/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Autocomplete,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Box
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'

interface IProps {
  openModal: boolean
  toggle?: () => void
  fetchingSubmit?: any
  optionsPackaging: any
  onSelectedPackaging: any
  packaging: any
  setFormData: (_val: any) => void
  onSelectedPackagingIds: (_val: number) => void
  onRemoveSelectedPackagingIds: (_val: number) => void
}

type IFormData = {
  product: {
    productId: number
    unitOfMeasureName: string
  } | null
}

const ModalSelectPackaging: React.FC<IProps> = props => {
  const {
    openModal,
    toggle,
    fetchingSubmit,
    optionsPackaging,
    onSelectedPackaging,
    setFormData,
    onSelectedPackagingIds
  } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const { handleSubmit, watch, control, reset } = useForm<IFormData>({
    defaultValues: {
      product: null
    },
    mode: 'all'
  })

  const product = watch('product')

  /* Functions */
  const onSubmit = useCallback(
    (data: IFormData) => {
      toggle?.()
      setIsClosingModal(true)
      onSelectedPackaging(data)
      onSelectedPackagingIds(data.product?.productId as number)
      setFormData(data)
    },
    [onSelectedPackaging, onSelectedPackagingIds, setFormData, toggle]
  )

  return (
    <>
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          TransitionProps={{
            onExited: () => {
              reset()
              setIsClosingModal(false)
            }
          }}
        >
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Packaging
            </Typography>
            <Typography variant='body2'>Add Packaging Name.</Typography>
          </DialogTitle>
          <form>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={12}>
                    <Controller
                      control={control}
                      name={`product`}
                      defaultValue={null}
                      rules={{ required: true }}
                      render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                        <Autocomplete
                          {...rest}
                          value={fieldValue}
                          disablePortal
                          options={optionsPackaging || []}
                          fullWidth
                          getOptionLabel={options => options.unitOfMeasureName || ''}
                          sx={{ width: '100%' }}
                          onChange={(_, value: any) => {
                            onChange(value)
                            onSelectedPackaging(value)
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Packaging Name'
                              size='small'
                              label='Packaging Name'
                              id='outlined-search'
                            />
                          )}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <LoadingButton
                  size='large'
                  disabled={fetchingSubmit || !product}
                  type='submit'
                  variant='contained'
                  loading={isClosingModal}
                  onClick={handleSubmit(onSubmit)}
                >
                  Select Packaging
                </LoadingButton>
                <LoadingButton
                  size='large'
                  disabled={fetchingSubmit}
                  color='secondary'
                  variant='outlined'
                  loading={isClosingModal}
                  onClick={() => {
                    toggle?.()
                    setIsClosingModal(true)
                  }}
                >
                  Cancel
                </LoadingButton>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    </>
  )
}

export default ModalSelectPackaging
