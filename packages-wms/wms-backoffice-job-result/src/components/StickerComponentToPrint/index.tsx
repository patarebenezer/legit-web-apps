/* React Imports */
import React, { forwardRef, ForwardRefRenderFunction } from 'react'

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
    fontSize: '9pt'
  },
  '@media print': {
    '& .page-break': {
      pageBreakBefore: 'always'
    },
    display: 'block'
  }
})

const StickerComponentToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data } = props

  return data ? (
    <StyledBox ref={ref}>
      {data &&
        new Array(data.qtyPrint).fill('').map((_, index) => (
          <>
            <Grid container sx={{ mt: 5 }}>
              <Grid item xs={5} sx={{ position: 'relative', textAlign: 'center' }}>
                <Image
                  src={`data:image/png;base64, ${data.productionUniqueCode}`}
                  alt='bucket_qr_code'
                  layout='responsive'
                  width={100}
                  height={100}
                  style={{ width: '100%' }}
                  priority
                />
                <Typography
                  sx={{
                    color: 'black',
                    translate: '-50%',
                    position: 'absolute',
                    left: '50%',
                    bottom: -10,
                    fontWeight: 'medium',
                    fontSize: '10pt'
                  }}
                >
                  {data?.productionUniqueCodeText || ''}
                </Typography>
              </Grid>
              <Grid item xs={7}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    height: '100%'
                  }}
                >
                  <Box>
                    <Typography sx={{ fontWeight: 'medium', color: 'black', fontSize: '9pt' }}>
                      {data?.masterProductCode || ''}
                    </Typography>
                    <Typography sx={{ fontWeight: 'bold', color: 'black', fontSize: '10pt' }}>
                      {data?.masterProductName ? truncate(data.masterProductName, { length: 75 }) : ''}
                    </Typography>
                    <Typography sx={{ fontWeight: 'medium', color: 'black', fontSize: '9pt' }}>
                      {`UOM : ${data?.unitOfMeasure || ''}`}
                    </Typography>
                    <Typography sx={{ fontWeight: 'medium', color: 'black', fontSize: '9pt' }}>
                      {data?.productionDate
                        ? `Prod. ${dayjs(data.productionDate, 'YYYY/MM/DD').format('DD MMM YYYY')} - ${
                            data?.batch || ''
                          }`
                        : ''}
                    </Typography>
                    <Typography sx={{ fontWeight: 'bold', color: 'black', fontSize: '16pt', mt: 1 }}>
                      {data?.expiredDate ? `Exp ${dayjs(data.expiredDate, 'YYYY/MM/DD').format('DD MMM YYYY')}` : ''}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
            {index + 1 === data.qtyPrint ? null : <div className='page-break' />}
          </>
        ))}
    </StyledBox>
  ) : null
}

export default forwardRef(StickerComponentToPrint)
