/* React Imports */
import React, { useRef, useEffect } from 'react'

/* MUI Imports */
import { Box } from '@mui/material'

/* Third Party Imports */
import QrScanner from 'qr-scanner'

/* Type Imports */
import type { IProps } from './types'

const CameraScanner: React.FC<IProps> = props => {
  const { onDetected, onError } = props

  /* Refs */
  const scanner = useRef<QrScanner | null>(null)

  /* Effects */
  useEffect(() => {
    const videoId: any = document.getElementById('qr-video')

    ;(() => {
      scanner.current = new QrScanner(videoId, result => onDetected(result.data), {
        onDecodeError: error => onError && onError(error),
        highlightScanRegion: true,
        highlightCodeOutline: true,
        returnDetailedScanResult: true,
        preferredCamera: 'environment'
      })

      scanner.current.start()
    })()

    return () => {
      scanner.current?.stop()
      scanner.current?.destroy()
      scanner.current = null
    }
  }, [onDetected, onError])

  return (
    <>
      <Box height='300px' mb={10}>
        <video id='qr-video' style={{ width: '100%', height: '100%' }} />
      </Box>
    </>
  )
}

export default CameraScanner
