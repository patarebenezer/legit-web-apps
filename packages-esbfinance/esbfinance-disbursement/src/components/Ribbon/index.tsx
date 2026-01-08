import { useMemo } from 'react'
import { Box } from '@mui/material'

interface IProps {
  title: string
  isApproved?: boolean
}

export function Ribbon(props: IProps) {
  const { title, isApproved } = props
  const renderMain = useMemo(() => {
    return (
      <>
        {isApproved ? (
          <Box
            sx={{
              position: 'absolute',
              right: '0px',
              top: '0px',
              zIndex: 1,
              overflow: 'hidden',
              width: '150px',
              height: '150px',
              textAlign: 'right'
            }}
          >
            <Box
              component='span'
              sx={{
                fontSize: '15px',
                fontWeight: 'bold',
                color: '#fff',
                textTransform: 'uppercase',
                textAlign: 'center',
                transform: 'rotate(35deg)',
                width: '200px',
                display: 'block',
                backgroundColour: '#9BC90D',
                background: 'linear-gradient(#9BC90D 0%, #79A70A 100%)',
                boxShadow: '0 3px 10px -5px rgba(0, 0, 0, 1)',
                position: 'absolute',
                top: '33px',
                right: '-35px',
                '::before': {
                  position: 'absolute',
                  left: '0px',
                  top: '100%',
                  zIndex: '-1',
                  borderLeft: '3px solid #79A70A',
                  borderRight: '3px solid transparent',
                  borderBottom: '3px solid transparent',
                  borderTop: '3px solid #79A70A'
                },
                '::after': {
                  position: 'absolute',
                  right: '0px',
                  top: '100%',
                  zIndex: '-1',
                  borderLeft: '3px solid transparent',
                  borderRight: '3px solid #79A70A',
                  borderBottom: '3px solid transparent',
                  borderTop: '3px solid #79A70A'
                }
              }}
            >
              {title}
            </Box>
          </Box>
        ) : (
          <Box
            sx={{
              position: 'absolute',
              right: '0px',
              top: '0px',
              zIndex: 1,
              overflow: 'hidden',
              width: '150px',
              height: '150px',
              textAlign: 'right'
            }}
          >
            <Box
              component='span'
              sx={{
                fontSize: '15px',
                fontWeight: 'bold',
                color: '#fff',
                textTransform: 'uppercase',
                textAlign: 'center',
                transform: 'rotate(35deg)',
                width: '200px',
                display: 'block',
                backgroundColour: '#79A70A',
                background: 'linear-gradient(#F70505 0%, #8F0808 100%)',
                boxShadow: '0 3px 10px -5px rgba(0, 0, 0, 1)',
                position: 'absolute',
                top: '33px',
                right: '-35px',
                '::before': {
                  position: 'absolute',
                  left: '0px',
                  top: '100%',
                  zIndex: '-1',
                  borderLeft: '3px solid #8F0808',
                  borderRight: '3px solid transparent',
                  borderBottom: '3px solid transparent',
                  borderTop: '3px solid #8F0808'
                },
                '::after': {
                  position: 'absolute',
                  right: '0px',
                  top: '100%',
                  zIndex: '-1',
                  borderLeft: '3px solid transparent',
                  borderRight: '3px solid #8F0808',
                  borderBottom: '3px solid transparent',
                  borderTop: '3px solid #8F0808'
                }
              }}
            >
              {title}
            </Box>
          </Box>
        )}
      </>
    )
  }, [title])

  return renderMain
}

export default Ribbon
