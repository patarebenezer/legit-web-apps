/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Box } from '@mui/material'

/* Third Party Imports */
import QrScanner from 'qr-scanner'
interface IProps {
  onDetected: (result: string) => void
  onError?: (error: string | Error) => void
}

const CameraScanner: React.FC<IProps> = ({ onDetected, onError }) => {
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
