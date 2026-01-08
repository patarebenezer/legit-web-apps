import { ReactNode, useMemo } from 'react'

import { Box, Grid, TextField } from '@mui/material'

interface IProps {
  warehouse: ReactNode
  name: ReactNode
  address1: ReactNode
  city: ReactNode
  postal: ReactNode
}

export function DetailItemOutlet(props: IProps) {
  const { warehouse, name, address1, city, postal } = props

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ marginBottom: 10 }}>
        <Grid container spacing={5} style={{ padding: '10px' }}>
          <Grid item xs={12} md={6}>
            <TextField
              id='warehouse'
              label='Warehouse'
              type='text'
              size='small'
              value={`${warehouse} - ${name}`}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        <Grid container spacing={5} style={{ padding: '10px' }}>
          <Grid item xs={12} md={6}>
            <TextField
              id='address'
              label='Address'
              type='text'
              size='small'
              value={address1}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        <Grid container spacing={5} style={{ padding: '10px' }}>
          <Grid item xs={6} md={3}>
            <TextField
              id='city'
              label='City'
              type='text'
              size='small'
              value={city}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              id='postal'
              label='Postal Code'
              type='text'
              size='small'
              value={postal}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
      </Box>
    )
  }, [warehouse, name, address1, city, postal])

  return renderMain
}

export default DetailItemOutlet
