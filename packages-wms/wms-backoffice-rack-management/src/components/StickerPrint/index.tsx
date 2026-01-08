import React, { ForwardRefRenderFunction, forwardRef } from 'react'
import { Box, Grid, styled, Typography } from '@mui/material'
import Image from 'next/image'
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

const StickerPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const { data } = props

  return (
    <StyledBox ref={ref}>
      <>
        <Grid container spacing={2}>
          <Grid item xs={10} sx={{ margin: 'auto', position: 'relative' }}>
            <Image
              src={`data:image/png;base64, ${data?.qr || ''}`}
              alt='bucket_qr_code'
              width={500}
              height={500}
              style={{ width: '100%' }}
              priority
            />
          </Grid>
          <Grid item xs={12}>
            <Typography
              sx={{
                color: 'black',
                translate: '-50%',
                position: 'absolute',
                left: '50%',
                bottom: '20%',
                fontWeight: 'bold',
                fontSize: '6pt'
              }}
            >
              {data?.code || ''}
            </Typography>
          </Grid>
          <Box sx={{ display: 'flex', margin: 'auto' }}>
            <Typography
              sx={{
                color: 'black',
                fontWeight: 'bold',
                fontSize: '6pt',
                textAlign: 'center'
              }}
            >
              {data?.storageName || ''}
            </Typography>
            <Typography
              sx={{
                color: 'black',
                fontWeight: 'bold',
                fontSize: '6pt',
                textAlign: 'center'
              }}
            >
              {' - '}
            </Typography>
            <Typography
              sx={{
                color: 'black',
                fontWeight: 'bold',
                fontSize: '6pt',
                textAlign: 'center'
              }}
            >
              {data?.level || ''}
            </Typography>
          </Box>
        </Grid>
      </>
    </StyledBox>
  )
}

export default forwardRef(StickerPrint)
