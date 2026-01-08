import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { NumericFormat } from 'react-number-format'
import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import { FormAddPrMoq, IListItem, MoqWhseList } from 'src/types'
import { useGetRequisitionSource } from 'src/hooks/prHead'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { Save } from '@mui/icons-material'
import { useGetVendorPrice } from 'src/hooks/prLines'

interface IProps {
  dataItem: any
  listItem: any
  setForm: (val: FormAddPrMoq) => void
  vendorCode: string
  toggle: () => void
  setIsFormOpen: (val: any) => void
  moqInChecking: boolean
}

export function FormEdit(props: IProps) {
  const { listItem, setForm, vendorCode, toggle, setIsFormOpen, dataItem, moqInChecking } = props

  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const router = useRouter()

  const { data } = useGetRequisitionSource()

  const [reqSourceDefault, setReqSourceDefault] = useState<any>('')
  const [whseValue, setWhseValue] = useState<any>('')
  const [itemValue, setItemValue] = useState<any>()

  const userWhseCodeList = userData.user_whse.whse_list
    .filter((e: any) => e.site_code === userData.user_whse.default_site_code)
    .map((e: any) => e)

  const listWhseDefault = userData.user_whse.whse_list.find(
    (e: any) => e.whse_code === dataItem.whse_code && e.site_code === userData.user_whse.default_site_code
  )

  const uomsList = listItem?.listItems?.find((e: any) => e.item_code === dataItem.item_code)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormAddPrMoq>({
    defaultValues: {
      req_num: Number(router.query.req_num),
      vendor_code: vendorCode,
      vendor_curr: 'IDR',
      status: 'createFromMoq'
    }
  })

  const watchFields = watch()

  useEffect(() => {
    setValue('req_line', dataItem.req_line)
    setValue('req_source', dataItem.req_source)
    setValue('qty', dataItem.qty)
    setValue('item_desc', dataItem.item_desc)
    setValue('item_code', dataItem.item_code)
    setValue('remarks', dataItem.remarks)
    setValue('uom', dataItem.uom)
    setValue('UoM', uomsList?.uoms)
    setValue('due_date', dataItem.due_date)
    setValue('whse_code', dataItem.whse_code)
    setReqSourceDefault(dataItem.req_source)
    setItemValue(dataItem.item_code)
    setWhseValue(listWhseDefault)
  }, [
    dataItem.due_date,
    dataItem.item_code,
    dataItem.item_desc,
    dataItem.qty,
    dataItem.remarks,
    dataItem.req_line,
    dataItem.req_source,
    dataItem.uom,
    dataItem.whse_code,
    listWhseDefault,
    setValue,
    uomsList?.uoms
  ])

  const getVendorPrice = useGetVendorPrice({
    item_code: watchFields.item_code,
    doc_date: router.query.date?.toString(),
    site_code: userData.user_whse.default_site_code,
    item_qty: watchFields.qty ?? 0,
    uom: watchFields.uom,
    vendor_code: vendorCode
  })
  const { data: vendorPriceList } = getVendorPrice

  useEffect(() => {
    setValue('vendor_price', vendorPriceList?.vendor_price)
    setValue('subtotal_price', vendorPriceList?.subtotal_price)
  }, [setValue, vendorPriceList?.subtotal_price, vendorPriceList?.vendor_price])

  const onSubmit = useCallback(
    (data: FormAddPrMoq) => {
      delete data.UoM
      setForm(data)
    },
    [setForm]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: {
              ease: 'linear',
              duration: 0.8,
              x: { duration: 1 }
            }
          }}
          exit={{
            opacity: 0,
            transition: {
              ease: 'linear'
            }
          }}
        >
          <Card sx={{ maxHeight: '600px', overflowY: 'scroll' }}>
            <CardHeader title='Form Edit PR Lines' />
            <CardContent>
              <Grid container rowSpacing={3} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={5}>
                  <Typography fontWeight={100}>PR Number</Typography>
                </Grid>
                <Grid item xs={7}>
                  <Typography fontWeight={400}>
                    <span>:</span> {router.query.req}
                  </Typography>
                </Grid>
                <Grid item xs={5}>
                  <Typography fontWeight={100}>Document Date</Typography>
                </Grid>
                <Grid item xs={7}>
                  <Typography fontWeight={400}>
                    <span>:</span> {moment(router.query.date).format('DD/MM/YYYY')}
                  </Typography>
                </Grid>
                <Grid item xs={5}>
                  <Typography fontWeight={100}>Req Line</Typography>
                </Grid>
                <Grid item xs={7}>
                  <Typography fontWeight={400}>
                    <span>:</span> {watchFields.req_line}
                  </Typography>
                </Grid>
                <Grid item xs={5}>
                  <Typography fontWeight={100}>Req Status</Typography>
                </Grid>
                <Grid item xs={7}>
                  <Typography fontWeight={400}>
                    <span>:</span> {router.query.status}
                  </Typography>
                </Grid>
              </Grid>
              <Divider sx={{ my: 5 }} />

              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container rowSpacing={3} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                  <Grid item xs={4}>
                    <>
                      <Autocomplete
                        disableClearable
                        limitTags={2}
                        id='moq_pr_lines_add_vendor_code'
                        fullWidth
                        options={(userWhseCodeList as MoqWhseList[]) || []}
                        onChange={(_, values) => {
                          setWhseValue(values)
                          setValue('whse_code', values?.whse_code)
                        }}
                        getOptionLabel={(options: MoqWhseList) => `${options.whse_code} - ${options.whse_name}`}
                        isOptionEqualToValue={(option, value) => option.whse_code === value.whse_code}
                        value={whseValue ? whseValue : listWhseDefault}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<MoqWhseList>) => {
                          return (
                            <li {...props} key={option.whse_code}>
                              {option.whse_code} - {option.whse_name}
                            </li>
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='WHSE Code'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='WHSE Code'
                            color='primary'
                          />
                        )}
                      />
                    </>
                  </Grid>
                  <Grid item xs={8}>
                    <>
                      <Autocomplete
                        disableClearable
                        disablePortal
                        id='moq_pr_lines_add_item_code'
                        options={
                          listItem
                            ? listItem?.listItems?.map((e: IListItem) => `${e?.item_code} - ${e?.item_desc}`)
                            : []
                        }
                        value={itemValue ?? ' - '}
                        onChange={(e: any, values: any) => {
                          const itemSelected = listItem?.listItems?.find(
                            (e: IListItem) => e?.item_code === values?.split(' - ')[0]
                          )

                          setItemValue(values)
                          setValue('item_code', itemSelected?.item_code!)
                          setValue('item_desc', itemSelected?.item_desc!)
                          setValue('UoM', itemSelected?.uoms)
                          setValue('uom', itemSelected?.uoms[0])
                        }}
                        disabled={listItem === null}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Item Code'
                            className='form-control'
                            placeholder='Item Code'
                            size='small'
                            color='primary'
                          />
                        )}
                      />
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <TextField
                        id='moq_pr_lines_add_due_date'
                        label='Due Date'
                        type='date'
                        size='small'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        disabled
                        placeholder='Due Date'
                        color='primary'
                        {...register('due_date', {
                          required: 'This is required.'
                        })}
                      />
                    </>
                  </Grid>
                  <Grid item xs={8}>
                    <>
                      <TextField
                        id='moq_pr_lines_add_item_desc'
                        label='Item Desc'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        {...register('item_desc')}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='primary'
                      />
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <NumericFormat
                        id='moq_pr_lines_add_qty'
                        size='small'
                        className='form-control'
                        fullWidth
                        customInput={TextField}
                        label='QTY'
                        placeholder='QTY'
                        value={watchFields.qty}
                        onValueChange={(val: any) => {
                          setValue('qty', val.floatValue, {})
                        }}
                        isAllowed={values => {
                          if (values?.value?.includes(',')) {
                            return false
                          }
                          return true
                        }}
                        InputLabelProps={{
                          shrink: true
                        }}
                        {...register('qty', {
                          required: 'This is required.',
                          min: {
                            value: 0,
                            message: 'Minimal Qty 0'
                          }
                        })}
                      />
                      {errors.qty ? (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.qty.message}</FormHelperText>
                      ) : null}
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <FormControl fullWidth>
                        <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                        <Select
                          id='moq_pr_lines_add_uom'
                          value={watchFields.uom ? watchFields.uom : ' '}
                          size='small'
                          label='UoM'
                          disabled={watchFields.uom === undefined}
                          onChange={e => {
                            setValue('uom', e.target.value)
                          }}
                        >
                          {watchFields?.UoM?.map((item: any, idx: any) => (
                            <MenuItem key={idx} value={item}>
                              {item}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <FormControl fullWidth>
                        <InputLabel id='demo-simple-select-label'>Req Source</InputLabel>
                        <Select
                          id='moq_pr_lines_add_req_source'
                          value={reqSourceDefault ? reqSourceDefault : router.query.req_source?.toString()}
                          size='small'
                          label='Req Source'
                          {...register('req_source')}
                          onChange={e => {
                            setReqSourceDefault(e.target.value)
                          }}
                        >
                          {data?.data?.result?.map((item: any, idx: any) => (
                            <MenuItem key={idx} value={item?.code}>{`${item?.code} - ${item?.name}`}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      id='moq_pr_lines_add_remarks'
                      className='form-control'
                      label='Notes'
                      placeholder='Write the notes'
                      color='primary'
                      fullWidth
                      multiline
                      rows={2}
                      {...register('remarks')}
                    />
                  </Grid>
                  <Grid item xs={12} mt={10}>
                    <Box display={'flex'} justifyContent={'end'} gap={5}>
                      {moqInChecking ? (
                        <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                          Moq Check
                        </LoadingButton>
                      ) : (
                        <>
                          <Button
                            id='moq_pr_lines_add_cancel'
                            color='error'
                            variant='contained'
                            size='medium'
                            onClick={() => {
                              toggle()
                              setIsFormOpen(false)
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            id='moq_pr_lines_add_save'
                            color='primary'
                            variant='contained'
                            size='medium'
                            type='submit'
                          >
                            Update
                          </Button>
                        </>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </>
    )
  }, [
    router.query.req,
    router.query.date,
    router.query.status,
    router.query.req_source,
    watchFields.req_line,
    watchFields.qty,
    watchFields.uom,
    watchFields?.UoM,
    handleSubmit,
    onSubmit,
    userWhseCodeList,
    whseValue,
    listWhseDefault,
    listItem,
    itemValue,
    register,
    errors.qty,
    reqSourceDefault,
    data?.data?.result,
    moqInChecking,
    setValue,
    toggle,
    setIsFormOpen
  ])

  return renderMain
}

export default FormEdit
