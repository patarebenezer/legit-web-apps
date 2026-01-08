import { Box } from '@mui/material'

export function Tag({ status }: { status: string }) {
  return (
    <Box
      sx={{
        borderRadius: '16px',
        background: 'linear-gradient(0deg, #FDB528, #FDB528), linear-gradient(0deg, #FFFFFFE0, #FFFFFFE0)',
        // color: status === 'draft' ? '#FDB528' : status === 'active' ? '#72E128' : '#FF4D49',
        color: '#FFF',
        maxWidth: '9ch',
        p: '0.25rem',
        textAlign: 'center',
        alignItems: 'center'
      }}
    >
      {status.toUpperCase()}
    </Box>
  )
}
