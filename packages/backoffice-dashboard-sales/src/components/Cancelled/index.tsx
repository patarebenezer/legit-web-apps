import { NoFood, RemoveShoppingCart, Store } from '@mui/icons-material'
import { Box, Card, Typography } from '@mui/material'
import { useMemo } from 'react'

interface IProps {
  dataTotalClose: number
  dataTotalMinus: number
  dataTotalOos: number
}
export function Cancelled(props: IProps) {
  const { dataTotalClose, dataTotalMinus, dataTotalOos } = props
  const RenderMain = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        <Card sx={{ p: '20px', minWidth: 300, flex: 1 }}>
          <Box
            sx={{
              backgroundColor: '#f9e9e9',
              borderRadius: '8px',
              width: '40px',
              height: '40px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <NoFood sx={{ color: '#FF625F' }} />
          </Box>
          <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
            {dataTotalOos}
          </Typography>
          <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
            Stok menu & variant habis
          </Typography>
        </Card>

        <Card sx={{ p: '20px', minWidth: 300, flex: 1 }}>
          <Box
            sx={{
              backgroundColor: '#f9e9e9',
              borderRadius: '8px',
              width: '40px',
              height: '40px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Store sx={{ color: '#FF625F' }} />
          </Box>
          <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
            {dataTotalClose}
          </Typography>
          <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
            Outlet tutup
          </Typography>
        </Card>

        <Card sx={{ p: '20px', minWidth: 300, flex: 1 }}>
          <Box
            sx={{
              backgroundColor: '#f9e9e9',
              borderRadius: '8px',
              width: '40px',
              height: '40px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <RemoveShoppingCart sx={{ color: '#FF625F' }} />
          </Box>
          <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
            {dataTotalMinus}
          </Typography>
          <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
            Qty tidak mencukupi
          </Typography>
        </Card>
      </Box>
    )
  }, [dataTotalClose, dataTotalMinus, dataTotalOos])
  return RenderMain
}

export default Cancelled
