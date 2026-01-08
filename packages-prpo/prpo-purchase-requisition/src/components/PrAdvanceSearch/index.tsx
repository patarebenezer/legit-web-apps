import { useCallback, useEffect, useMemo } from 'react'

import { Autocomplete, Box, Button, Divider, FormControl, Grid, TextField, Typography } from '@mui/material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useForm } from 'react-hook-form'

interface MasterData {
  masterWarehouse: any
}

interface FormAdvanceSearch {
  statusHead: Array<number>
  statusLinesUser: Array<number>
  statusLinesPurchasing: Array<number>
  releaseFrom: string
  releaseTo: string
  dueDateFrom: string
  dueDateTo: string
  whseCode: string
  reqNumDesc: string
}

interface IProps {
  setFormData: (_val: any) => void
  masterData: MasterData
  setForm: (_val: any) => void
}

export function PRAdvanceSearch(props: IProps) {
  const { setFormData, masterData, setForm } = props
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PR Report')?.payload

  // const today = new Date()
  // const dd = String(today.getDate()).padStart(2, '0')
  // const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  // const yyyy = today.getFullYear()
  // const dateNow = yyyy + '-' + mm + '-' + dd

  const {
    // register,
    handleSubmit,
    // reset,
    watch,
    setValue,
    // getValues,
    formState: {}
  } = useForm<FormAdvanceSearch>({
    defaultValues: {
      statusHead: [],
      statusLinesUser: [],
      statusLinesPurchasing: [],
      releaseFrom: '',
      releaseTo: '',
      dueDateFrom: '',
      dueDateTo: '',
      whseCode: '',
      reqNumDesc: ''
    }
  })

  const watchAllFields = watch()
  const listWarehouse = masterData?.masterWarehouse?.map((item: any) => item?.whse_code + '-' + item?.whse_name)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const statusHeadItem = ['Requested', 'Converted', 'History']

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const statusLinesUser = ['Draft', 'Requested', 'Approved']

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const statusLinesPurchasing = [
    'Draft',
    'Requested',
    'Approved by User',
    'Approved by Manager',
    'Approved',
    'Converted',
    'Disapproved',
    'Stopped',
    'History'
  ]

  useEffect(() => {
    setValue(
      'statusHead',
      activeTabData?.formEditState?.statusHead?.map((e: any) => e)
    )
    setValue(
      'statusLinesUser',
      activeTabData?.formEditState?.statusLinesUser?.map((e: any) => e)
    )
    setValue(
      'statusLinesPurchasing',
      activeTabData?.formEditState?.statusLinesPurchasing?.map((e: any) => e)
    )
    setValue('releaseFrom', activeTabData?.formEditState?.releaseFrom)
    setValue('releaseTo', activeTabData?.formEditState?.releaseTo)
    setValue('dueDateFrom', activeTabData?.formEditState?.dueDateFrom)
    setValue('dueDateTo', activeTabData?.formEditState?.dueDateTo)
    setValue('whseCode', activeTabData?.formEditState?.whseCode)
    setValue('reqNumDesc', activeTabData?.formEditState?.reqNumDesc)
  }, [
    activeTabData?.formEditState?.dueDateFrom,
    activeTabData?.formEditState?.dueDateTo,
    activeTabData?.formEditState?.releaseFrom,
    activeTabData?.formEditState?.releaseTo,
    activeTabData?.formEditState?.reqNumDesc,
    activeTabData?.formEditState?.statusHead,
    activeTabData?.formEditState?.statusLinesPurchasing,
    activeTabData?.formEditState?.statusLinesUser,
    activeTabData?.formEditState?.whseCode,
    setValue
  ])

  const onSubmit = useCallback(
    (data: any) => {
      data.whseCode = data.whseCode?.split('-')[0]
      setFormData(data)
    },
    [setFormData]
  )

  const dataEdit = useMemo(() => {
    return {
      statusHead: watchAllFields.statusHead,
      statusLinesUser: watchAllFields.statusLinesUser,
      statusLinesPurchasing: watchAllFields.statusLinesPurchasing,
      releaseFrom: watchAllFields.releaseFrom,
      releaseTo: watchAllFields.releaseTo,
      dueDateFrom: watchAllFields.dueDateFrom,
      dueDateTo: watchAllFields.dueDateTo,
      whseCode: watchAllFields.whseCode,
      reqNumDesc: watchAllFields.reqNumDesc
    }
  }, [
    watchAllFields.statusHead,
    watchAllFields.statusLinesUser,
    watchAllFields.statusLinesPurchasing,
    watchAllFields.releaseFrom,
    watchAllFields.releaseTo,
    watchAllFields.dueDateFrom,
    watchAllFields.dueDateTo,
    watchAllFields.whseCode,
    watchAllFields.reqNumDesc
  ])

  useEffect(() => {
    setForm(dataEdit)
  }, [dataEdit, setForm])

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Box sx={{ paddingX: 10 }}>
          <form>
            <Grid container spacing={5} sx={{ mb: 3 }}>
              <Grid item xs={12}>
                <Typography variant='body2' gutterBottom>
                  Status Filter
                </Typography>
              </Grid>
            </Grid>
            {/* Status Head */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <Autocomplete
                  sx={{ width: '100%' }}
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={statusHeadItem || []}
                  defaultValue={
                    activeTabData?.formEditState?.statusHead?.map((e: any) =>
                      e === 1 ? 'Requested' : e === 2 ? 'Converted' : 'History'
                    ) ?? []
                  }
                  onChange={(e, values) =>
                    setValue(
                      'statusHead',
                      values.map(e => (e === 'Requested' ? 1 : e === 'Converted' ? 2 : 3))
                    )
                  }
                  // onChange={(e, values) => setValue('tierId', values)}
                  getOptionLabel={(options: any) => options}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Status Head'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Status Head'
                      color='primary'
                      // error={get(error, 'customerGroup.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
            </Grid>
            {/* Status Line User */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <Autocomplete
                  sx={{ width: '100%' }}
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={statusLinesUser || []}
                  defaultValue={
                    activeTabData?.formEditState?.statusLinesUser?.map((e: any) =>
                      e === 1 ? 'Draft' : e === 2 ? 'Requested' : 'Approved'
                    ) ?? []
                  }
                  onChange={(e, values) =>
                    setValue(
                      'statusLinesUser',
                      values.map(e => (e === 'Draft' ? 1 : e === 'Requested' ? 2 : 3))
                    )
                  }
                  // onChange={(e, values) => setValue('tierId', values)}
                  getOptionLabel={(options: any) => options}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Status Lines User'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Status Lines User'
                      color='primary'
                      // error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
            </Grid>
            {/* Status Line Purchasing */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <Autocomplete
                  sx={{ width: '100%' }}
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={statusLinesPurchasing || []}
                  defaultValue={
                    activeTabData?.formEditState?.statusLinesPurchasing?.map((e: any) =>
                      e === 1
                        ? 'Draft'
                        : e === 2
                        ? 'Requested'
                        : e === 3
                        ? 'Approved by User'
                        : e === 4
                        ? 'Approved by Manager'
                        : e === 5
                        ? 'Approved'
                        : e === 6
                        ? 'Converted'
                        : e === 7
                        ? 'Disapproved'
                        : e === 8
                        ? 'Stopped'
                        : 'History'
                    ) ?? []
                  }
                  onChange={(e, values) =>
                    setValue(
                      'statusLinesPurchasing',
                      values.map(e =>
                        e === 'Draft'
                          ? 1
                          : e === 'Requested'
                          ? 2
                          : e === 'Approved by User'
                          ? 3
                          : e === 'Approved by Manager'
                          ? 4
                          : e === 'Approved'
                          ? 5
                          : e === 'Converted'
                          ? 6
                          : e === 'Disapproved'
                          ? 7
                          : e === 'Stopped'
                          ? 8
                          : 9
                      )
                    )
                  }
                  // onChange={(e, values) => setValue('tierId', values)}
                  getOptionLabel={(options: any) => options}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Status Lines Purchasing'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Status Lines Purchasing'
                      color='primary'
                      // error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
            </Grid>

            <Divider sx={{ mb: 5 }} />

            {/* StartEnd */}
            <Grid container spacing={5} sx={{ mb: 2 }}>
              <Grid item xs={6} md={5}>
                <Typography variant='body2' gutterBottom>
                  Starting
                </Typography>
              </Grid>
              <Grid item xs={6} md={5}>
                <Typography variant='body2' gutterBottom>
                  Ending
                </Typography>
              </Grid>
            </Grid>

            {/* Tgl Transaksi */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Release Date Order'
                    defaultValue={activeTabData?.formEditState?.releaseFrom}
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('releaseFrom', e.target.value)
                    }}
                    color='primary'
                  />
                </FormControl>
              </Grid>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Release Date Order'
                    defaultValue={activeTabData?.formEditState?.releaseTo}
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('releaseTo', e.target.value)
                    }}
                    color='primary'
                  />
                  {/* {errors.warehouse && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.warehouse.message}</FormHelperText>
                  )} */}
                </FormControl>
              </Grid>
            </Grid>

            {/* Tgl Jatuh Tempo */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Due Date'
                    defaultValue={activeTabData?.formEditState?.dueDateFrom}
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('dueDateFrom', e.target.value)
                    }}
                    color='primary'
                  />
                  {/* {errors.warehouse && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.warehouse.message}</FormHelperText>
                  )} */}
                </FormControl>
              </Grid>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Due Date'
                    defaultValue={activeTabData?.formEditState?.dueDateTo}
                    type='date'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('dueDateTo', e.target.value)
                    }}
                    color='primary'
                  />
                </FormControl>
              </Grid>
            </Grid>

            {/* Warehouse */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      limitTags={2}
                      id='combo-box-demo'
                      options={listWarehouse}
                      // defaultValue={productCodeItem}
                      defaultValue={activeTabData?.formEditState?.whseCode}
                      onChange={(e, values) => setValue('whseCode', values)}
                      // onChange={(e, values) => setValue('tierId', values)}
                      getOptionLabel={(options: any) => options}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Warehouse Code'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Warehouse Code'
                          color='primary'
                          // error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </FormControl>
              </Grid>
            </Grid>

            {/* Product Code */}
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='purchase_order'
                    label='Purchase Requisition Code'
                    defaultValue={activeTabData?.formEditState?.reqNumDesc}
                    type='text'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='primary'
                    onChange={e => setValue('reqNumDesc', e.target.value)}
                  />
                </FormControl>
              </Grid>
            </Grid>

            <Button
              color='primary'
              variant='contained'
              size='medium'
              sx={{ my: 5 }}
              onClick={handleSubmit(val => onSubmit(val))}
            >
              Preview
            </Button>
          </form>
        </Box>
      </>
    )
  }, [
    activeTabData?.formEditState?.dueDateFrom,
    activeTabData?.formEditState?.dueDateTo,
    activeTabData?.formEditState?.releaseFrom,
    activeTabData?.formEditState?.releaseTo,
    activeTabData?.formEditState?.reqNumDesc,
    activeTabData?.formEditState?.statusHead,
    activeTabData?.formEditState?.statusLinesPurchasing,
    activeTabData?.formEditState?.statusLinesUser,
    activeTabData?.formEditState?.whseCode,
    handleSubmit,
    listWarehouse,
    onSubmit,
    setValue,
    statusHeadItem,
    statusLinesPurchasing,
    statusLinesUser
  ])

  return RenderMain
}

export default PRAdvanceSearch
