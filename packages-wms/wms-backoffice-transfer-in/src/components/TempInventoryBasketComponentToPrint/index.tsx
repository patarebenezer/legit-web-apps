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

const TempInventoryBasketComponentToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const {
    transferRequestCode,
    basketQrCode,
    basketCode,
    qtyBasket,
    expiredDate,
    productCode,
    productName,
    unitOfMeasure
  } = props

  return (
    <StyledBox ref={ref}>
      {qtyBasket
        ? Array.from(new Array(qtyBasket || 0), (_, index) => (
            <>
              <Grid container spacing={2}>
                <Grid item xs={5}>
                  <Box sx={{ position: 'relative' }}>
                    <Image
                      src={`data:image/png;base64, ${basketQrCode || ''}`}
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
                        left: '50%',
                        bottom: 0,
                        fontWeight: 'bold',
                        fontSize: '6pt'
                      }}
                    >
                      {basketCode || ''}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={7}>
                  <Box sx={{ mt: 1 }}>
                    <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                      {transferRequestCode || ''}
                    </Typography>
                    <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                      {`EXP: ${expiredDate ? '' : '-'}`}
                    </Typography>
                    {expiredDate ? (
                      <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                        {dayjs(expiredDate, 'YYYY/MM/DD').format('DD MMM YYYY')}
                      </Typography>
                    ) : null}
                    {qtyBasket ? (
                      <>
                        <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                          KOLI:
                        </Typography>
                        <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '20pt !important' }}>{`${
                          index + 1
                        } / ${qtyBasket}`}</Typography>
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
                  minHeight: 50
                }}
              >
                <Box>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {productCode || ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {productName ? truncate(productName, { length: 75 }) : ''}
                  </Typography>
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {`UOM : ${unitOfMeasure || ''}`}
                  </Typography>
                </Box>
              </Box>
            </>
          ))
        : null}
    </StyledBox>
  )
}

export default forwardRef(TempInventoryBasketComponentToPrint)
