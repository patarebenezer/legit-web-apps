import React, { ForwardRefRenderFunction, forwardRef } from 'react'
import { Box, Grid, styled, Typography } from '@mui/material'
import Image from 'next/image'
import dayjs from 'dayjs'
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

const KoliToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data } = props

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
                    bottom: '20%',
                    fontWeight: 'bold',
                    fontSize: '6pt'
                  }}
                >
                  {data.bucketCode || ''}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {data.shippingTrackingNumber}
                  </Typography>
                  <Typography sx={{ color: 'black', fontSize: '24pt' }}>{'Exp Date'}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {data.expiredDate ? dayjs(data.expiredDate).format('DD MMM YYYY') : '-'}
                  </Typography>
                  <Typography sx={{ color: 'black', fontSize: '24pt' }}>{`KOLI: `}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '20pt !important' }}>{`${
                    index + 1
                  } / ${data?.bucketQty || 1}`}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 5 }}>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {data?.masterProductCode || ''}
              </Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {data?.productName || ''}
              </Typography>
              <Typography
                sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}
              >{`UOM : ${data?.unitOfMeasure}`}</Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}></Typography>
            </Box>
          </>
        ))}
    </StyledBox>
  )
}

export default forwardRef(KoliToPrint)
