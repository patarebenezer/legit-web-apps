import React, { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { ListOutletByCampaignIdProps } from 'src/types'
import columnOutlets from 'src/pages/columnOutlets'
import { Commons } from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: ListOutletByCampaignIdProps[]
  campaignName: string
  campaignProgram: string
}

const ModalShowAllOutlet = (props: IProps) => {
  const { openModal, toggle, data, campaignName, campaignProgram } = props

  const program = useMemo(
    () => (campaignProgram !== 'NO_PROGRAM' ? ` - ${Commons.toUpperCaseSentence(campaignProgram)}` : ''),
    [campaignProgram]
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='md'>
        <DialogTitle variant='h5' sx={{ mx: 'auto', textAlign: 'center' }}>
          See All Outlet
          <Typography>{`from ${campaignName + program}`}</Typography>
        </DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={columnOutlets()}
            data={data || []}
            muiTableBodyCellProps={() => ({ sx: { backgroundColor: '#FFF' } })}
            initialState={{ pagination: { pageIndex: 0, pageSize: 5 } }}
            enableColumnActions={false}
            enableTopToolbar={false}
          />
        </DialogContent>
        <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Button onClick={toggle}>Close</Button>
        </DialogActions>
      </Dialog>
    )
  }, [campaignName, data, openModal, program, toggle])

  return renderMain
}

export default ModalShowAllOutlet
