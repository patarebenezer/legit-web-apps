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

// ** Custom Components
import { QrReader, ModalInformation } from 'src/components'
import { useGetInventory, usePutMoveBasket, useGetRackByCode } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

// ** Types Imports
import { TForm, TProps } from './type'

const ModalMoveStorage: React.FC<TProps> = props => {
  const {
    handleClose,
    open,
    selectedRackScan,
    handleSetSelectedInventory,
    handleSetSelectedRack,
    selectedInventory,
    handleSetSelectedRackDestination,
    selectedRackScanDestination
  } = props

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
      textCode: ''
    }
  })

  /** Mutations */
  const { mutateAsync: mutationGetInventory, isLoading: isInventoryFetching } = useGetInventory()
  const { mutateAsync: mutationMove, isLoading: isMoveLoading } = usePutMoveBasket()
  const { mutateAsync: mutationGetRack, isLoading: isRackFetching } = useGetRackByCode()

  /** Functions */
  const onToggleModalInfor = useCallback(() => setOpenModalInfor(prev => !prev), [])

  const onSearchRack = useCallback(
    (code: string) => {
      if (Boolean(selectedRackScanDestination)) {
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
                setValue('textCode', '')
              }
            },
            onError() {
              onToggleModalInfor()
            }
          }
        )
      } else {
        mutationGetRack(code, {
          onSuccess(data) {
            if (data) {
              handleSetSelectedRackDestination(data)
              setValue('textCode', '')
            }
          },
          onError() {
            onToggleModalInfor()
          }
        })
      }
    },
    [
      handleSetSelectedInventory,
      handleSetSelectedRackDestination,
      mutationGetInventory,
      mutationGetRack,
      onToggleModalInfor,
      selectedRackScan?.masterWarehouseId,
      selectedRackScanDestination,
      setValue
    ]
  )

  const handleRegister = useCallback(() => {
    const payload = {
      originRackId: selectedRackScan?.rackId || '',
      destinationRackId: selectedRackScanDestination?.rackId || '',
      productInventoryBucketId: selectedInventory?.productInventoryBucketId || ''
    }
    mutationMove(
      { ...payload },
      {
        onSuccess() {
          handleClose()
          handleSetSelectedRack(null)
          setValue('textCode', '')
          handleSetSelectedInventory(null)
          handleSetSelectedRackDestination(null)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Basket Successfully Moved'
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
    handleSetSelectedRackDestination,
    mutationMove,
    selectedInventory?.productInventoryBucketId,
    selectedRackScan?.rackId,
    selectedRackScanDestination?.rackId,
    setValue
  ])

  return (
    <Dialog
      fullScreen
      onClose={() => {
        handleClose()
        handleSetSelectedRack(null)
        handleSetSelectedInventory(null)
        handleSetSelectedRackDestination(null)
        setValue('textCode', '')
      }}
      aria-labelledby='full-screen-dialog-title'
      open={open}
    >
      <DialogTitle id='full-screen-dialog-title'>
        <Typography variant='h6' component='span'>
          Move Basket
        </Typography>
        <IconButton
          aria-label='close'
          onClick={() => {
            handleClose()
            handleSetSelectedRack(null)
            handleSetSelectedInventory(null)
            handleSetSelectedRackDestination(null)
            setValue('textCode', '')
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
                  justifyContent: 'center',
                  paddingLeft: 10
                }}
              >
                <Typography>{'Scan Destination Storage'}</Typography>
              </div>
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
                    name='textCode'
                    defaultValue=''
                    rules={{ required: 'This Field is Required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        label={Boolean(selectedRackScanDestination) ? 'Unique Code' : 'Rack Code'}
                        fullWidth
                        placeholder={Boolean(selectedRackScanDestination) ? 'Enter Unique Code' : 'Enter Rack Code'}
                        sx={{ mb: 6 }}
                        error={Boolean(errors.textCode)}
                        helperText={errors.textCode ? errors.textCode.message : ''}
                        onChange={e => onChange(e.target.value.toUpperCase())}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position='end'>
                              <Tooltip title='Search Product'>
                                <IconButton onClick={handleSubmit((data: TForm) => onSearchRack(data.textCode))}>
                                  {isInventoryFetching || isRackFetching ? (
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
                <Typography>Origin Storage: </Typography>
                {selectedRackScan && (
                  <Typography ml={3} fontWeight='700'>
                    {`${selectedRackScan.storageName} - ${selectedRackScan.level} - ${selectedRackScan.code}`}
                  </Typography>
                )}
              </div>
              <Grid container p={4} sx={{ background: 'white' }}>
                <Grid item xs={12} sm={12}>
                  <Typography variant='h6'>Move Basket </Typography>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Typography variant='body2'>Scan Destination Storage</Typography>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Typography variant='body1' sx={{ color: '#5A5FE0' }}>
                    {selectedRackScanDestination
                      ? `${selectedRackScanDestination.storageName} - ${selectedRackScanDestination.level} - ${selectedRackScanDestination.code}`
                      : '-'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Typography variant='body2'>Scan Basket</Typography>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Typography variant='body1' sx={{ color: '#5A5FE0' }}>
                    {selectedInventory ? `${selectedInventory.location} - ${selectedInventory.batch}` : '-'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={12} mt={65} mb={10}>
                  <LoadingButton
                    variant='contained'
                    fullWidth
                    loading={isMoveLoading}
                    onClick={handleRegister}
                    disabled={!selectedInventory}
                  >
                    Move
                  </LoadingButton>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <ModalInformation openModal={openModalInfor} toggle={onToggleModalInfor} />
    </Dialog>
  )
}

export default ModalMoveStorage
