/* eslint-disable @next/next/no-img-element */
/* React Imports */
import React, { Fragment, useRef, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  Tooltip
} from '@mui/material'

/* Icon Imports */
import { AddAPhoto, AddAPhotoOutlined, Cameraswitch, Clear } from '@mui/icons-material'

/* Third Party Imports */
import ReactWebcam from 'react-webcam'
import { LoadingButton } from '@mui/lab'

const videoConstraints = {
  width: 300,
  height: 400,
  facingMode: 'user'
}

interface IProps {
  /** @default Infinity */
  max?: number
  imageSrcs: Array<{
    src: string
    /** @default true */
    isDeleteable?: boolean
  }>
  onCapture: (_imageSrc: string) => void
  onDelete: (_index: number) => void
  disabled?: boolean
  /** @default true */
  multiple?: boolean
  /** @default false */
  enableMiniSize?: boolean
}

const Webcam: React.FC<IProps> = props => {
  const {
    max = Infinity,
    imageSrcs,
    onCapture,
    onDelete,
    disabled = false,
    multiple = true,
    enableMiniSize = false
  } = props

  /* Refs */
  const webcamRef = useRef<any>(null)

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)
  const [isCameraReady, setIsCameraReady] = useState(false)
  const [isWebcamDialogOpen, setIsWebcamDialogOpen] = useState(false)
  const [webcamFacingMode, setWebcamFacingMode] = useState<'environment' | 'user'>('environment')
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false)
  const [selectedImageSrc, setSelectedImageSrc] = useState('')

  /* Functions */
  const toggleWebcamDialog = () => setIsWebcamDialogOpen(prev => !prev)
  const toggleWebcamFacingMode = () => setWebcamFacingMode(prev => (prev === 'user' ? 'environment' : 'user'))
  const toggleImageDialog = () => setIsImageDialogOpen(prev => !prev)

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot()
    onCapture(imageSrc)
    toggleWebcamDialog()
  }, [webcamRef, onCapture])

  /* Render Functions */
  const renderMainBox = () => {
    if (enableMiniSize) {
      return (
        <Button
          disabled={disabled}
          variant='outlined'
          color='primary'
          size='small'
          style={{ color: '#666CFF' }}
          startIcon={<AddAPhotoOutlined color='primary' />}
          onClick={toggleWebcamDialog}
        >
          Take Photo
        </Button>
      )
    }
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: '41px',
          gap: '10px',
          border: '2px dashed',
          borderColor: '#CED4DA',
          borderRadius: '4px',
          cursor: disabled ? undefined : 'pointer',
          background: disabled ? '#F2F6FC' : undefined
        }}
        {...(disabled ? {} : { onClick: toggleWebcamDialog })}
      >
        <AddAPhoto fontSize='large' sx={{ color: disabled ? '#CED4DA' : undefined }} />
        <Typography
          sx={{ fontWeight: 500, fontSize: '16px', textTransform: 'uppercase' }}
          color={disabled ? '#CED4DA' : 'primary'}
        >
          Take Photo
        </Typography>
      </Box>
    )
  }

  const renderImageList = (
    imageSrcs: Array<{
      src: string
      /** @default true */
      isDeleteable?: boolean
    }>
  ) => {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: disabled ? 'flex-start' : 'center',
          p: 2,
          gap: 2,
          border: '2px dashed',
          borderColor: '#CED4DA',
          borderRadius: 1,
          background: disabled ? '#F2F6FC' : undefined
        }}
      >
        {imageSrcs?.map((imageSrc, index) => (
          <Fragment key={index}>
            <Box
              sx={{
                position: 'relative',
                width: enableMiniSize ? 60 : 130,
                height: enableMiniSize ? 60 : 130,
                borderRadius: 1,
                overflow: 'hidden',
                cursor: 'pointer'
              }}
              onClick={() => {
                setSelectedImageSrc(imageSrc.src)
                toggleImageDialog()
              }}
            >
              {disabled || imageSrc.isDeleteable === false ? null : (
                <IconButton
                  sx={{
                    position: 'absolute',
                    zIndex: 1,
                    top: 0,
                    right: 0,
                    color: 'white'
                  }}
                  onClick={e => {
                    onDelete(index)
                    e.stopPropagation()
                  }}
                >
                  <Clear />
                </IconButton>
              )}
              <img
                src={imageSrc.src}
                alt={`image-${index + 1}`}
                style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%' }}
              />
            </Box>
          </Fragment>
        ))}
        {disabled || !multiple || imageSrcs.length >= max ? null : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              width: 130,
              height: 130,
              border: '2px solid #666CFF',
              borderRadius: 1,
              cursor: 'pointer'
            }}
            onClick={toggleWebcamDialog}
          >
            <AddAPhoto fontSize='large' />
            <Typography sx={{ fontWeight: 500, fontSize: '16px', textTransform: 'uppercase' }} color='primary'>
              Take Photo
            </Typography>
          </Box>
        )}
      </Box>
    )
  }

  const renderWebcamDialog = () => (
    <Dialog
      open={isWebcamDialogOpen}
      onClose={toggleWebcamDialog}
      TransitionProps={{
        onExited: () => {
          setIsCameraReady(false)
          setIsClosingModal(false)
        }
      }}
    >
      <DialogTitle align='center'>Take Photo</DialogTitle>
      <DialogContent>
        <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ReactWebcam
            audio={false}
            height={400}
            ref={webcamRef}
            screenshotFormat='image/jpeg'
            screenshotQuality={1}
            width={300}
            videoConstraints={{ ...videoConstraints, facingMode: webcamFacingMode }}
            onUserMedia={() => setIsCameraReady(true)}
            onUserMediaError={() => setIsCameraReady(false)}
          />
          <Tooltip title='Switch Camera'>
            <IconButton sx={{ position: 'absolute', top: 0, right: 0 }} onClick={toggleWebcamFacingMode}>
              <Cameraswitch sx={{ color: 'white' }} />
            </IconButton>
          </Tooltip>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <LoadingButton
          variant='contained'
          sx={{ width: 100 }}
          loading={isClosingModal}
          onClick={() => {
            capture()
            setIsClosingModal(true)
          }}
          disabled={!isCameraReady}
        >
          Take
        </LoadingButton>
        <LoadingButton
          variant='outlined'
          sx={{ width: 100 }}
          loading={isClosingModal}
          onClick={() => {
            toggleWebcamDialog()
            setIsClosingModal(true)
          }}
        >
          Cancel
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )

  const renderImageDialog = () => (
    <Dialog
      open={isImageDialogOpen}
      onClose={toggleImageDialog}
      TransitionProps={{ onExited: () => setIsClosingModal(false) }}
    >
      <DialogTitle align='center'>Photo</DialogTitle>
      <DialogContent>
        <Box sx={{ position: 'relative', width: 300, height: 400 }}>
          <img src={selectedImageSrc} alt='to_be_uploaded_image' style={{ objectFit: 'cover', width: '100%' }} />
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <LoadingButton
          variant='contained'
          sx={{ width: 100 }}
          loading={isClosingModal}
          onClick={() => {
            toggleImageDialog()
            setIsClosingModal(true)
          }}
        >
          Close
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )

  return (
    <>
      {imageSrcs?.length ? renderImageList(imageSrcs) : renderMainBox()}
      {renderWebcamDialog()}
      {renderImageDialog()}
    </>
  )
}

export default Webcam
