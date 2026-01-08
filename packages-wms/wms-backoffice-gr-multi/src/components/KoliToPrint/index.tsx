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
  const { data, bucketCode, qrCode, expiredDate, grDate, goodsReceiveCode, purchaseOrderCode } = props

  return (
    <StyledBox ref={ref}>
      {data &&
        new Array(data.qtyBucket).fill('').map((_, index) => (
          <>
            <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '3pt', textAlign: 'center' }}>
              {purchaseOrderCode} - {goodsReceiveCode}
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={5} sx={{ position: 'relative' }}>
                <Image
                  src={`data:image/png;base64, ${qrCode}`}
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
                  {bucketCode || ''}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: 'black', fontSize: '24pt' }}>{'GR Date'}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {grDate ? dayjs(grDate).format('DD MMM YYYY') : '-'}
                  </Typography>
                  <Typography sx={{ color: 'black', fontSize: '24pt' }}>{'Exp Date'}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                    {expiredDate ? dayjs(expiredDate).format('DD MMM YYYY') : '-'}
                  </Typography>
                  <Typography sx={{ color: 'black', fontSize: '24pt' }}>{`KOLI: `}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '18pt !important' }} mt={-1}>{`${
                    index + 1
                  }/${data?.qtyBucket || 1}`}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '24pt' }}>
                {data?.productCode || ''}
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
