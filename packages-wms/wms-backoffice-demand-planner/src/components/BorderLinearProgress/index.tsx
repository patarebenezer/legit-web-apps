/* MUI Imports */
import { styled } from '@mui/system'
import { LinearProgress, linearProgressClasses } from '@mui/material'

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 6,
  borderRadius: 3,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === 'light' ? 200 : 800]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 3,
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.primary.light : theme.palette.primary.main
  }
}))

export default StyledLinearProgress
