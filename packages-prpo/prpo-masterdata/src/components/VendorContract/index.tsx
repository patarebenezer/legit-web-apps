import { ReactNode, useMemo } from 'react'

import { Box, Grid, TextField } from '@mui/material'

interface IProps {
  site_code: ReactNode
  item_code: ReactNode
  item_desc: ReactNode
  rank: ReactNode
  vendor_code: ReactNode
  uom: ReactNode
  vendor_name: ReactNode
}

export function DetailVendorContract(props: IProps) {
  const { site_code, item_code, item_desc, rank, vendor_code, uom, vendor_name } = props

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ marginBottom: 10 }}>
        <Grid container spacing={2} style={{ padding: '8px' }}>
          <Grid item xs={12} md={1}>
            <TextField
              id='site_code'
              label='Site Code'
              type='text'
              size='small'
              value={site_code ? site_code : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              id='vendor_code'
              label='Vendor Code'
              type='text'
              size='small'
              value={vendor_code ? `${vendor_code + ' - ' + vendor_name}` : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} style={{ padding: '8px' }}>
          <Grid item xs={6} md={1}>
            <TextField
              id='rank'
              label='Rank'
              type='text'
              size='small'
              value={rank ? rank : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={6} md={1}>
            <TextField
              id='uom'
              label='UoM'
              type='text'
              size='small'
              value={uom ? uom : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={6} md={5}>
            <TextField
              id='item_code'
              label='Item'
              type='text'
              size='small'
              value={item_code ? `${item_code + ' - ' + item_desc}` : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
      </Box>
    )
  }, [site_code, item_code, item_desc, rank, vendor_code, uom])

  return renderMain
}

export default DetailVendorContract
