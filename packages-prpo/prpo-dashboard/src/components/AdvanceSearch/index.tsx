import { useCallback, useEffect, useMemo, useState } from 'react'
import { Autocomplete, Box, Button, Divider, FormControl, Grid, TextField } from '@mui/material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { HttpClient } from '@prpo/utils'
interface MasterData {
  masterWarehouse: any
}
interface IProps {
  setFormData: (_val: any) => void
  masterData?: MasterData
  setForm: (_val: any) => void
}

export function PRAdvanceSearch(props: IProps) {
  const { setFormData, setForm } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Total Spend')?.payload
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()
  const [showField, setShowField] = useState<boolean>(false)
  const [startDate, setStartDate] = useState<string>(resultStartDate.toJSON().slice(0, 10))
  const [endDate, setEndDate] = useState<string>(resultEndDate.toJSON().slice(0, 10))

  const [listItem, setListItem] = useState<any>([])
  const [listVendor, setListVendor] = useState<any>([])
  const [listWhse, setListWhse] = useState<any>([])
  const [listDivision, setListDivision] = useState<any>([])

  const {
    handleSubmit,
    watch,
    setValue,
    formState: {}
  } = useForm<any>({
    defaultValues: {
      kriteria: [],
      Item: [],
      Vendor: [],
      Werehouse: [],
      Division: []
    }
  })

  const watchAllFields = watch()
  const listKriteria = ['Vendor', 'Item', 'Werehouse', 'Division']

  // eslint-disable-next-line react-hooks/exhaustive-deps

  const getDropdown = useCallback(
    (type: string, e?: string, value?: any) => {
      let url = ''
      const mapValue = value?.map((object: any) => `${object.code}`)
      let params = {
        site_code: userData.user_whse.default_site_code,
        whse:
          e === 'Werehouse'
            ? mapValue.toString()
            : watchAllFields.Werehouse.map((object: any) => `${object.code}`).toString(),
        vendor:
          e === 'Vendor'
            ? mapValue.toString()
            : watchAllFields.Vendor.map((object: any) => `${object.code}`).toString(),
        item:
          e === 'Item' ? mapValue.toString() : watchAllFields.Item.map((object: any) => `${object.code}`).toString(),
        division:
          e === 'Division'
            ? mapValue.toString()
            : watchAllFields.Division.map((object: any) => `${object.code}`).toString(),
        paged: false
      }

      type === 'Item'
        ? (url = '/api/dashboard/GetDropdownItem')
        : type === 'Vendor'
        ? (url = '/api/dashboard/GetDropdownVendor')
        : type === 'Werehouse'
        ? (url = '/api/dashboard/GetDropdownWhse')
        : (url = '/api/dashboard/GetDropdownDivision')

      const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
      loadingState.style.display = 'flex'

      HttpClient.get(url, { params })
        .then((response: any) => {
          loadingState.style.display = 'none'

          type === 'Item'
            ? setListItem(response?.data?.result)
            : type === 'Vendor'
            ? setListVendor(response?.data?.result)
            : type === 'Werehouse'
            ? setListWhse(response?.data?.result)
            : setListDivision(response?.data?.result)
        })
        .catch((err: any) => {
          loadingState.style.display = 'none'
          console.log('error>>getListDropdown', err)
        })
    },
    [
      setListItem,
      setListVendor,
      setListWhse,
      setListDivision,
      watchAllFields.Item,
      watchAllFields.Vendor,
      watchAllFields.Werehouse,
      watchAllFields.Division
    ]
  )

  const disableResult = useCallback(
    (e: string) => {
      let result = true
      if (e === 'Item') {
        if (listItem.length > 0) {
          result = false
        }
      } else if (e === 'Vendor') {
        if (listVendor.length > 0) {
          result = false
        }
      } else if (e === 'Division') {
        if (listDivision.length > 0) {
          result = false
        }
      } else {
        if (listWhse.length > 0) {
          result = false
        }
      }
      return result
    },
    [listItem, listVendor, listWhse, listDivision]
  )

  useEffect(() => {
    setValue('kriteria', activeTabData?.formEditState?.kriteria ? activeTabData?.formEditState?.kriteria : [])
    setValue('Vendor', activeTabData?.formEditState?.Vendor ? activeTabData?.formEditState?.Vendor : [])
    setValue('Item', activeTabData?.formEditState?.Item ? activeTabData?.formEditState?.Item : [])
    setValue('Werehouse', activeTabData?.formEditState?.Werehouse ? activeTabData?.formEditState?.Werehouse : [])
    setValue('Division', activeTabData?.formEditState?.Division ? activeTabData?.formEditState?.Division : [])
    setListVendor(activeTabData?.formEditState?.listVendor ? activeTabData?.formEditState?.listVendor : [])
    setListItem(activeTabData?.formEditState?.listItem ? activeTabData?.formEditState?.listItem : [])
    setListWhse(activeTabData?.formEditState?.listWhse ? activeTabData?.formEditState?.listWhse : [])
    setListDivision(activeTabData?.formEditState?.listDivision ? activeTabData?.formEditState?.listDivision : [])
    setStartDate(
      activeTabData?.formEditState?.startDate
        ? activeTabData?.formEditState?.startDate
        : resultStartDate.toJSON().slice(0, 10)
    )
    setEndDate(
      activeTabData?.formEditState?.endDate
        ? activeTabData?.formEditState?.endDate
        : resultEndDate.toJSON().slice(0, 10)
    )
  }, [
    activeTabData?.formEditState?.kriteria,
    setValue,
    setListVendor,
    setListItem,
    setListWhse,
    setListDivision,
    setStartDate,
    setEndDate
  ])

  const onSubmit = useCallback(
    (data: any) => {
      data.startDate = startDate
      data.endDate = endDate
      data.siteCode = userData.user_whse.default_site_code
      setFormData(data)
    },
    [setFormData, startDate, endDate]
  )

  const dataEdit = useMemo(() => {
    return {
      kriteria: watchAllFields.kriteria,
      Vendor: watchAllFields.Vendor,
      Item: watchAllFields.Item,
      Werehouse: watchAllFields.Werehouse,
      Division: watchAllFields.Division,
      startDate: startDate,
      endDate: endDate,
      listVendor: listVendor,
      listItem: listItem,
      listWhse: listWhse,
      listDivision: listDivision
    }
  }, [
    watchAllFields.kriteria,
    watchAllFields.Vendor,
    watchAllFields.Item,
    watchAllFields.Werehouse,
    watchAllFields.Disivion,
    startDate,
    endDate,
    listVendor,
    listItem,
    listWhse,
    listDivision
  ])

  useEffect(() => {
    setForm(dataEdit)
  }, [dataEdit, setForm])

  console.log('watchAllFields', watchAllFields)

  const RenderMain = useMemo(() => {
    return (
      <>
        <Box sx={{ paddingX: 10 }}>
          <form>
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid item xs={12} md={12}>
                <Grid container spacing={3}>
                  <Grid item xs={3}>
                    <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                      <TextField
                        id='date'
                        label='Start Date'
                        type='date'
                        size='small'
                        fullWidth
                        value={startDate}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{ inputProps: { max: new Date(endDate).toJSON()?.slice(0, 10) } }}
                        onChange={e => e.target.value !== '' && setStartDate(e.target.value)}
                        color='primary'
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={3}>
                    <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                      <TextField
                        id='date'
                        label='End Date'
                        type='date'
                        size='small'
                        fullWidth
                        value={endDate}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                          inputProps: {
                            min: new Date(startDate).toJSON()?.slice(0, 10),
                            max: resultEndDate.toJSON().slice(0, 10)
                          }
                        }}
                        onChange={e => e.target.value !== '' && setEndDate(e.target.value)}
                        color='primary'
                      />
                    </FormControl>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={6} md={6}>
                <Autocomplete
                  sx={{ width: '100%' }}
                  multiple
                  disablePortal
                  ChipProps={{ onDelete: undefined, deleteIcon: undefined }}
                  limitTags={4}
                  id='combo-box-demo'
                  value={watchAllFields.kriteria}
                  options={listKriteria || []}
                  onChange={(e, values) => {
                    if (values.length < watchAllFields?.kriteria.length) {
                      console.log('ok')

                      watchAllFields?.kriteria.map((i: string) => {
                        setValue(i, [])
                        i === 'Vendor'
                          ? setListVendor([])
                          : i === 'Item'
                          ? setListItem([])
                          : i === 'Werehouse'
                          ? setListWhse([])
                          : setListDivision([])
                      })
                      setValue('kriteria', values)
                    } else {
                      if (watchAllFields.kriteria.length == 0) {
                        getDropdown(values[0])
                        setValue('kriteria', values)
                      } else {
                        setValue('kriteria', values)
                      }
                    }
                  }}
                  getOptionLabel={(options: any) => options}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder=''
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Kriteria'
                      color='primary'
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Grid item xs={6} md={6} sx={{ my: 3, mt: 4 }}>
              <Divider />
            </Grid>
            {watchAllFields?.kriteria?.map((e: string, idx: number) => (
              <Grid key={idx} container spacing={3} sx={{ mb: 2 }}>
                <Grid item xs={6} md={6}>
                  <div style={{ fontSize: '14px' }}>
                    Kriteria {idx + 1} {e}
                  </div>
                  <Autocomplete
                    sx={{ width: '100%' }}
                    multiple
                    disablePortal
                    limitTags={2}
                    value={
                      e === 'Vendor'
                        ? watchAllFields.Vendor
                        : e === 'Item'
                        ? watchAllFields.Item
                        : e === 'Werehouse'
                        ? watchAllFields.Werehouse
                        : watchAllFields.Division
                    }
                    disabled={disableResult(e)}
                    id='combo-box-demo'
                    options={
                      e === 'Vendor'
                        ? listVendor
                        : e === 'Item'
                        ? listItem
                        : e === 'Werehouse'
                        ? listWhse
                        : listDivision
                    }
                    onChange={(val, values) => {
                      let lengthValue = 0
                      e === 'Vendor'
                        ? (lengthValue = watchAllFields.Vendor.length)
                        : e === 'Item'
                        ? (lengthValue = watchAllFields.Item.length)
                        : e === 'Werehouse'
                        ? (lengthValue = watchAllFields.Werehouse.length)
                        : (lengthValue = watchAllFields.Division.length)

                      if (values.length < lengthValue) {
                        const removeArray = watchAllFields?.kriteria.slice(watchAllFields?.kriteria.indexOf(e) + 1, 4)

                        removeArray.map((i: string) => {
                          setValue(i, [])
                          i === 'Vendor'
                            ? setListVendor([])
                            : i === 'Item'
                            ? setListItem([])
                            : i === 'Werehouse'
                            ? setListWhse([])
                            : setListDivision([])
                        })
                        setValue(e, values)
                      } else {
                        setValue(e, values)
                        getDropdown(watchAllFields?.kriteria[idx + 1], e, values)
                      }
                    }}
                    getOptionLabel={(options: any) => `${options.code} - ${options.description}`}
                    renderInput={params => (
                      <TextField {...params} className='form-control' size='small' color='primary' />
                    )}
                  />
                </Grid>
              </Grid>
            ))}
            <Button
              color='primary'
              variant='contained'
              size='medium'
              disabled={
                watchAllFields?.kriteria[watchAllFields?.kriteria.length - 1] === 'Item'
                  ? watchAllFields.Item.length == 0
                  : watchAllFields?.kriteria[watchAllFields?.kriteria.length - 1] === 'Vendor'
                  ? watchAllFields.Vendor.length == 0
                  : watchAllFields?.kriteria[watchAllFields?.kriteria.length - 1] === 'Division'
                  ? watchAllFields.Division.length == 0
                  : watchAllFields.Werehouse.length == 0
              }
              sx={{ my: 5 }}
              onClick={handleSubmit(val => onSubmit(val))}
            >
              Preview
            </Button>
          </form>
        </Box>
      </>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchAllFields.kriteria,
    watchAllFields.Vendor,
    watchAllFields.Item,
    watchAllFields.Werehouse,
    watchAllFields.Division,
    activeTabData?.formEditState?.kriteria,
    handleSubmit,
    onSubmit,
    setValue,
    listKriteria,
    setShowField,
    showField,
    listItem,
    listVendor,
    listWhse,
    listDivision
  ])

  return RenderMain
}

export default PRAdvanceSearch
