import { useMemo } from 'react'
import { Box, Button } from '@mui/material'

interface IProps {
  isApproved?: boolean
  isRejected?: boolean
  Approved?: () => void
  Rejected?: () => void
}

export function ButtonStatus(props: IProps) {
  const { isApproved, isRejected, Approved, Rejected } = props
  const renderMain = useMemo(() => {
    return (
      <Box justifyContent='flex-start'>
        {isRejected ? (
          <Button size='medium' variant='contained' onClick={Rejected} disabled={true} sx={{ mr: '5px' }}>
            REJECT
          </Button>
        ) : (
          <Button
            size='medium'
            variant='contained'
            onClick={Rejected}
            sx={{ backgroundColour: '#79A70A', background: 'linear-gradient(#F70505 0%, #8F0808 100%)', mr: '5px' }}
          >
            REJECT
          </Button>
        )}
        {isApproved ? (
          <Button size='medium' variant='contained' onClick={Approved} disabled={true}>
            APPROVE
          </Button>
        ) : (
          <Button
            size='medium'
            variant='contained'
            disabled={isApproved}
            onClick={Approved}
            sx={{ backgroundColor: '#9BC90D', background: 'linear-gradient(#9BC90D 0%, #79A70A 100%)' }}
          >
            APPROVE
          </Button>
        )}
      </Box>
    )
  }, [Approved, Rejected, isApproved, isRejected])

  return renderMain
}

export default ButtonStatus
