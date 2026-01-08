/* React Imports */
import React from 'react'

/* MUI Imports */
import { Typography, Grid, Box, Chip } from '@mui/material'

/** Third Party Imports */
import dayjs from 'dayjs'

type IPropsEdit = {
  poNumber: string
  receiveDate: string
  status: string
  grNumber: string
  deliveryDate: string
}

const DataInformation: React.FC<IPropsEdit> = props => {
  /** Params */

  const { deliveryDate, grNumber, poNumber, receiveDate, status } = props

  /** Funtions */
  const formatSentence = (str: string) => {
    let result = str.toLowerCase().replace(/_/g, ' ').split(' ')
    result = result.map(word => word.charAt(0).toUpperCase() + word.slice(1))
    return result.join(' ')
  }

  /** Render Functions */
  const renderStatus = (status: string) => {
    switch (formatSentence(status)) {
      case 'New':
        return <Chip size='small' label='New' color='info' />
      case 'Draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'Withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'Authorized':
        return <Chip size='small' label='Authorized' color='success' />
      case 'In Progress':
        return <Chip size='small' label='In Progress' color='primary' />
      default:
        return <Chip size='small' label={formatSentence(status)} color='secondary' />
    }
  }
  return (
    <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
      <Grid item xs={12} md={4}>
        <Box display='flex' gap={2}>
          <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
            <Typography color='#4C4E64AD'>PO Number</Typography>
            <Typography color='#4C4E64AD'>:</Typography>
          </Box>
          <Typography>{poNumber || '-'}</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={4}>
        <Box display='flex' gap={2}>
          <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
            <Typography color='#4C4E64AD'>Receive Date</Typography>
            <Typography color='#4C4E64AD'>:</Typography>
          </Box>
          <Typography>{receiveDate ? dayjs(receiveDate).format('DD MMM YYYY') : '-'}</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={4}>
        <Box display='flex' gap={2}>
          <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
            <Typography color='#4C4E64AD'>Status</Typography>
            <Typography color='#4C4E64AD'>:</Typography>
          </Box>
          <Typography>{status ? renderStatus(status) : ''}</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={4}>
        <Box display='flex' gap={2}>
          <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
            <Typography color='#4C4E64AD'>GR Number</Typography>
            <Typography color='#4C4E64AD'>:</Typography>
          </Box>
          <Typography>{grNumber || '-'}</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={8}>
        <Box display='flex' gap={2}>
          <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
            <Typography color='#4C4E64AD'>Delivery Date</Typography>
            <Typography color='#4C4E64AD'>:</Typography>
          </Box>
          <Typography>{deliveryDate ? dayjs(deliveryDate).format('DD MMM YYYY') : '-'}</Typography>
        </Box>
      </Grid>
    </Grid>
  )
}

export default DataInformation
