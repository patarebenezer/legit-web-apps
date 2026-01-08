import { useMemo } from 'react'
import { Button, Dialog, DialogTitle, DialogContent, Box, Stack, CircularProgress } from '@mui/material'

import { Info, CheckCircle } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  isUpdate?: boolean
  isSuccess?: boolean
  isLoading?: boolean
  title: string
  subtitle?: string
  titleButton: string
  titleBackButton?: string
  children?: React.ReactNode
  toggle?: () => void
  onSubmit?: (_val: any) => void
}

export function Modal(props: IProps) {
  const {
    openModal,
    title,
    subtitle,
    titleButton,
    titleBackButton,
    children,
    isUpdate,
    isSuccess,
    isLoading,
    toggle,
    onSubmit
  } = props
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} disablePortal>
          <DialogContent sx={{ positon: 'relative' }}>
            {isLoading && (
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '42%',
                  zIndex: '2'
                }}
              >
                <CircularProgress />
              </div>
            )}
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              {isSuccess || title === 'update successfull' ? (
                <CheckCircle style={{ color: '#666CEF', fontSize: '50px' }} />
              ) : (
                <Info style={{ color: '#666CEF', fontSize: '50px' }} />
              )}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <DialogTitle>{title.toUpperCase()}</DialogTitle>
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: '-15px',
                maxWidth: '300px',
                textAlign: 'center'
              }}
            >
              <p className='text-sm text-gray-500 dark:text-white'>{subtitle}</p>
            </Box>
            <Stack>{children}</Stack>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-evenly',
                flexDirection: 'row-reverse',
                marginTop: '30px'
              }}
            >
              {isUpdate ? (
                <Button size='large' variant='contained' type='submit'>
                  {titleButton}
                </Button>
              ) : isSuccess ? (
                <Button size='large' variant='contained' onClick={onSubmit}>
                  {titleButton}
                </Button>
              ) : (
                <Button size='large' variant='contained' onClick={onSubmit}>
                  {titleButton}
                </Button>
              )}
              {!isSuccess && (
                <Button size='large' type='button' sx={{ mr: 2 }} variant='outlined' color='secondary' onClick={toggle}>
                  {titleBackButton}
                </Button>
              )}
            </Box>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [children, isSuccess, isUpdate, onSubmit, openModal, subtitle, title, titleBackButton, titleButton, toggle])

  return renderMain
}

export default Modal
