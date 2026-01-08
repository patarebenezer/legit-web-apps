/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Box } from '@mui/material'

/* Third Party Imports */
import QrScanner from 'qr-scanner'
import { useRouter } from 'next/router'

/* Type Imports */
import type { IProps } from './types'

const CameraScanner: React.FC<IProps> = props => {
  const { onDetected, onError } = props

  /* Hooks */
  const router = useRouter()

  /* Effects */
  useEffect(() => {
    let scanner: QrScanner | null = null
    const videoId: any = document.getElementById('qr-video')

    ;(() => {
      scanner = new QrScanner(videoId, result => onDetected(result.data), {
        onDecodeError: error => onError && onError(error),
        highlightScanRegion: true,
        highlightCodeOutline: true,
        returnDetailedScanResult: true
      })

      scanner.start()
    })()

    return () => {
      scanner?.stop()
      scanner?.destroy()
      scanner = null
    }
  }, [router, onDetected, onError])

  return (
    <>
      <Box width='100%' height='75vh'>
        <video id='qr-video' style={{ width: '100%', height: '100%' }} />
      </Box>
    </>
  )
}

export default CameraScanner
