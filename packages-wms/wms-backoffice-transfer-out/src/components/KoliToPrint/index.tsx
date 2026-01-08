/* React Imports */
import React, { forwardRef } from 'react'

/* MUI Imports */
import { Box, Grid, styled, Typography } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import Image from 'next/image'

/* Type Imports */
import type { IProps } from './types'

const StyledBox = styled(Box)({
  display: 'none',
  '@media print': {
    '& .page-break': {
      pageBreakBefore: 'always'
    },
    display: 'block'
  }
})

const StyledTypography = styled(Typography)({
  color: 'black',
  fontWeight: 'bold',
  fontSize: '12pt',
  lineHeight: '15pt'
})

const KoliToPrint: React.ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data, qrCode, printBy } = props

  return (
    <StyledBox ref={ref}>
      {data &&
        Array.from(new Array(data.qtyPackage), (_, index) => (
          <>
            <Grid container sx={{ ml: 2, pt: 2 }}>
              <Grid item xs={5}>
                <Box sx={{ position: 'relative' }}>
                  <Image
                    src={`data:image/png;base64, ${qrCode}`}
                    alt='bucket_qr_code'
                    layout='responsive'
                    width={100}
                    height={100}
                    priority
                  />
                  <Typography
                    sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      bottom: -5,
                      color: 'black',
                      fontWeight: 'bold',
                      fontSize: '12pt'
                    }}
                  >
                    {data.transferOutCode || ''}
                  </Typography>
                </Box>
              </Grid>
              <Grid
                item
                xs={7}
                sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pr: 5 }}
              >
                <Box>
                  <StyledTypography>{data.transferRequestCode || ''}</StyledTypography>
                  <StyledTypography>
                    {data?.deliveryDate ? dayjs(data.deliveryDate, 'YYYY/MM/DD').format('DD MMM YYYY') : ''}
                  </StyledTypography>
                  <StyledTypography>{data?.destinationMasterWarehouse.masterWarehouseName ?? ''}</StyledTypography>
                  <Grid container spacing={1} sx={{ pt: 1 }}>
                    <Grid item xs='auto'>
                      <StyledTypography sx={{ fontWeight: 'normal', fontSize: '8pt', lineHeight: '10pt' }}>
                        {'PIC:'}
                      </StyledTypography>
                    </Grid>
                    <Grid item xs>
                      <StyledTypography sx={{ fontSize: '8pt', lineHeight: '10pt' }}>{printBy}</StyledTypography>
                    </Grid>
                  </Grid>
                </Box>
                <Box>
                  <StyledTypography sx={{ fontWeight: 'normal', fontSize: '8pt', lineHeight: '12pt' }}>
                    {'KOLI:'}
                  </StyledTypography>
                  <StyledTypography sx={{ fontSize: '24pt', lineHeight: '24pt' }}>{`${index + 1}/${
                    data?.qtyPackage || 1
                  }`}</StyledTypography>
                </Box>
              </Grid>
            </Grid>
            {index + 1 === data.qtyPackage ? null : <div className='page-break' />}
          </>
        ))}
    </StyledBox>
  )
}

export default forwardRef(KoliToPrint)
