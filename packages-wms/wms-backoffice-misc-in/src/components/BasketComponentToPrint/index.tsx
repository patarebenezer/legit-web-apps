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
        new Array(data?.qtyBasket || 1).fill('').map((_, index) => (
          <>
            <Grid container spacing={2}>
              <Grid item xs={5} sx={{ position: 'relative' }}>
                <Image
                  src={`data:image/png;base64, ${data?.qtyBasket ? data.bucketQRCode : data.productionUniqueCode}`}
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
                    bottom: data?.qtyBasket ? '20px' : 0,
                    fontWeight: 'bold',
                    fontSize: '6pt'
                  }}
                >
                  {data?.qtyBasket ? data.bucketCode : data.productionUniqueCodeText}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {data?.qtyBasket ? data.mistInNumber : data.masterProductCode}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>{`EXP:${
                    data?.expiredDate ? '' : ' -'
                  }`}</Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {data?.expiredDate ? dayjs(data.expiredDate, 'YYYY/MM/DD').format('DD MMM YYYY') : ''}
                  </Typography>
                  {data?.qtyBasket ? (
                    <>
                      <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                        KOLI:
                      </Typography>
                      <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '20pt !important' }}>{`${
                        index + 1
                      } / ${data?.qtyBasket}`}</Typography>
                    </>
                  ) : null}
                </Box>
              </Grid>
            </Grid>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                height: data?.qtyBasket ? 65 : 100
              }}
            >
              <Box>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {data?.masterProductCode || ''}
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {data?.masterProductName ? truncate(data.masterProductName, { length: 50 }) : ''}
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
