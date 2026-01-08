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

const BasketComponentToPrintTempInventory: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  return (
    <StyledBox ref={ref}>
      {Array.from(new Array(props.qtyBasket), (_, index) => (
        <>
          <Grid container spacing={2}>
            <Grid item xs={5}>
              <Box sx={{ position: 'relative' }}>
                <Image
                  src={`data:image/png;base64, ${props.qrCode}`}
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
                  {props.basketCode || ''}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={7}>
              <Box sx={{ mt: 1 }}>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                  {props.transferReturnCode || ''}
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>{`EXP:${
                  props.expiredDate ? '' : ' -'
                }`}</Typography>
                {props.expiredDate ? (
                  <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                    {dayjs(props.expiredDate).format('DD MMM YYYY')}
                  </Typography>
                ) : null}
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>KOLI:</Typography>
                <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '20pt !important' }}>{`${index + 1} / ${
                  props.qtyBasket || 0
                }`}</Typography>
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
                {props.productCode || ''}
              </Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                {props.productName ? truncate(props.productName, { length: 50 }) : ''}
              </Typography>
              <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: '8pt !important' }}>
                {`UOM : ${props.unitOfMeasure || ''}`}
              </Typography>
            </Box>
          </Box>
        </>
      ))}
    </StyledBox>
  )
}

export default forwardRef(BasketComponentToPrintTempInventory)
