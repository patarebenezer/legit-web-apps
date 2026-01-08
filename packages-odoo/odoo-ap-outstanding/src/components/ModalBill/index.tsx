import React, { useCallback, useMemo } from 'react'
import { Dialog, DialogContent, Box, Grid, Typography, Button, Link } from '@mui/material'
import { CloseOutlined } from '@mui/icons-material'
import MaterialReactTable from 'material-react-table'
import columns from './columns'
import { CoreUtilsNumbro } from '@odoo/utils'
import { LoadingButton } from '@mui/lab'
import { Sync } from '@mui/icons-material'
import { bodyParamsCreateBill } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: (_event?: any, _reason?: any) => void
  dataBill: any
  urlBill: any[]
  isCreateBill: boolean
  isCreateBillCompleted: boolean
  setFormData: (_val: bodyParamsCreateBill) => void
}

export function ModalBill(props: IProps) {
  const { openModal, toggle, dataBill, isCreateBill, isCreateBillCompleted, setFormData, urlBill } = props

  const totalData = dataBill
    ? dataBill?.reduce((accumulator: any, currentValue: any) => {
        return accumulator + currentValue.subtotal_price
      }, 0)
    : 0

  const handleSubmitBill = useCallback(() => {
    setFormData({
      uuid: dataBill.map((value: any) => {
        return value.uuid_row
      })
    })
  }, [dataBill, setFormData])

  const renderButton = useCallback(() => {
    return isCreateBill ? (
      <LoadingButton fullWidth loading loadingPosition='start' variant='contained' startIcon={<Sync />} size='small'>
        Submit
      </LoadingButton>
    ) : (
      <Button
        fullWidth
        onClick={handleSubmitBill}
        variant='contained'
        color='inherit'
        sx={{
          backgroundColor: '#b95b8c',
          color: '#fff',
          ':hover': { backgroundColor: '#a02866' }
        }}
        size='small'
      >
        Submit
      </Button>
    )
  }, [handleSubmitBill, isCreateBill])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
          <DialogContent>
            {isCreateBillCompleted && !isCreateBill ? (
              <Grid container>
                <Grid item xs={12}>
                  <Box display={'flex'} justifyContent={'flex-end'}>
                    <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                  </Box>
                </Grid>
                <Grid item xs={12} display={'flex'} justifyContent={'center'} alignItems={'center'} marginBottom={5}>
                  <Typography
                    variant='body1'
                    textAlign={'center'}
                    fontSize={20}
                    sx={{ color: 'green' }}
                    fontWeight={600}
                  >
                    Create Bill Successfully
                  </Typography>
                </Grid>
                <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
                  <Typography fontSize={13}>To see the detail on apps odoo </Typography>
                  <Link
                    target='_blank'
                    href={`${urlBill[0].url}}`}
                    sx={{ fontStyle: 'italic', textDecoration: 'underline' }}
                  >
                    Click Here
                  </Link>
                </Grid>
              </Grid>
            ) : (
              <Grid container>
                <Grid item xs={12}>
                  <Box display={'flex'} justifyContent={'flex-end'}>
                    <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={columns()}
                    data={dataBill ?? []} //data is undefined on first render
                    initialState={{ density: 'compact' }}
                    manualPagination
                    enableColumnFilters={false}
                    enableSorting={false}
                    enableGlobalFilter={false}
                    enableHiding={false}
                    enableDensityToggle={false}
                    enableFullScreenToggle={false}
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    positionToolbarAlertBanner='bottom'
                    muiTableContainerProps={{ sx: { maxHeight: '200px' } }}
                    muiTableBodyCellProps={{ size: 'small' }}
                    muiTopToolbarProps={{ sx: { display: 'none' } }}
                    muiBottomToolbarProps={{ sx: { display: 'none' } }}
                  />
                </Grid>
                <Grid item xs={9} sx={{ mt: 2 }} display={'flex'} justifyContent={'flex-end'}>
                  <Typography variant='body1' fontWeight={800} fontSize={16} sx={{ mr: 5 }}>
                    Total Bill:
                  </Typography>
                </Grid>
                <Grid item xs={3} sx={{ mt: 2 }} display={'flex'} alignItems={'center'} justifyContent={'flex-end'}>
                  <Typography variant='body1' fontWeight={500} fontSize={16}>
                    {dataBill ? dataBill.length : 0}
                  </Typography>
                </Grid>
                <Grid item xs={9} display={'flex'} justifyContent={'flex-end'}>
                  <Typography variant='body1' fontWeight={800} fontSize={16} sx={{ mr: 5 }}>
                    Total
                  </Typography>
                </Grid>
                <Grid item xs={3} display={'flex'} alignItems={'center'} justifyContent={'flex-end'}>
                  <Typography variant='body1' fontWeight={500} fontSize={16}>
                    {CoreUtilsNumbro.default.formatCurrency(Number(totalData).toFixed(2))}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  {renderButton()}
                </Grid>
              </Grid>
            )}
          </DialogContent>
        </Dialog>
      </>
    )
  }, [dataBill, isCreateBill, isCreateBillCompleted, openModal, renderButton, toggle, totalData, urlBill])

  return renderMain
}

export default ModalBill
