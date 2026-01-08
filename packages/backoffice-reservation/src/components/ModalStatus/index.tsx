import React, { useCallback, useMemo } from 'react'
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Button, Card } from '@mui/material'
import { startCase, camelCase } from 'lodash'
import MaterialReactTable from 'material-react-table'
import columnStatus from './column'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data: any
}
const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}
const statusValues = [
  'ACCEPTED',
  'DELAY',
  'DEPARTED',
  'WAITING_LIST',
  'CONFIRMED',
  'TENTATIVE',
  'QUICK_DEPARTED',
  'WL_PHONE',
  'ARRIVED',
  'CANCELED',
  'QUICK_TABLE',
  'CANCEL_WL',
  'SEATED',
  'NO_SHOW',
  'NO_ANSWER',
  'LEFT_MESSAGE',
  'CHECK_PAID',
  'DELETED',
  'WRONG_NUMBER',
  'DP_DONE'
]

export function ModalStatus(props: IProps) {
  const { openModal, toggle, data } = props

  const getStatusStyles = useCallback((status: any) => {
    const statusToBorderColor: Record<string, string> = {
      DP_DONE: '#72e128',
      ACCEPTED: '#839ef9',
      DELAY: '#d7e4fd',
      DEPARTED: '#c175b6',
      WAITING_LIST: '#f29865',
      CONFIRMED: '#566bc5',
      TENTATIVE: '#deacad',
      QUICK_DEPARTED: '#d27b76',
      WL_PHONE: '#d2b975',
      ARRIVED: '#a591c8',
      CANCELED: '#d2d5d5',
      QUICK_TABLE: '#f9f3a2',
      CANCEL_WL: '#a8d9f4',
      SEATED: '#abdde4',
      NO_SHOW: '#6b6b6b',
      NO_ANSWER: 'rgba(156, 110, 58, 1)',
      LEFT_MESSAGE: '#a69379',
      CHECK_PAID: '#6d6d4e',
      DELETED: '#9ea3a4',
      WRONG_NUMBER: '#867760'
    }

    const statusToTextColor: Record<string, string> = {
      DP_DONE: '#72e128',
      ACCEPTED: '#6f8ef8',
      DELAY: '#c8dbfb',
      DEPARTED: '#a22c90',
      WAITING_LIST: '#f08d57',
      CONFIRMED: '#566bc5',
      TENTATIVE: '#deacad',
      QUICK_DEPARTED: '#d27b76',
      WL_PHONE: '#d2b975',
      ARRIVED: '#a591c8',
      CANCELED: '#d2d5d5',
      QUICK_TABLE: '#878997',
      CANCEL_WL: '#646679',
      SEATED: '#abdde4',
      NO_SHOW: '#6b6b6b',
      NO_ANSWER: 'rgba(156, 110, 58, 1)',
      LEFT_MESSAGE: '#a69379',
      CHECK_PAID: '#6d6d4e',
      DELETED: '#9ea3a4',
      WRONG_NUMBER: '#867760'
    }

    return {
      borderRadius: '16px',
      border: `1px solid ${statusToBorderColor[status] || '#FDB528'}`,
      color: statusToTextColor[status] || '#fdb528',
      p: '0.25rem',
      textAlign: 'center',
      alignItems: 'center'
    }
  }, [])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='md'>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Status
          </Typography>
          <Typography variant='body1' sx={{ marginTop: '15px' }}>
            Select status for this reservation
          </Typography>
        </DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={columnStatus}
            data={[] || []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
            enableDensityToggle={false}
            enableHiding={false}
            enableFullScreenToggle={false}
            enableStickyFooter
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
            enableRowSelection={false}
            enablePagination={false}
            enableColumnFilters={false}
            enableGlobalFilter={false}
            enableBottomToolbar={false}
            positionToolbarAlertBanner='bottom'
            rowCount={0}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              marginTop: '10px',
              borderTop: '1px solid rgba(76, 78, 100, 0.12)'
            }}
          />
          <Box display='flex' flexWrap='wrap'>
            {statusValues.map(item => (
              <Card
                key={item}
                sx={{
                  width: '185px',
                  height: '66px',
                  ...getStatusStyles(item),
                  margin: '13px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}
              >
                {toPascalCase(item)}
              </Card>
            ))}
          </Box>
        </DialogContent>
        <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Box className='demo-space-x'>
            <Button size='large' color='primary' variant='contained' onClick={toggle}>
              Submit
            </Button>
            <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
              Cancel
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    )
  }, [getStatusStyles, openModal, toggle])

  return renderMain
}

export default ModalStatus
