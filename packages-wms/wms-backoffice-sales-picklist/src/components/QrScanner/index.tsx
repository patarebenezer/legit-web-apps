import { useEffect } from 'react'
import { Box } from '@mui/material'
import QrScanner from 'qr-scanner'
import { useRouter } from 'next/router'
interface IProps {
  onDetected: (result: string) => void
  onError?: (error: string | Error) => void
  openModal: boolean
}

export default function CameraScanner({ onDetected, onError, openModal }: IProps) {
  const router = useRouter()
  useEffect(() => {
    const videoId: any = document.getElementById('qr-video')

    async function qr() {
      const scanner = new QrScanner(videoId, result => onDetected(result.data), {
        onDecodeError: error => onError && onError(error),
        highlightScanRegion: true,
        highlightCodeOutline: true
      })

      await scanner.start()

      if (openModal === false) {
        scanner.stop()
        scanner.destroy()
        videoId.remove()
        router.reload()
      }
    }
    qr()
  }, [onDetected, onError, openModal])

  return (
    <>
      <Box height='300px' mb={10}>
        <video id='qr-video' style={{ width: '100%', height: '100%' }} />
      </Box>
    </>
  )
}
