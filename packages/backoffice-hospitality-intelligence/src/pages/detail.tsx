import { FC } from 'react'
import { useRouter } from 'next/router'
import { Box, Card, Breadcrumbs, Link, Typography, Grid, TextField, Divider, Button, Autocomplete } from '@mui/material'

type IProps = {
  visitorID: string
  status: string
}

const CUSTOMER_AGES = ['< 17', '18 - 25', '26 - 35', '36 - 40', '41 - 50', '> 50']
const CUSTOMER_GENDERS = ['MALE', 'FEMALE']
const CUSTOMER_MEMBERSHIP = ['BASIC', 'SILVER', 'GOLD', 'DIAMOND', 'BLACK']

const DetailHI: FC<IProps> = props => {
  const router = useRouter()
  const groups = Array.from({ length: 28 }, (_, index) => index + 1)

  const onCancel = () => router.replace('/en/hospitality-intelligence')
  const onSubmit = () => router.replace('/en/hospitality-intelligence')
  const onSubmitDraft = () => router.replace('/en/hospitality-intelligence')

  return (
    <>
      {/* MARK: Navigation */}
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          Customer
        </Link>
        <Link underline='hover' color='inherit' href='/en/hospitality-intelligence'>
          Hospitality Intelligence
        </Link>
        <Typography color='text.primary'>Guest Detail</Typography>
      </Breadcrumbs>

      <Box display='flex' marginY='24px' flexDirection='column' gap='8px'>
        {/* MARK: Main Customer Data */}
        <Card>
          <Box p='20px' display='flex' flexDirection='column' gap='20px'>
            <Typography variant='body1'>
              Person ID: <strong>Guest 1234</strong>
            </Typography>
            <Grid container spacing={8}>
              {/* MARK: Profile Section */}
              <Grid item xs={12} sm={4}>
                <Box borderRadius='20px' overflow='hidden'>
                  <div style={{ width: '100%', height: '363px', background: 'grey' }} />
                  <Grid container p={4} color='#FFF' sx={{ background: '#666CFF' }} rowSpacing={2}>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='body2' color='#FFF'>
                        Time Visit:
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={8}>
                      <Typography variant='body2' color='#FFF'>
                        <strong>16 June 2023, 20:00 - Djournal Coffee Gandaria City</strong>
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='body2' color='#FFF'>
                        Time Stay:
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={8}>
                      <Typography variant='body2' color='#FFF'>
                        <strong>2 hours</strong>
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Divider sx={{ backgroundColor: 'white', opacity: '0.3' }} />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='body2' color='#FFF'>
                        Last Visit:
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={8}>
                      <Typography variant='body2' color='#FFF'>
                        <strong>Kitchenette Gandaria City</strong>
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='body2' color='#FFF'>
                        Frequency:
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={8}>
                      <Typography variant='body2' color='#FFF'>
                        <strong>10 times</strong>
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>

              {/* MARK: Form Section */}
              <Grid item xs={12} sm={8}>
                <Grid container columnSpacing={4} rowSpacing={4}>
                  {/* MARK: Guest Name & cust phone number */}
                  <Grid item xs={12} sm={4}>
                    <TextField fullWidth value='Guest 1243' disabled variant='outlined' label='Guest Name' />
                  </Grid>
                  <Grid item xs={12} sm={8}>
                    <Autocomplete
                      freeSolo
                      id='free-solo-2-demo'
                      disableClearable
                      options={[]}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Search by phone number'
                          InputProps={{
                            ...params.InputProps,
                            type: 'search'
                          }}
                        />
                      )}
                    />
                  </Grid>

                  {/* MARK: Customer Membership */}
                  <Grid item xs={12}>
                    <Box borderRadius='12px' border='1px solid var(--other-input-line, rgba(76, 78, 100, 0.22))'>
                      <Box
                        paddingY='10px'
                        paddingX='20px'
                        borderBottom='1px solid var(--other-devider, rgba(76, 78, 100, 0.07))'
                      >
                        <Typography variant='body2'>Customer Membership</Typography>
                      </Box>
                      <Box p='20px' display='flex' gap='24px' flexWrap='wrap'>
                        {CUSTOMER_MEMBERSHIP.map(item => (
                          <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='primary'>
                            {item}
                          </Button>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  {/* MARK: Customer Gender */}
                  <Grid item xs={12}>
                    <Box borderRadius='12px' border='1px solid var(--other-input-line, rgba(76, 78, 100, 0.22))'>
                      <Box
                        paddingY='10px'
                        paddingX='20px'
                        borderBottom='1px solid var(--other-devider, rgba(76, 78, 100, 0.07))'
                      >
                        <Typography variant='body2'>Customer Gender</Typography>
                      </Box>
                      <Box p='20px' display='flex' gap='24px' flexWrap='wrap'>
                        {CUSTOMER_GENDERS.map(item => (
                          <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='primary'>
                            {item}
                          </Button>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  {/* MARK: Customer Ages */}
                  <Grid item xs={12}>
                    <Box borderRadius='12px' border='1px solid var(--other-input-line, rgba(76, 78, 100, 0.22))'>
                      <Box
                        paddingY='10px'
                        paddingX='20px'
                        borderBottom='1px solid var(--other-devider, rgba(76, 78, 100, 0.07))'
                      >
                        <Typography variant='body2'>Customer Ages</Typography>
                      </Box>
                      <Box p='20px' display='flex' gap='24px' flexWrap='wrap'>
                        {CUSTOMER_AGES.map(item => (
                          <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='primary'>
                            {item}
                          </Button>
                        ))}
                      </Box>
                    </Box>
                  </Grid>

                  {/* MARK: Table & Bill */}
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth variant='outlined' label='Table no.' />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth variant='outlined' label='Bill no.' />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Card>

        {/* MARK: Customer Preferences */}
        <Card sx={{ p: '20px' }}>
          <Box borderRadius='12px' border='1px solid var(--other-input-line, rgba(76, 78, 100, 0.22))'>
            <Box paddingY='10px' paddingX='20px' borderBottom='1px solid var(--other-devider, rgba(76, 78, 100, 0.07))'>
              <Typography variant='body2'>Customer Preference</Typography>
            </Box>
            <Box p='20px' display='flex' gap='24px' flexWrap='wrap'>
              {groups.map(item => (
                <Button sx={{ borderRadius: '21px' }} key={item} variant='outlined' color='primary'>
                  Item {item}
                </Button>
              ))}
            </Box>
          </Box>
        </Card>

        {/* MARK: GROUP BY */}
        <Card>
          <Box p='20px'>
            <Typography variant='body2'>Group By</Typography>
            <Box sx={{ display: 'flex', overflowX: 'auto', gap: '20px' }} marginTop='8px'>
              {groups.map(item => (
                <Box
                  key={item}
                  width='252px'
                  height='196px'
                  sx={{ background: 'grey' }}
                  flex='none'
                  borderRadius='20px'
                />
              ))}
            </Box>
          </Box>
        </Card>

        {/* MARK: ACTIONS BUTTON */}
        <Card>
          <Box p='20px' display='flex' justifyContent='space-between'>
            <Box gap='8px' display='flex'>
              <Button color='primary' variant='contained' onClick={onSubmit}>
                Submit
              </Button>
              <Button color='secondary' variant='outlined' onClick={onCancel}>
                Cancel
              </Button>
            </Box>
            <Button color='secondary' variant='outlined' onClick={onSubmitDraft}>
              Draft
            </Button>
          </Box>
        </Card>
      </Box>
    </>
  )
}

export default DetailHI
