import { useCallback, useEffect, useMemo } from 'react'

import { Autocomplete, Box, Button, Divider, FormControl, Grid, TextField, Typography } from '@mui/material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { useGetListPoHead } from 'src/hooks/poReport'

interface MasterData {
  masterItem: any
  masterWarehouse: any
  masterVendor: any
  prReqItemList: any
}
interface IProps {
  masterData: MasterData
  setFormData: (_val: any) => void
  setPoNumDesc: (_val: string) => void
  searchItem: (_val: string) => void
  searchVendor: (_val: string) => void
  warehouseItem: (_val: string) => void
  itemValue: (_val: string) => void
  setForm: (_val: any) => void
}

export function POAdvanceSearch(props: IProps) {
  const { setFormData, setPoNumDesc, masterData, searchItem, searchVendor, warehouseItem, itemValue, setForm } = props
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PO Report')?.payload

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dateNow = yyyy + '-' + mm + '-' + dd

  const listItem = masterData?.masterItem?.map((object: any) => `${object?.item_code} - ${object?.item_desc}`)
  const listWarehouse = masterData?.masterWarehouse?.map((object: any) => `${object?.whse_code} - ${object?.whse_name}`)
  const listVendor = masterData?.masterVendor?.data?.map(
    (object: any) => `${object?.vendor_code} - ${object?.vendor_name}`
  )
  const listPrReq = masterData?.prReqItemList?.map((object: any) => object?.req_num_desc)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<any>({
    defaultValues: {
      poDateFrom: null,
      poDateTo: null,
      dueDateFrom: null,
      dueDateTo: null,
      whseCode: '',
      itemCode: '',
      vendorCode: ''
    }
  })

  const watchAllFields = watch()

  const dafaultWhse = listWarehouse?.find((o: any) => o.includes(activeTabData?.formEditState?.whseCode))
  const dafaultItem = listItem?.find((o: any) => o.includes(activeTabData?.formEditState?.itemCode))
  const dafaultVendor = listVendor?.find((o: any) => o.includes(activeTabData?.formEditState?.vendorCode))

  useEffect(() => {
    setValue('poDateFrom', activeTabData?.formEditState?.poDateFrom)
    setValue('poDateTo', activeTabData?.formEditState?.poDateTo)
    setValue('dueDateFrom', activeTabData?.formEditState?.dueDateFrom)
    setValue('dueDateTo', activeTabData?.formEditState?.dueDateTo)
    setValue('whseCode', activeTabData?.formEditState?.whseCode)
    setValue('itemCode', activeTabData?.formEditState?.itemCode)
    setValue('vendorCode', activeTabData?.formEditState?.vendorCode)
    setValue('reqNum', activeTabData?.formEditState?.reqNum)
    setValue('poNum', activeTabData?.formEditState?.poNum)
    setValue('poLine', activeTabData?.formEditState?.poLine)
  }, [setValue])

  const onSubmit = useCallback(
    (data: any) => {
      setFormData(data)
    },
    [setFormData]
  )

  const dataEdit = useMemo(() => {
    return {
      poDateFrom: watchAllFields.poDateFrom,
      poDateTo: watchAllFields.poDateTo,
      dueDateFrom: watchAllFields.dueDateFrom,
      dueDateTo: watchAllFields.dueDateTo,
      whseCode: watchAllFields.whseCode,
      itemCode: watchAllFields.itemCode,
      vendorCode: watchAllFields.vendorCode,
      reqNum: watchAllFields.reqNum,
      poNum: watchAllFields.poNum,
      poLine: watchAllFields.poLine
    }
  }, [
    watchAllFields.poDateFrom,
    watchAllFields.poDateTo,
    watchAllFields.dueDateFrom,
    watchAllFields.dueDateTo,
    watchAllFields.whseCode,
    watchAllFields.itemCode,
    watchAllFields.vendorCode,
    watchAllFields.reqNum,
    watchAllFields.poNum,
    watchAllFields.poLine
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
          {/* <Typography variant='body2' gutterBottom>
            Status Filter
          </Typography> */}
          <form>
            {/* StartEnd */}
            <Grid container spacing={3} sx={{ mb: 2 }}>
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
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Release Date Order'
                    type='date'
                    size='small'
                    // defaultValue={dateNow}
                    defaultValue={activeTabData?.formEditState?.poDateFrom}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('poDateFrom', e.target.value)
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
                    type='date'
                    size='small'
                    // defaultValue={dateNow}
                    defaultValue={activeTabData?.formEditState?.poDateTo}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    onChange={e => {
                      setValue('poDateTo', e.target.value)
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
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <TextField
                    id='date'
                    label='Due Date'
                    type='date'
                    size='small'
                    // defaultValue={dateNow}
                    defaultValue={activeTabData?.formEditState?.dueDateFrom}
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
                    type='date'
                    size='small'
                    // defaultValue={dateNow}
                    defaultValue={activeTabData?.formEditState?.dueDateTo}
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
              <Grid item xs={6} md={10}>
                <Divider sx={{ my: 3 }} />
              </Grid>
            </Grid>

            {/* Warehouse & Item */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      limitTags={2}
                      id='combo-box-demo'
                      options={listWarehouse || []}
                      defaultValue={dafaultWhse}
                      onChange={(e: any, values: any) => {
                        setValue('whseCode', values?.split(' - ')[0])
                        warehouseItem(values?.split(' - ')[0])
                        // const value = e.target.textContent?.split(' - ')[0]
                        // const obj = masterData.masterItem.find((o: any) => o.item_code === value)
                      }}
                      // onChange={(e) => setValue('warehouseCode', values?.split(' - ')[0]) ,warehouseItem( values?.split(' - ')[0])}
                      // onChange={(e, values) => setValue('tierId', values)}
                      getOptionLabel={(options: any) => options}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Warehouse'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Warehouse'
                          color='primary'
                          // error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </FormControl>
              </Grid>
              <Grid item xs={6} md={5}>
                <>
                  <Autocomplete
                    disablePortal
                    id='item'
                    options={listItem}
                    defaultValue={dafaultItem}
                    onChange={(e: any, values: any) => {
                      const value = e.target.textContent?.split(' - ')[0]
                      setValue('itemCode', values?.split(' - ')[0])
                      itemValue(value)
                      searchItem(value)
                      // const obj = masterData.masterItem.find((o: any) => o.item_code === value)
                    }}
                    onInputChange={(e: any) => {
                      searchItem(e?.target?.value)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Item'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='Item'
                        // error={get(errors, 'item.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {/* {errors.item && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.item.message}</FormHelperText>
                  )} */}
                </>
              </Grid>
            </Grid>

            {/* Vendor & PR Req */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      limitTags={2}
                      id='vendor'
                      options={listVendor}
                      defaultValue={dafaultVendor}
                      onChange={(e: any, values: any) => {
                        setValue('vendorCode', values?.split(' - ')[0])
                        searchVendor(values?.split(' - ')[0])
                        // const poNum = poHeadList.find((o: any) => o?.po_num_desc === e.target.textContent)
                        // setPoNumDesc(e.target.textContent)
                        // setValue('purchaseOrder', poNum?.po_num ? poNum?.po_num : 0)
                      }}
                      onInputChange={(e: any) => {
                        searchVendor(e?.target?.value)
                      }}
                      // onChange={(e, values) => setValue('tierId', values)}
                      // getOptionLabel={(options: any) => options}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Vendor'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Vendor'
                          color='primary'
                          // error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </FormControl>
              </Grid>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Req Num'
                      fullWidth
                      multiline
                      id='pr-num'
                      placeholder='Enter Req Num'
                      {...register('reqNum')}
                      InputLabelProps={{ shrink: true }}
                      color='primary'
                      onKeyPress={event => {
                        if (!/[0-9p-rP-R-,]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                    />
                  </Grid>
                </FormControl>
              </Grid>
            </Grid>

            {/* PO Num & PO Line */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='PO Num'
                      fullWidth
                      multiline
                      id='po-num'
                      placeholder='Enter PO Num'
                      {...register('poNum')}
                      InputLabelProps={{ shrink: true }}
                      color='primary'
                      onKeyPress={event => {
                        if (!/[0-9o-pO-P-,]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                    />
                  </Grid>
                </FormControl>
              </Grid>
              <Grid item xs={6} md={5}>
                <FormControl fullWidth>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='PO Line'
                      fullWidth
                      multiline
                      id='po-num'
                      placeholder='Enter PO Line'
                      {...register('poLine')}
                      InputLabelProps={{ shrink: true }}
                      color='primary'
                      onKeyPress={event => {
                        if (!/[0-9-,]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                    />
                  </Grid>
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
    onSubmit,
    setPoNumDesc,
    searchItem,
    searchVendor,
    listItem,
    listWarehouse,
    listVendor,
    listPrReq,
    warehouseItem,
    itemValue
  ])

  return RenderMain
}

export default POAdvanceSearch
