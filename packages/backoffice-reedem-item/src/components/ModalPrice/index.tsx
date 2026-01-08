import React, { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import column from './column'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: any
  dataAutoFill: any
}

const ModalPrice = (props: IProps) => {
  const { openModal, toggle, data, dataAutoFill } = props
  const desiredOrder = ['Basic', 'Silver', 'Gold', 'Diamond', 'Black', 'Black (Shareholder)']
  const sortedTiers = data?.sort((a: any, b: any) => {
    return desiredOrder.indexOf(a.name || a.tierName) - desiredOrder.indexOf(b.name || b.tierName)
  })

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='md'>
        <DialogTitle variant='h5' sx={{ mx: 'auto', textAlign: 'center' }}>
          Price using Fooma Coins per Tier
          <Typography>{`${dataAutoFill?.voucherCode}`}</Typography>
        </DialogTitle>
        <DialogContent>
          <MaterialReactTable
            columns={column()}
            data={sortedTiers || []}
            muiTableBodyCellProps={() => ({ sx: { backgroundColor: '#FFF' } })}
            initialState={{ pagination: { pageIndex: 0, pageSize: sortedTiers?.length } }}
            enableColumnActions={false}
            enableTopToolbar={false}
          />
        </DialogContent>
        <DialogActions sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={toggle}>Close</Button>
        </DialogActions>
      </Dialog>
    )
  }, [dataAutoFill?.voucherCode, openModal, sortedTiers, toggle])

  return renderMain
}

export default ModalPrice
