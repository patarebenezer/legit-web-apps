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
  Button,
  TextField,
  CircularProgress,
  Tooltip,
  InputAdornment
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { SearchOutlined } from '@mui/icons-material'

// ** Third Party Imports
import MaterialReactTable from 'material-react-table'
import { useForm, Controller } from 'react-hook-form'

// ** Custom Components
import { columnStorage } from 'src/helpers'
import { QrReader, ModalInformation } from 'src/components'
import { useGetRackByCode } from 'src/hooks'

// ** Types Imports
import { TForm, TProps } from './type'

const ModalScanStorage: React.FC<TProps> = props => {
  const { handleClose, open, toggleRegisterModal, handleSetSelectedRack, selectedRackScan, toggleMoveModal } = props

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
      rackCode: ''
    }
  })

  /** Mutations */
  const { mutateAsync: mutationGetRack, isLoading: isRackFetching } = useGetRackByCode()

  /** Functions */
  const onToggleModalInfor = useCallback(() => setOpenModalInfor(prev => !prev), [])

  const onSearchRack = useCallback(
    (code: string) => {
      mutationGetRack(code, {
        onSuccess(data) {
          if (data) {
            handleSetSelectedRack(data)
            setValue('rackCode', '')
          }
        },
        onError() {
          onToggleModalInfor()
        }
      })
    },
    [handleSetSelectedRack, mutationGetRack, onToggleModalInfor, setValue]
  )

  return (
    <Dialog
      fullScreen
      onClose={() => {
        handleClose()
        handleSetSelectedRack(null)
      }}
      aria-labelledby='full-screen-dialog-title'
      open={open}
    >
      <DialogTitle id='full-screen-dialog-title'>
        <Typography variant='h6' component='span'>
          Scan Storage
        </Typography>
        <IconButton
          aria-label='close'
          onClick={() => {
            handleClose()
            handleSetSelectedRack(null)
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
                    name='rackCode'
                    defaultValue=''
                    rules={{ required: 'Rack Code is Required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        label='Rack Code'
                        fullWidth
                        placeholder='Enter Rack Code'
                        sx={{ mb: 6 }}
                        error={Boolean(errors.rackCode)}
                        helperText={errors.rackCode ? errors.rackCode.message : ''}
                        onChange={e => onChange(e.target.value.toUpperCase())}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position='end'>
                              <Tooltip title='Search Product'>
                                <IconButton onClick={handleSubmit((data: TForm) => onSearchRack(data.rackCode))}>
                                  {isRackFetching ? <CircularProgress color='inherit' size={20} /> : <SearchOutlined />}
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
                {selectedRackScan ? (
                  <>
                    <Grid item xs={12} sm={12}>
                      <Typography variant='h6' textAlign='center' sx={{ marginBottom: 3 }}>
                        What you want to do?{' '}
                      </Typography>
                      <Button
                        variant='outlined'
                        fullWidth
                        sx={{ marginBottom: 3 }}
                        onClick={() => {
                          toggleRegisterModal()
                          handleClose()
                        }}
                      >
                        Register Basket
                      </Button>
                      <Button
                        variant='outlined'
                        fullWidth
                        onClick={() => {
                          toggleMoveModal()
                          handleClose()
                        }}
                      >
                        Move Basket
                      </Button>
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <Typography variant='body2'>Basket List</Typography>
                    </Grid>
                    <Grid item xs={12} sm={12} height={340}>
                      <MaterialReactTable
                        columns={columnStorage()}
                        data={selectedRackScan.buckets ?? []}
                        rowNumberMode='static'
                        manualFiltering
                        enablePagination={false}
                        enableTopToolbar={false}
                        enableSorting={false}
                        enableColumnActions={false}
                        enableBottomToolbar={false}
                        manualSorting
                        enableStickyHeader
                        enableStickyFooter
                        muiTableBodyRowProps={() => ({
                          sx: {
                            backgroundColor: '#FFFFFF',
                            cursor: 'pointer'
                          }
                        })}
                        muiTableHeadRowProps={() => ({
                          sx: {
                            backgroundColor: '#F5F5F7'
                          }
                        })}
                        muiTableContainerProps={{ sx: { maxHeight: '280px' } }}
                      />
                    </Grid>
                  </>
                ) : null}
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
