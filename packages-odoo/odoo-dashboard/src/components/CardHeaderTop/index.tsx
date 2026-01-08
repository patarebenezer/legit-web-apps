import { useMemo } from 'react'
import { Button, Card, CardContent, Grid, Typography } from '@mui/material'
interface IProps {
  data?: any
  colorValue?: string
  isTransactionAll?: boolean
  onClickAll?: () => void
}

export function CardHeaderTop(props: IProps) {
  const { data, colorValue, isTransactionAll, onClickAll } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ padding: '15px' }}>
            <Grid container spacing={1} justifyContent={'center'} alignItems={'center'}>
              <Grid item xs={isTransactionAll ? 9 : 12}>
                <Typography variant='body2'>{data?.name}</Typography>
              </Grid>
              {isTransactionAll ? (
                <Grid item xs={3}>
                  <Button
                    onClick={onClickAll}
                    variant='outlined'
                    sx={{
                      minWidth: '0 !important',
                      padding: '10px 5px',
                      maxHeight: '10px',
                      textTransform: 'uppercase',
                      color: '#2D8BBA'
                    }}
                  >
                    ALL
                  </Button>
                </Grid>
              ) : null}
              <Grid item xs={12}>
                <Typography variant='body2' sx={{ fontWeight: 'bold', color: `${colorValue}` }}>
                  {data?.value}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </>
    )
  }, [colorValue, data?.name, data?.value, isTransactionAll, onClickAll])

  return renderMain
}

export default CardHeaderTop
