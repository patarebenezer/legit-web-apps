/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogContent, DialogActions, Typography, Button } from '@mui/material'

/* Third Party Imports */
import Image from 'next/image'

/* Type Imports */
import type { IProps } from './types'

const SuccessAnalyzeForecastModal: React.FC<IProps> = props => {
  const { forecastCode, analyzeCode, ...rest } = props

  return (
    <Dialog {...rest}>
      <DialogContent sx={{ textAlign: 'center' }}>
        <Image
          src='/images/pages/wms/customer-survey.svg'
          alt='success_generate_forecast_image'
          width={200}
          height={200}
        />
      </DialogContent>
      <DialogContent>
        <Typography variant='h4' textAlign='center'>
          {'Analyze Forecast'}
        </Typography>
      </DialogContent>
      <DialogContent>
        <Typography textAlign='center'>
          <b>Forecast ID: {`${forecastCode || '-'}${analyzeCode ? ` - ${analyzeCode}` : ''}`}</b> is under review, it
          will automatically processing if its done
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button fullWidth variant='contained' color='primary' onClick={e => props.onClose?.(e, 'backdropClick')}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SuccessAnalyzeForecastModal
