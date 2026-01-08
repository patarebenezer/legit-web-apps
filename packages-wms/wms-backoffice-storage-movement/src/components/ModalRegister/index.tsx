// ** React Imports
import React, { useCallback, useState } from 'react'

// ** MUI Imports
import {
  Dialog,
  IconButton,
  DialogContent,
  Typography,
  DialogTitle,
  Grid,
  Box,
  TextField,
  CircularProgress,
  Tooltip,
  InputAdornment
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { SearchOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

// ** Third Party Imports
import { useForm, Controller } from 'react-hook-form'
import dayjs from 'dayjs'

// ** Custom Components
import { QrReader, ModalInformation } from 'src/components'
import { useGetInventory, usePutRegisterBasket } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

// ** Types Imports
import { TForm, TProps } from './type'

const ModalScanStorage: React.FC<TProps> = props => {
  const { handleClose, open, selectedRackScan, handleSetSelectedInventory, handleSetSelectedRack, selectedInventory } =
    props

  /** Hooks */
  const dispatch = useAppDispatch()

  /** State */
  const [openModalInfor, setOpenModalInfor] = useState<boolean>(false)

  /** Stores */
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<TForm>({
    defaultValues: {
      uniqueCode: ''
    }
  })

  /** Mutations */
  const { mutateAsync: mutationGetInventory, isLoading: isInventoryFetching } = useGetInventory()
  const { mutateAsync: mutationRegister, isLoading: isRegisterLoading } = usePutRegisterBasket()

  /** Functions */
  const onToggleModalInfor = useCallback(() => setOpenModalInfor(prev => !prev), [])

  const onSearchRack = useCallback(
    (code: string) => {
      const params = {
        uniqueCode: code,
        masterWarehouseId: selectedRackScan?.masterWarehouseId as number
      }
      mutationGetInventory(
        { ...params },
        {
          onSuccess(data) {
            if (data) {
              handleSetSelectedInventory(data.data)
              setValue('uniqueCode', '')
            }
          },
          onError() {
            onToggleModalInfor()
          }
        }
      )
    },
    [
      handleSetSelectedInventory,
      mutationGetInventory,
      onToggleModalInfor,
      selectedRackScan?.masterWarehouseId,
      setValue
    ]
  )

  const handleRegister = useCallback(() => {
    const payload = {
      rackId: selectedRackScan?.rackId || '',
      productInventoryBucketId: selectedInventory?.productInventoryBucketId || ''
    }
    mutationRegister(
      { ...payload },
      {
        onSuccess() {
          handleClose()
          handleSetSelectedRack(null)
          handleSetSelectedInventory(null)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Basket Successfully Registered'
            })
          )
        }
      }
    )
  }, [
    dispatch,
    handleClose,
    handleSetSelectedInventory,
    handleSetSelectedRack,
    mutationRegister,
    selectedInventory?.productInventoryBucketId,
    selectedRackScan?.rackId
  ])

  return (
    <Dialog
      fullScreen
      onClose={() => {
        handleClose()
        handleSetSelectedRack(null)
        handleSetSelectedInventory(null)
        setValue('uniqueCode', '')
      }}
      aria-labelledby='full-screen-dialog-title'
      open={open}
    >
      <DialogTitle id='full-screen-dialog-title'>
        <Typography variant='h6' component='span'>
          Register Basket
        </Typography>
        <IconButton
          aria-label='close'
          onClick={() => {
            handleClose()
            handleSetSelectedRack(null)
            handleSetSelectedInventory(null)
            setValue('uniqueCode', '')
          }}
          sx={{ top: 8, right: 10, position: 'absolute', color: theme => theme.palette.grey[500] }}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ backgroundColor: '#F7F7F9' }}>
        <Grid container spacing={5} sx={{ px: 40, py: 7 }}>
          <Grid item xs={12} md={6}>
            <Box borderRadius='10px' overflow='hidden' height={542} border={'2px solid #4C4E6438'}>
              <div
                style={{
                  width: '100%',
                  height: '70px',
                  background: '#F7F7F9',
                  borderBottom: '2px solid #4C4E6438',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 10
                }}
              ></div>
              <Grid container p={4} height={'100%'} sx={{ background: 'white' }}>
                <Grid item xs={12} sm={12} mb={-10}>
                  <QrReader
                    onDetected={data => {
                      if (data) onSearchRack(data)
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Controller
                    control={control}
                    name='uniqueCode'
                    defaultValue=''
                    rules={{ required: 'Unique Code is Required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        label='Unique Code'
                        fullWidth
                        placeholder='Enter Unique Code'
                        sx={{ mb: 6 }}
                        error={Boolean(errors.uniqueCode)}
                        helperText={errors.uniqueCode ? errors.uniqueCode.message : ''}
                        onChange={e => onChange(e.target.value.toUpperCase())}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position='end'>
                              <Tooltip title='Search Product'>
                                <IconButton onClick={handleSubmit((data: TForm) => onSearchRack(data.uniqueCode))}>
                                  {isInventoryFetching ? (
                                    <CircularProgress color='inherit' size={20} />
                                  ) : (
                                    <SearchOutlined />
                                  )}
                                </IconButton>
                              </Tooltip>
                            </InputAdornment>
                          )
                        }}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box borderRadius='10px' overflow='hidden' height={542} border={'2px solid #4C4E6438'}>
              <div
                style={{
                  width: '100%',
                  height: '70px',
                  background: '#F7F7F9',
                  borderBottom: '2px solid #4C4E6438',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 10
                }}
              >
                <Typography>Storage Scanned: </Typography>
                {selectedRackScan && (
                  <Typography ml={3} fontWeight='700'>
                    {`${selectedRackScan.storageName} - ${selectedRackScan.level} - ${selectedRackScan.code}`}
                  </Typography>
                )}
              </div>
              <Grid container p={4} height={'100%'} sx={{ background: 'white' }}>
                <Grid item xs={12} sm={12}>
                  <Typography variant='h6'>Register Basket </Typography>
                </Grid>
                {selectedInventory && (
                  <>
                    <Grid item xs={12} sm={12}>
                      <Typography variant='body2'>Scan Basket</Typography>
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <Typography variant='body1' sx={{ color: '#5A5FE0' }}>
                        {`${selectedInventory.location} - ${selectedInventory.batch}`}
                      </Typography>
                    </Grid>
                  </>
                )}
                {selectedInventory && (
                  <Grid item xs={12} sm={12} height={300}>
                    <Box borderRadius='3px' border={'1px solid #4C4E6438'}>
                      <Box
                        sx={{
                          width: '100%',
                          background: '#ECEBEC',
                          alignItems: 'center',
                          px: 5,
                          py: 2
                        }}
                      >
                        <Typography variant='body2'>Basket Items </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: '100%',
                          background: '#f9f9fa',
                          alignItems: 'center',
                          py: 7,
                          px: 5
                        }}
                      >
                        <Typography>{selectedInventory.productCode}</Typography>
                        <Typography fontWeight='700'>{selectedInventory.productName}</Typography>
                        <Typography fontWeight='500'>
                          {selectedInventory.expiredDate
                            ? dayjs(selectedInventory.expiredDate).format('DD MMM YYYY')
                            : `-`}
                        </Typography>
                        <Grid container>
                          <Grid item sm={6} xs={12}>
                            <Box sx={{ display: 'flex', mt: 2 }}>
                              <Typography variant='caption'>{`UOM`}</Typography>
                            </Box>
                          </Grid>
                          <Grid item sm={6} xs={12}>
                            <Box sx={{ display: 'flex', mt: 2 }}>
                              <Typography variant='caption'>{`QTY`}</Typography>
                            </Box>
                          </Grid>
                          <Grid item sm={6} xs={12}>
                            <Box sx={{ display: 'flex', mt: 2 }}>
                              <Typography variant='caption'>{selectedInventory.unitOfMeasure}</Typography>
                            </Box>
                          </Grid>
                          <Grid item sm={6} xs={12}>
                            <Box sx={{ display: 'flex', mt: 2 }}>
                              <Typography variant='caption'>{selectedInventory.qty}</Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {selectedInventory && (
                  <Grid item xs={12} sm={12} height={100}>
                    <LoadingButton variant='contained' fullWidth loading={isRegisterLoading} onClick={handleRegister}>
                      Register
                    </LoadingButton>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <ModalInformation openModal={openModalInfor} toggle={onToggleModalInfor} />
    </Dialog>
  )
}

export default ModalScanStorage
