import React, { useMemo } from 'react'
import { FormControl, Grid, InputLabel, Select, TextField, Divider, MenuItem } from '@mui/material'
import { useMasterCostCenter, useMasterCoa, useMasterBranch, useMasterJenisPengeluaran } from 'src/hooks'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'

export function TabDetail() {
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)
  const { data: masterCostCenter } = useMasterCostCenter()
  const { data: masterCoa } = useMasterCoa()
  const { data: masterBranch } = useMasterBranch()
  const { data: masterJenisPengeluaran } = useMasterJenisPengeluaran()

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data,
    masterCostCenter: masterCostCenter?.data,
    masterJenisPengeluaran: masterJenisPengeluaran?.data
  }

  const renderMain = useMemo(() => {
    return (
      <>
        {dataDetailStore?.listDetail?.map(
          (item: any, index: number) =>
            item &&
            dataDetail && (
              <Grid container spacing={5} key={index} sx={{ my: 5 }} justifyContent='center' alignItems='center'>
                <Grid item xs={12} sm={2.5}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                    <Select
                      label='Branch'
                      value={dataDetail?.masterBranch?.result.length ? item.ms_branch_branch_id : ''}
                      disabled={true}
                    >
                      {dataDetail?.masterBranch?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.branch_id}>
                          {val.branch_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={2.5}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Jenis Pengeluaran</InputLabel>
                    <Select
                      label='Jenis Pengeluaran'
                      value={dataDetail?.masterJenisPengeluaran?.result.length ? item.jenis_pengeluaran_id : ''}
                      disabled={true}
                    >
                      {dataDetail?.masterJenisPengeluaran?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.id}>
                          {val.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={2.5}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                    <Select
                      label='Coa'
                      value={dataDetail?.masterCoa?.result.length ? item.coa_id_ : ''}
                      name={`listDetail[${index}].coa_id_`}
                      disabled={true}
                    >
                      {dataDetail?.masterCoa?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.coa_id}>
                          {val.coa_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={1.5}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Cost Center</InputLabel>
                    <Select
                      label='Cost Center'
                      value={dataDetail?.masterCostCenter?.result.length ? item.cost_center_id_ : ''}
                      name={`listDetail[${index}].cost_center_id_`}
                      disabled={true}
                    >
                      {dataDetail?.masterCostCenter?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.costcenter_id}>
                          {val.costcenter_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={1.5}>
                  <TextField fullWidth label='Description' value={item.description} disabled={true} />
                </Grid>
                <Grid item xs={12} sm={1.5}>
                  <TextField
                    fullWidth
                    label='Amount'
                    type='tel'
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    defaultValue={item.amount}
                    disabled={true}
                  />
                </Grid>
              </Grid>
            )
        )}
        <Divider sx={{ my: 5 }} />
      </>
    )
  }, [dataDetail, dataDetailStore?.listDetail])
  return renderMain
}

export default TabDetail
