import React, { useMemo, useCallback } from 'react'
import {
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Typography,
  Stack,
  TextField,
  Divider
} from '@mui/material'
import { useMasterCoa, useMasterBranch } from 'src/hooks'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'

export function TabAttachment() {
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)
  const { data: masterBranch } = useMasterBranch()
  const { data: masterCoa } = useMasterCoa()

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data
  }

  const downloadFile = (fileName: string) => {
    NProgress.start()
    const params = {
      fileName: fileName
    }
    utils.HttpClient.get(`/api/FileBucket/download`, { params, responseType: 'blob' })
      .then((response: any) => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        NProgress.done()
      })
      .catch((err: any) => {
        NProgress.done()
        console.log('error>>generateExcel', err)
      })
  }

  const ButtonDownload = useCallback(function (props: any) {
    const { fileName } = props
    return (
      <Button size='medium' type='button' variant='outlined' color='primary' onClick={() => downloadFile(fileName)}>
        Download
      </Button>
    )
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        {dataDetailStore.listDetail.map(
          (item: any, index2: number) =>
            item.coa_id_ && (
              <Grid container sx={{ mt: -5 }} spacing={5} key={index2} alignItems='flex-end'>
                <Grid item xs={12} sx={{ mb: -5 }}>
                  <Typography variant='h6' gutterBottom>
                    {`Detail ${index2 + 1}`}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                    <Select label='Branch' defaultValue={item.ms_branch_branch_id} disabled={true}>
                      {dataDetail?.masterBranch?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.branch_id}>
                          {val.branch_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                    <Select label='Coa' defaultValue={item.coa_id_} disabled={true}>
                      {dataDetail?.masterCoa?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.coa_id}>
                          {val.coa_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                {item.file.map((item: any, index: number) =>
                  index === 0 ? (
                    <Grid item key={index} xs={12} md={6} alignItems='flex-end'>
                      <Stack direction='row' spacing={5} justifyContent='end'>
                        <TextField
                          fullWidth
                          label='Filename'
                          defaultValue={item.file_name}
                          disabled={true}
                          size='small'
                          variant='outlined'
                        />
                        <ButtonDownload fileName={item.file_name} />
                      </Stack>
                    </Grid>
                  ) : (
                    <Grid container spacing={5} sx={{ mt: 0.5 }} key={index} alignItems='flex-end'>
                      <Grid item md={6.1} sx={{ display: { xs: 'none', md: 'block' } }}></Grid>
                      <Grid item xs={12} md={5.9} justifyContent='flex-end' alignItems='flex-end'>
                        <Stack direction='row' spacing={5} justifyContent='end'>
                          <TextField
                            fullWidth
                            label='Filename'
                            defaultValue={item.file_name}
                            disabled={true}
                            size='small'
                            variant='outlined'
                          />
                          <ButtonDownload fileName={item.file_name} />
                        </Stack>
                      </Grid>
                    </Grid>
                  )
                )}
              </Grid>
            )
        )}
        <Divider sx={{ my: 5 }} />
      </>
    )
  }, [dataDetailStore.listDetail, dataDetail?.masterBranch?.result, dataDetail?.masterCoa?.result, ButtonDownload])

  return renderMain
}

export default TabAttachment
