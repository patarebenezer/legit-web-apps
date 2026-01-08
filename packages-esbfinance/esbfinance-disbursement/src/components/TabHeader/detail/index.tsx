import { useMemo } from 'react'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import { Divider, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { useMasterBranch, useMasterDisbursementType, useMasterStatus, useMasterPaymentMethod } from 'src/hooks'
import moment from 'moment'

export function TabHeader() {
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)

  const { data: masterBranch } = useMasterBranch()
  const { data: masterType } = useMasterDisbursementType()
  const { data: masterStatus } = useMasterStatus()
  const { data: masterPatmentMethod } = useMasterPaymentMethod()

  const dataHeader = {
    masterBranch: masterBranch?.data,
    masterType: masterType?.data,
    masterStatus: masterStatus?.data,
    masterPatmentMethod: masterPatmentMethod?.data
  }

  const renderMain = useMemo(() => {
    return (
      <>
        {dataHeaderStore && dataHeader.masterPatmentMethod && (
          <Grid container spacing={5} sx={{ mt: 5 }}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                <Select label='Branch' defaultValue={dataHeaderStore.ms_branch_} disabled={true}>
                  {dataHeader?.masterBranch?.result?.map((val: any, index: number) => (
                    <MenuItem key={index} value={val.branch_id}>
                      {val.branch_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Disbursement Type</InputLabel>
                <Select label='Disbursement Type' defaultValue={dataHeaderStore.ms_disbursement_type_} disabled={true}>
                  {dataHeader?.masterType?.result?.map((val: any, index: number) => (
                    <MenuItem key={index} value={val.type_id}>
                      {val.type_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Payment Method</InputLabel>
                <Select label='Payment Method' defaultValue={dataHeaderStore.payment_method} disabled={true}>
                  {dataHeader?.masterPatmentMethod?.result?.map((val: any, index: number) => (
                    <MenuItem key={index} value={val.payment_method_id}>
                      {val.payment_method_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label='Total Amount'
                type='tel'
                disabled={true}
                defaultValue={dataHeaderStore?.total_amount}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label='Additional Information'
                disabled={true}
                defaultValue={dataHeaderStore?.additional_information}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type='date'
                label='Document Date'
                InputLabelProps={{
                  shrink: true
                }}
                disabled={true}
                defaultValue={moment(dataHeaderStore?.doc_date).format('YYYY-MM-DD')}
              />
            </Grid>
          </Grid>
        )}
        <Divider sx={{ my: 5 }} />
      </>
    )
  }, [
    dataHeader?.masterBranch?.result,
    dataHeader.masterPatmentMethod,
    dataHeader?.masterType?.result,
    dataHeaderStore
  ])

  return renderMain
}

export default TabHeader
