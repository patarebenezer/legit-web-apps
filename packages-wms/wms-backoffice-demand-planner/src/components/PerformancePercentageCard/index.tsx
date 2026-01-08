/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Box, Typography, styled } from '@mui/material'
// import { ArrowDropDown, ArrowDropUp } from '@mui/icons-material'

/* Type Imports */
import { IProps } from './types'

const PerformancePercentageCard: React.FC<IProps> = props => {
  const { title, value } = props

  /* Variables */
  const isPositive = useMemo(() => value > 0, [value])

  /* Render Functions */
  // const StyledBox = useMemo(() => {
  //   return styled(Box)(() => ({
  //     display: 'flex',
  //     flexDirection: 'column',
  //     justifyContent: 'space-between',
  //     height: '100%',
  //     color: isPositive ? '#16A34A' : '#E04440',
  //     backgroundColor: isPositive ? '#F0FDF4' : '#FEF2F2',
  //     padding: '8px 12px',
  //     fontSize: 12,
  //     border: `1px solid ${isPositive ? '#16A34A' : '#EF4444'}`,
  //     borderRadius: 8
  //   }))
  // }, [isPositive])

  const StyledBox = useMemo(() => {
    return styled(Box)(() => ({
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
      color: '#aaa',
      backgroundColor: '#eee',
      padding: '8px 12px',
      fontSize: 12,
      border: '1px solid #aaa',
      borderRadius: 8
    }))
  }, [])

  const StyledTypography = useMemo(() => {
    return styled(Typography)(() => ({
      color: 'inherit',
      fontSize: 'inherit'
    }))
  }, [])

  return (
    <StyledBox>
      <Box>
        <StyledTypography>{title}</StyledTypography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {/* {isPositive ? <ArrowDropUp /> : <ArrowDropDown />} */}
        {/* <StyledTypography sx={{ fontSize: 20, fontWeight: 500 }}>{`${value}%`}</StyledTypography> */}
        <StyledTypography sx={{ fontSize: 20, fontWeight: 500 }}>-%</StyledTypography>
      </Box>
    </StyledBox>
  )
}

export default PerformancePercentageCard
