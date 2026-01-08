import React, { ForwardRefRenderFunction, forwardRef } from 'react'
import { Box, Grid, styled, Typography } from '@mui/material'
import { truncate } from 'lodash'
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

const BasketComponentToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data } = props

  return (
    <StyledBox ref={ref}>
      {data &&
        new Array(data?.qtyBasket || 0).fill('').map((_, index) => (
          <>
            <Grid container spacing={2}>
              <Grid item xs={5} sx={{ position: 'relative' }}>
                <Image
                  src={`data:image/png;base64, ${data.basketQrCode}`}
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
                    bottom: 35,
                    fontWeight: 'bold',
                    fontSize: '6pt'
                  }}
                >
                  {data?.basketCode || ''}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {data?.transferReturnCode || ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>EXP:</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {data?.expiredDate ? dayjs(data.expiredDate, 'YYYY/MM/DD').format('DD MMM YYYY') : ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>KOLI:</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '20pt !important' }}>{`${
                    index + 1
                  } / ${data?.qtyBasket || 0}`}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                height: 65
              }}
            >
              <Box>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {data?.productCode || ''}
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {data?.productName ? truncate(data.productName, { length: 50 }) : ''}
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {`UOM : ${data?.unitOfMeasure || ''}`}
                </Typography>
              </Box>
            </Box>
          </>
        ))}
    </StyledBox>
  )
}

export default forwardRef(BasketComponentToPrint)
