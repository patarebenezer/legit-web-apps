import { ReactNode, useMemo } from 'react'
import { Box, Card, CardContent, Grid, Skeleton, Typography } from '@mui/material'
interface IProps {
  data?: any
  icon: ReactNode
  fontSizeHeader?: string
  active?: boolean
  isfetch?: boolean
}

export function ModalNotes(props: IProps) {
  const { data, icon, fontSizeHeader, active, isfetch } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ height: '100%', border: active ? '2px #605BFF solid' : '', cursor: 'pointer' }}>
          <CardContent sx={{ padding: '15px', paddingBottom: '13px !important' }}>
            <Grid container>
              <Grid item md={3} sx={{ pr: 3 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#eff3fe',
                    // height: '100%',
                    padding: 10,
                    borderRadius: 38
                  }}
                >
                  {icon}
                </div>
              </Grid>
              <Grid item md={9} sx={{ position: 'relative' }}>
                <div
                  style={{
                    position: isfetch ? 'unset' : 'absolute',
                    top: '50%',
                    transform: isfetch ? 'translateY(0%)' : 'translateY(-50%)'
                  }}
                >
                  <Typography variant='body2' sx={{ fontWeight: '600' }}>
                    {data?.name}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
                    {!isfetch ? (
                      <div style={{ fontWeight: 700, fontSize: fontSizeHeader ? fontSizeHeader : 15 }}>
                        {data?.title}
                      </div>
                    ) : (
                      <Skeleton variant='rounded' width='80%' height={15} sx={{ mb: 1 }} />
                    )}
                  </Box>
                  {!isfetch ? (
                    <Typography variant='body2'>{data?.desc}</Typography>
                  ) : (
                    <Skeleton variant='rounded' width='50%' height={12} />
                  )}
                </div>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </>
    )
  }, [data, icon, isfetch])

  return renderMain
}

export default ModalNotes
