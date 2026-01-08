import { ReactNode, useMemo } from 'react'

import { Box, Grid, TextField } from '@mui/material'

interface IProps {
  item_code: ReactNode
  product_code: ReactNode
  item_type: ReactNode
  item_desc: ReactNode
  site_code: ReactNode
  uom: ReactNode
}

export function DetailItem(props: IProps) {
  const { item_code, item_desc, item_type, product_code, site_code, uom } = props

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ marginBottom: 10 }}>
        <Grid container spacing={2} style={{ padding: '6px' }}>
          <Grid item xs={12} md={3}>
            <TextField
              id='item_code'
              label='Item Code'
              type='text'
              size='small'
              value={item_code ? item_code : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              id='item_desc'
              label='Item Desc'
              type='text'
              size='small'
              value={item_desc ? item_desc : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} style={{ padding: '6px', marginBottom: '10px' }}>
          <Grid item xs={4} md={2}>
            <TextField
              id='product_code'
              label='Product Code'
              type='text'
              size='small'
              value={product_code ? product_code : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={4} md={2}>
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
          <Grid item xs={4} md={2}>
            <TextField
              id='item_type'
              label='Item Type'
              type='text'
              size='small'
              value={item_type ? item_type : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
      </Box>
    )
  }, [item_code, item_desc, item_type, product_code, site_code, uom])

  return renderMain
}

export default DetailItem
