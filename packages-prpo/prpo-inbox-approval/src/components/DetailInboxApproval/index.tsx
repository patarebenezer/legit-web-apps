import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Card, Grid, Typography, Tab, Divider, TextField, Button } from '@mui/material'

import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { IListApproval } from 'src/types'

interface IProps {
  data: any
  setFormData: (_val: IListApproval) => void
}

export function DetailApproval(props: IProps) {
  const { data, setFormData } = props
  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IListApproval>({
    defaultValues: {}
  })

  useEffect(() => {
    if (data) {
      setValue('approval_status', '')
    }
  }, [data, setValue])

  const onSubmit = useCallback(
    (data: IListApproval) => {
      setFormData(data)
    },
    [setFormData]
  )

  const [valueTab, setValueTab] = useState<string>('message')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }
  const renderMain = useMemo(() => {
    return (
      <Card id='box' className='boxRight'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ marginBottom: 10 }}>
            <Typography sx={{ marginBottom: 4 }} variant='h6'>
              Detail Approval
            </Typography>
            <TabContext value={valueTab}>
              <TabList
                variant='scrollable'
                scrollButtons={false}
                onChange={handleTabsChange}
                sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
              >
                <Tab value='message' label='Message' />
                <Tab value='responsePr' label='Response PR' />
              </TabList>
              <TabPanel value='message' sx={{ p: 0 }}>
                <Grid container spacing={3} sx={{ mt: 3 }}>
                  <Grid item xs={7}>
                    <TextField
                      id='category'
                      label='Category'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='Category'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                  <Grid item xs={5}>
                    <TextField
                      id='sent'
                      label='Sent'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='Sent'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                  <Grid item xs={5}>
                    <TextField
                      id='from'
                      label='From'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='From'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                  <Grid item xs={7}>
                    <TextField
                      id='to'
                      label='To'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='To'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} sx={{ mt: 3 }}>
                  <Grid item xs={12}>
                    <TextField
                      id='subject'
                      label='Suject'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='Suject'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      id='message'
                      label='Message'
                      type='text'
                      size='small'
                      disabled
                      fullWidth
                      placeholder='Message'
                      color='primary'

                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                </Grid>
                <Divider sx={{ my: 5 }} />
              </TabPanel>
              <TabPanel value='responsePr'>
                <Grid container spacing={3} sx={{ mt: 3 }}>
                  <Grid item xs={7}>
                    <TextField
                      id='question'
                      label='Question'
                      type='text'
                      size='small'
                      fullWidth
                      disabled
                      placeholder='Question'
                      color='primary'
                      defaultValue={'Do you approve this PR Line?'}
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} sx={{ mt: 3 }}>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Button
                        color='primary'
                        variant='contained'
                        size='medium'
                        // onClick={() => {
                        //   showDetail(row.original)
                        // }}
                      >
                        <div style={{ color: 'white' }}>Yes</div>
                      </Button>
                      <Button
                        color='error'
                        variant='contained'
                        size='medium'
                        // onClick={() => {
                        //   showDetail(row.original)
                        // }}
                      >
                        <div style={{ color: 'white' }}>No</div>
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
                <Grid container spacing={3} sx={{ mt: 5 }}>
                  <Grid item xs={6}>
                    <TextField
                      id='responseDate'
                      label='Response Date'
                      type='text'
                      size='small'
                      fullWidth
                      disabled
                      placeholder='Response Date'
                      color='primary'

                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                </Grid>
                <Grid container spacing={3} sx={{ mt: 1 }}>
                  <Grid item xs={4}>
                    <TextField
                      id='expiresAfter'
                      label='Expires After'
                      type='text'
                      size='small'
                      fullWidth
                      disabled
                      placeholder='Expires After'
                      color='primary'
                      // {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                      // error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
            </TabContext>
          </Box>
        </form>
      </Card>
    )
  }, [handleTabsChange])

  return renderMain
}

export default DetailApproval
