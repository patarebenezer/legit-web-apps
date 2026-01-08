/* React Imports */
import React, { ForwardRefRenderFunction, forwardRef } from 'react'

/* MUI Imports */
import { Box, Grid, styled, Typography } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import Image from 'next/image'
import truncate from 'lodash/truncate'

/* Type Imports */
import type { IProps } from './types'

const StyledBox = styled(Box)({
  display: 'none',
  '& *': {
    fontSize: '6pt !important'
  },
  '@media print': {
    '& .page-break': {
      pageBreakBefore: 'always'
    },
    display: 'block',
    padding: '0.5rem'
  }
})

const PalletComponentToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data, jobOrderCode } = props

  return (
    <StyledBox ref={ref}>
      {data &&
        new Array(data.bucketQty).fill('').map((_, index) => (
          <>
            <Grid container spacing={2}>
              <Grid item xs={5} sx={{ position: 'relative' }}>
                <Image
                  src={`data:image/png;base64, ${data.bucketQRCode}`}
                  alt='bucket_qr_code'
                  width={500}
                  height={500}
                  style={{ width: '100%' }}
                  priority
                />
                <Typography
                  sx={{
                    color: 'black',
                    translate: '-50%',
                    position: 'absolute',
                    left: '55%',
                    bottom: 0,
                    fontWeight: 'bold',
                    fontSize: '6pt'
                  }}
                >
                  {data?.bucketCode || ''}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {jobOrderCode || ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>EXP:</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {data?.expiredDate ? dayjs(data.expiredDate, 'YYYY/MM/DD').format('DD MMM YYYY') : ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>{`KOLI: ${index + 1} / ${
                    data?.bucketQty || 1
                  }`}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 13 }}>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {data?.masterProductCode || ''}
              </Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {data?.masterProductName ? truncate(data.masterProductName, { length: 75 }) : ''}
              </Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {`UOM : ${data?.unitOfMeasure || ''}`}
              </Typography>
            </Box>
          </>
        ))}
    </StyledBox>
  )
}

export default forwardRef(PalletComponentToPrint)
