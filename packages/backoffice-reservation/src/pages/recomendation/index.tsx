import React, { FC, useCallback, useMemo } from 'react'
import { Box, Breadcrumbs, Card, Grid, LinearProgress, Typography } from '@mui/material'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { CheckCircle, InsertDriveFile, NavigateNext, NoAccounts, Person } from '@mui/icons-material'
import { useGetDetailCustomer, useGetRecomendation } from 'src/hooks'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Lifestyle CRM
    </Typography>
  </Link>,
  <Link passHref href='/reservation'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Reservation
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='500'>
    Recomendation
  </Typography>
]

const MainPage: FC<{ reservationId: string; customerId: string }> = props => {
  const { reservationId, customerId } = props
  const { data: dataRecomendation, refetch: refetchRecomendation } = useGetRecomendation({
    reservationId,
    customerId
  })
  const { data: detailCustomer, refetch } = useGetDetailCustomer({ customerId })

  const router = useRouter()

  const RenderTier = useCallback((params: any) => {
    const tier = params

    const cellStyles = {
      borderRadius: '16px',
      color: tier !== null ? '#fff' : 'rgba(76, 78, 100, 0.68)',
      maxWidth: tier === 'Black (Shareholder)' ? '17ch' : tier === 'Diamond' ? '9ch' : '7ch',
      padding: '0.25rem 0.75rem',
      fontWeight: '600',
      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: tier === 'Black (Shareholder)' ? '10px' : '16px',
      display: 'flex',
      backgroundImage:
        tier === 'Silver'
          ? 'linear-gradient(95.71deg, #7D7E81 21.14%, #FFFFFF 200.07%)'
          : tier === 'Diamond'
          ? 'linear-gradient(107deg, rgba(105,87,189,1) 33%, rgba(86,69,156,1) 52%, rgba(67,48,150,1) 100%)'
          : tier === 'Basic'
          ? 'linear-gradient(69.36deg, #239299 23.09%, #47CDA3 91.1%)'
          : tier === 'Gold'
          ? 'linear-gradient(72.44deg, #FF3452 -1.77%, #FFD600 100%)'
          : tier === 'Black (Shareholder)' || tier === 'Black'
          ? 'linear-gradient(82.4deg, #1C1D29 0%, #42455F 110.32%, #18181D 110.32%)'
          : 'none'
    }

    return <Box sx={cellStyles}>{tier === '-' || tier === null ? <span>-</span> : tier}</Box>
  }, [])

  const RenderMain = useMemo(() => {
    if (!detailCustomer?.data?.data || !dataRecomendation?.data?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <Box
                p='20px'
                display='flex'
                flexDirection='column'
                gap='20px'
                justifyContent='center'
                alignItems='center'
              >
                {!detailCustomer?.data?.data?.imageUrl ? (
                  <div
                    style={{
                      width: '120px',
                      height: '120px',
                      borderRadius: '10px',
                      background: 'rgba(102, 108, 255, 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Person sx={{ width: '110px', height: '110px', color: 'rgba(120, 126, 255, 1)' }} />
                  </div>
                ) : (
                  <img width='120px' height='120px' src={detailCustomer?.data?.data?.imageUrl} alt={'Profile'} />
                )}
                <Typography variant='h6'>{detailCustomer?.data?.data?.customerName ?? '-'}</Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Card
                      sx={{
                        marginTop: 7,
                        background: 'rgba(154, 156, 178, 0.1)',
                        borderColor: 'rgba(76, 78, 100, 0.12)',
                        borderWidth: '1px',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      <Box
                        p='20px'
                        display='flex'
                        flexDirection='column'
                        gap='20px'
                        justifyContent='center'
                        alignItems='center'
                        sx={{ mb: !detailCustomer?.data?.data?.tierName ? 2 : 0 }}
                      >
                        <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Level</Typography>
                        {!detailCustomer?.data?.data?.tierName ? '-' : RenderTier(detailCustomer?.data?.data?.tierName)}
                      </Box>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12} md={8}>
            <Card>
              <Box p='20px' display='flex' flexDirection='column' gap='20px'>
                <Typography variant='h6'>Recomendation</Typography>
                {!detailCustomer?.data?.data?.userId ? (
                  <Box display='flex' flexDirection='column' alignItems='center' justifyContent='center'>
                    <NoAccounts
                      sx={{
                        width: '100px',
                        height: '100px',
                        color: 'rgba(76, 78, 100, 0.54)'
                      }}
                    />
                    <Typography
                      sx={{
                        mt: 8,
                        mb: 12,
                        color: 'rgba(76, 78, 100, 0.68)'
                      }}
                    >
                      CUSTOMER IS NOT A FOOMA MEMBER
                    </Typography>
                  </Box>
                ) : dataRecomendation?.data?.data?.length === 0 ? (
                  <Box display='flex' flexDirection='column' alignItems='center' justifyContent='center'>
                    <InsertDriveFile
                      sx={{
                        width: '100px',
                        height: '100px',
                        color: 'rgba(76, 78, 100, 0.54)'
                      }}
                    />
                    <Typography
                      sx={{
                        mt: 8,
                        mb: 12,
                        color: 'rgba(76, 78, 100, 0.68)'
                      }}
                    >
                      NO RECOMENDATION FOUND
                    </Typography>
                  </Box>
                ) : (
                  <Box display='flex' gap='5px' flexWrap='wrap'>
                    {dataRecomendation?.data?.data?.map((item: any) => (
                      <Card
                        key={item?.productId}
                        sx={{
                          background: item?.productSold ? 'rgba(114, 225, 40, 0.08)' : 'rgba(154, 156, 178, 0.1)',
                          borderColor: item?.productSold ? 'rgba(114, 225, 40, 0.08)' : 'rgba(76, 78, 100, 0.12)',
                          borderWidth: '1px',
                          justifyContent: 'center', // Align content horizontally
                          alignItems: 'center', // Align content vertically
                          width: '215px',
                          height: '100px',
                          mx: 2,
                          color: item?.productSold ? 'rgba(93, 185, 33, 1)' : 'rgba(76, 78, 100, 0.87)',
                          my: 2,
                          display: 'flex', // Add this to make the card a flex container
                          '@media (max-width: 1024px) and (max-height: 768px)': {
                            width: '180px'
                          },
                          '@media (max-width: 968px)': {
                            width: '150px'
                          },
                          '@media (max-width: 768)': {
                            width: '150px'
                          }
                        }}
                      >
                        <Box p='5px' display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
                          {item?.productSold ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <CheckCircle
                                sx={{
                                  ml: 3,
                                  color: '#5DB921'
                                }}
                              />
                              <Typography
                                sx={{
                                  fontWeight: 500,
                                  color: '#5DB921',
                                  textAlign: 'center',
                                  margin: 'auto'
                                }}
                              >
                                {item?.productName}
                              </Typography>
                            </Box>
                          ) : (
                            <Typography
                              sx={{
                                fontWeight: 500,
                                color: 'rgba(76, 78, 100, 0.87)',
                                textAlign: 'center', // Center-align the text horizontally
                                margin: 'auto' // Center-align the text vertically
                              }}
                            >
                              {item?.productName}
                            </Typography>
                          )}
                        </Box>
                      </Card>
                    ))}
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
        </Grid>
      </>
    )
  }, [RenderTier, dataRecomendation?.data?.data, detailCustomer?.data?.data])

  return RenderMain
}

export default MainPage
