import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Switch,
  Stack
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useMasterCostCenter, useMasterBranch, useMasterCoa, useMasterJenisPengeluaran } from 'src/hooks'

import ModalUploadBulk from 'src/components/ModalUploadBulk'
import { get } from 'lodash'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import { useUploadBulk, useGetAllDataById } from 'src/hooks'
import { Controller } from 'react-hook-form'
import { IFormValuesDetailSubmitUpdate, IFormValuesDetail } from 'src/types'
import { Modal } from 'src/components'
import { Download, Upload, DeleteOutlined } from '@mui/icons-material'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'
interface IProps {
  setFormData: (_val: IFormValuesDetailSubmitUpdate) => void
}

export function TabDetail(props: IProps) {
  const { setFormData } = props
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const [openModalBulk, setOpenModalBulk] = useState<boolean>(false)
  const [validateButton, setValidateButton] = useState<boolean>(false)
  const [validateModalAdd, setValidateModalAdd] = useState<boolean>(true)
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [newDataDetail, setNewDataDetail] = useState<any>([])

  const {
    control,
    reset,
    getValues,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IFormValuesDetailSubmitUpdate>({
    defaultValues: {},
    mode: 'onChange'
  })

  const watchAllFields = watch()
  const dispatch = useAppDispatch()
  const uploadBulk = useUploadBulk()
  const { data: masterCostCenter } = useMasterCostCenter()
  const { data: masterCoa } = useMasterCoa()
  const { data: masterBranch } = useMasterBranch()
  const { data: masterJenisPengeluaran } = useMasterJenisPengeluaran()
  const { data: allData, refetch } = useGetAllDataById(dataHeaderStore.id)

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data,
    masterCostCenter: masterCostCenter?.data,
    masterJenisPengeluaran: masterJenisPengeluaran?.data
  }

  const toggleModalUpdate = useCallback(() => {
    setOpenModalUpdate(!openModalUpdate)
  }, [openModalUpdate])

  const toggleModalBulk = useCallback(() => {
    setOpenModalBulk(!openModalBulk)
  }, [openModalBulk])

  const objectsEqual = (o1: any, o2: any) => {
    return Object.keys(o1).length === Object.keys(o2).length && Object.keys(o1).every(p => o1[p] === o2[p])
  }
  const arraysEqual = (a1: any, a2: any) => {
    return a1.length === a2.length && a1.every((o: any, idx: number) => objectsEqual(o, a2[idx]))
  }

  const onSubmit = useCallback(
    (data: any) => {
      let allDetail: any = { listDetail: [], updateDetail: [] }

      const dataDetail = data.listDetail.filter((item: IFormValuesDetail, index: number) => {
        return !objectsEqual(item, newDataDetail[index])
      })
      const updateDetail = dataDetail.map((item: IFormValuesDetail) => {
        return {
          ...item,
          header_id_: dataHeaderStore.id,
          user: {
            username: userData.username,
            userfullname: userData.username,
            useremail: userData.useremail,
            dept_code: userData.dept_code,
            role_id: userData.role_id
          }
        }
      })
      allDetail.listDetail.push(updateDetail)

      if (data.updateDetail) {
        const updateDetail = data.updateDetail.map((item: IFormValuesDetail) => {
          return {
            ...item,
            header_id_: dataHeaderStore.id,
            status: true,
            id: 0,
            user: {
              username: userData.username,
              userfullname: userData.username,
              useremail: userData.useremail,
              dept_code: userData.dept_code,
              role_id: userData.role_id
            }
          }
        })
        allDetail.updateDetail.push(updateDetail)
      }
      setFormData(allDetail)
    },
    [
      setFormData,
      newDataDetail,
      dataHeaderStore.id,
      userData.username,
      userData.useremail,
      userData.dept_code,
      userData.role_id
    ]
  )

  const handleAddMenuPromo = useCallback(() => {
    const temp: any = watchAllFields.updateDetail
    if (temp) {
      setValue('updateDetail', [
        ...temp,
        {
          id: 0,
          coa_id_: '',
          cost_center_id_: '',
          jenis_pengeluaran_id: '',
          amount: '',
          description: '',
          status: true,
          branch_id: ''
        }
      ])
    } else {
      setValue('updateDetail', [
        {
          id: 0,
          coa_id_: '',
          cost_center_id_: '',
          jenis_pengeluaran_id: '',
          amount: '',
          description: '',
          status: true,
          branch_id: ''
        }
      ])
    }
    reset(getValues())
  }, [getValues, reset, setValue, watchAllFields.updateDetail])

  const handleRemoveMenuPromo = useCallback(
    (removedIndex: number) => {
      const tempNew: IFormValuesDetail[] = watchAllFields.updateDetail
      setValue(
        'updateDetail',
        tempNew.filter((_, index: number) => {
          return index !== removedIndex
        })
      )
      reset(getValues())
    },
    [getValues, reset, setValue, watchAllFields.updateDetail]
  )

  useEffect(() => {
    refetch()
    if (allData?.detail && allData?.attachment) {
      const newArray = allData.detail
        .map((item: any) => {
          if (item.costcenter_id !== '') {
            return {
              amount: item.amount.toString(),
              branch_id: item.branch_id,
              id: item.id,
              cost_center_id_: item.costcenter_id,
              description: item.description,
              status: item.status,
              coa_id_: item.coa_id,
              jenis_pengeluaran_id: item.jenis_pengeluaran_id
            }
          } else {
            return {
              amount: item.amount.toString(),
              branch_id: item.branch_id,
              id: item.id,
              cost_center_id_: '',
              description: item.description,
              status: item.status,
              coa_id_: item.coa_id,
              jenis_pengeluaran_id: item.jenis_pengeluaran_id
            }
          }
        })
        .filter((item: any) => {
          return item.status === true
        })
      if (!arraysEqual(newArray, newDataDetail)) {
        newArray.map((item: any, index: number) => {
          setValue(`listDetail.${index}.coa_id_`, item.coa_id_)
          if (item.cost_center_id === '') {
            setValue(`listDetail.${index}.cost_center_id_`, '')
          } else {
            setValue(`listDetail.${index}.cost_center_id_`, item.cost_center_id)
          }
          setValue(`listDetail.${index}.description`, item.description)
          setValue(`listDetail.${index}.jenis_pengeluaran_id`, item.jenis_pengeluaran_id)
          setValue(`listDetail.${index}.amount`, item.amount.toString())
          setValue(`listDetail.${index}.status`, item.status)
          setValue(`listDetail.${index}.branch_id`, item.branch_id)
          setValue(`listDetail.${index}.id`, item.id)
          setValue(`listDetail.${index}.status`, item.status)
        })
      }
      setNewDataDetail(newArray)
    }
  }, [allData])

  useEffect(() => {
    if (watchAllFields.listDetail) {
      if (watchAllFields.updateDetail && watchAllFields.updateDetail.length !== 0) {
        setValidateButton(true)
      } else if (arraysEqual(watchAllFields.listDetail, newDataDetail)) {
        setValidateButton(false)
      } else {
        setValidateButton(true)
      }
    }
  }, [newDataDetail, watchAllFields.listDetail, watchAllFields.updateDetail])

  useEffect(() => {
    watchAllFields.updateDetail &&
      watchAllFields.updateDetail.length !== 0 &&
      watchAllFields.updateDetail.map((item: any) => {
        if (
          item.cost_center_id_ === '' &&
          item.branch_id !== '' &&
          item.jenis_pengeluaran_id !== '' &&
          item.coa_id_ !== '' &&
          item.description !== '' &&
          item.amount !== ''
        ) {
          setValidateModalAdd(true)
        } else {
          setValidateModalAdd(false)
        }
      })
  }, [watchAllFields.updateDetail])

  const downloadTemplate = () => {
    NProgress.start()
    const fileName = `Template Create Disbursement Detail.xlsx`
    utils.HttpClient.get(`/api/disbursement_detail/download`, { responseType: 'blob' })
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

  const onSubmitBulk = useCallback(
    (val: any) => {
      setLoading(true)
      uploadBulk.mutate(val, {
        onSuccess(data) {
          if (data) {
            setLoading(false)
            toggleModalBulk()
            data?.data.result.map((item: any, index: number) => {
              setValue(`updateDetail.${index}.coa_id_`, item.coaId)
              setValue(`updateDetail.${index}.jenis_pengeluaran_id`, item.jenisPengeluaranId)
              setValue(`updateDetail.${index}.description`, item.description)
              setValue(`updateDetail.${index}.amount`, item.amount.toString())
              setValue(`updateDetail.${index}.branch_id`, item.branchId)
            })
            dispatch(
              utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Bulk Has Been Uploaded'
              })
            )
          }
        },
        onError(err: any) {
          setLoading(false)
          toggleModalBulk()
          console.log('err>>response>>submit>>>add', err)
          dispatch(
            utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      })
    },
    [dispatch, setValue, toggleModalBulk, uploadBulk]
  )

  useEffect(() => {
    if (watchAllFields.listDetail) {
      const idPengeluaran = watchAllFields.listDetail.map((item: any) => {
        if (item.jenis_pengeluaran_id !== undefined) {
          return item.jenis_pengeluaran_id
        }
      })

      if (idPengeluaran) {
        const filterPengeluaran = idPengeluaran.map((item: any) => {
          const targetedItem = dataDetail?.masterJenisPengeluaran?.result?.find(
            (innerItem: any) => innerItem.id === item
          )
          return targetedItem
        })
        filterPengeluaran.map((item: any, index: number) => {
          if (item !== undefined) {
            if (
              watchAllFields.listDetail[index].coa_id_ !== item.coa_id ||
              watchAllFields.listDetail[index].coa_id_ === ''
            ) {
              setValue(`listDetail.${index}.coa_id_`, item.coa_id)
            }
          }
        })
      }
    }
    if (watchAllFields.updateDetail && watchAllFields.updateDetail.length !== 0) {
      const idPengeluaran = watchAllFields.updateDetail.map((item: any) => {
        if (item.jenis_pengeluaran_id !== undefined) {
          return item.jenis_pengeluaran_id
        }
      })

      if (idPengeluaran) {
        const filterPengeluaran = idPengeluaran.map((item: any) => {
          const targetedItem = dataDetail?.masterJenisPengeluaran?.result?.find(
            (innerItem: any) => innerItem.id === item
          )
          return targetedItem
        })

        filterPengeluaran.map((item: any, index: number) => {
          if (item !== undefined) {
            if (
              watchAllFields.updateDetail[index].coa_id_ !== item.coa_id ||
              watchAllFields.updateDetail[index].coa_id_ === ''
            ) {
              setValue(`updateDetail.${index}.coa_id_`, item.coa_id)
            }
          }
        })
      }
    }
  }, [watchAllFields])

  const renderMain = useMemo(() => {
    return (
      <>
        <form>
          <Grid container spacing={5} sx={{ mb: 10 }}>
            <Grid item>
              <Button
                color='primary'
                variant='contained'
                size='medium'
                onClick={toggleModalBulk}
                sx={{ marginRight: 2, color: 'white' }}
                endIcon={<Upload />}
              >
                Upload
              </Button>
              <Button
                color='primary'
                variant='outlined'
                size='medium'
                onClick={downloadTemplate}
                sx={{ marginRight: 2, color: '#666CFF' }}
                endIcon={<Download />}
              >
                Download
              </Button>
            </Grid>
          </Grid>
          {watchAllFields?.listDetail?.map((_: any, index: number) => (
            <Grid container spacing={2} key={index} sx={{ mb: 5 }} justifyContent='center' alignItems='center'>
              <Grid item xs={12} md={2.4} lg={2.5}>
                <FormControl fullWidth>
                  <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                  <Controller
                    name={`listDetail.${index}.branch_id`}
                    control={control}
                    defaultValue=''
                    rules={{
                      required: 'This is required'
                    }}
                    render={({ field }) => (
                      <Select
                        label='Branch'
                        className='input-container'
                        value={dataDetail?.masterBranch?.result.length ? field.value : ''}
                        onChange={field.onChange}
                        error={get(errors, `listDetail.${index}.branch_id.message`, '') === '' ? false : true}
                      >
                        {dataDetail?.masterBranch?.result?.map((val: any, index: number) => (
                          <MenuItem key={index} value={val.branch_id}>
                            {val.branch_name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
                {errors.listDetail?.[index]?.branch_id && watchAllFields.listDetail[index].branch_id !== '' && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.branch_id?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={1.9} lg={2}>
                <FormControl fullWidth>
                  <InputLabel id='form-layouts-tabs-select-label'>Jenis Pengeluaran</InputLabel>
                  <Controller
                    name={`listDetail.${index}.jenis_pengeluaran_id`}
                    control={control}
                    defaultValue=''
                    rules={{
                      required: 'This is required'
                    }}
                    render={({ field }) => (
                      <Select
                        label='Jenis Pengeluaran'
                        className='input-container'
                        value={dataDetail?.masterJenisPengeluaran?.result.length ? field.value : ''}
                        onChange={field.onChange}
                        error={
                          get(errors, `listDetail.${index}.jenis_pengeluaran_id.message`, '') === '' ? false : true
                        }
                      >
                        {dataDetail?.masterJenisPengeluaran?.result?.map((val: any, index: number) => (
                          <MenuItem key={index} value={val.id}>
                            {val.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
                {errors.listDetail?.[index]?.jenis_pengeluaran_id && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.jenis_pengeluaran_id?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={2.15} lg={2.25}>
                <FormControl fullWidth>
                  <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                  <Controller
                    name={`listDetail.${index}.coa_id_`}
                    control={control}
                    defaultValue=''
                    rules={{
                      required: 'This is required'
                    }}
                    render={({ field }) => (
                      <Select
                        label='Coa'
                        disabled={true}
                        value={dataDetail?.masterCoa?.result.length ? field.value : ''}
                        onChange={field.onChange}
                        error={get(errors, `listDetail.${index}.coa_id_.message`, '') === '' ? false : true}
                      >
                        {dataDetail?.masterCoa?.result?.map((val: any, index: number) => (
                          <MenuItem key={index} value={val.coa_id}>
                            {val.coa_name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
                {errors.listDetail?.[index]?.coa_id_ && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.coa_id_?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={1.4} lg={1.5}>
                <FormControl fullWidth>
                  <InputLabel id='form-layouts-tabs-select-label'>Cost Center</InputLabel>
                  <Controller
                    name={`listDetail.${index}.cost_center_id_`}
                    control={control}
                    defaultValue=''
                    render={({ field }) => (
                      <Select
                        label='Cost Center'
                        className='input-container'
                        value={dataDetail?.masterCostCenter?.result.length ? field.value : ''}
                        onChange={field.onChange}
                      >
                        {dataDetail?.masterCostCenter?.result?.length !== 0 ? (
                          dataDetail?.masterCostCenter?.result?.map((val: any, index: number) => (
                            <MenuItem key={index} value={val.costcenter_id}>
                              {val.costcenter_name}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem value={''} disabled>
                            no options
                          </MenuItem>
                        )}
                      </Select>
                    )}
                  />
                </FormControl>
                {errors.listDetail?.[index]?.cost_center_id_ && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.cost_center_id_?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={1.4} lg={1.5}>
                <Controller
                  name={`listDetail.${index}.description`}
                  control={control}
                  defaultValue=''
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      label='Description'
                      className='input-container'
                      value={field.value}
                      onChange={field.onChange}
                      error={get(errors, `listDetail.${index}.description.message`, '') === '' ? false : true}
                    />
                  )}
                />
                {errors.listDetail?.[index]?.description && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.description?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={1.25}>
                <Controller
                  name={`listDetail.${index}.amount`}
                  control={control}
                  defaultValue=''
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <TextField
                      fullWidth
                      label='Amount'
                      type='tel'
                      className='input-container'
                      value={field.value}
                      onChange={field.onChange}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      error={get(errors, `listDetail.${index}.amount`, '') === '' ? false : true}
                    />
                  )}
                />
                {errors.listDetail?.[index]?.amount && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.listDetail?.[index]?.amount?.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={1.5} lg={1}>
                <Stack direction='row' alignContent='center'>
                  <Controller
                    name={`listDetail.${index}.status`}
                    control={control}
                    render={({ field }) => <Switch checked={field.value} onChange={field.onChange} />}
                  />
                </Stack>
              </Grid>
            </Grid>
          ))}
          {/* user add new detail */}
          {watchAllFields?.updateDetail?.map(
            (item: any, index: number) =>
              item &&
              dataDetail && (
                <Grid
                  container
                  spacing={2}
                  key={index}
                  sx={{ marginBottom: 5 }}
                  justifyContent='center'
                  alignItems='center'
                >
                  <Grid item xs={12} md={2.4} lg={2.5}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                      <Controller
                        name={`updateDetail.${index}.branch_id`}
                        control={control}
                        defaultValue=''
                        rules={{
                          required: 'This is required'
                        }}
                        render={({ field }) => (
                          <Select
                            label='Branch'
                            className='input-container'
                            value={field.value}
                            onChange={field.onChange}
                          >
                            {dataDetail?.masterBranch?.result?.map((val: any, index: number) => (
                              <MenuItem key={index} value={val.branch_id}>
                                {val.branch_name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                    {errors.updateDetail?.[index]?.branch_id && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.updateDetail[index].branch_id !== ''
                          ? ''
                          : errors.updateDetail?.[index]?.branch_id?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.9} lg={2}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Jenis Pengeluaran</InputLabel>
                      <Controller
                        name={`updateDetail.${index}.jenis_pengeluaran_id`}
                        control={control}
                        defaultValue=''
                        rules={{
                          required: 'This is required'
                        }}
                        render={({ field }) => (
                          <Select
                            label='Jenis Pengeluaran'
                            className='input-container'
                            value={field.value}
                            onChange={field.onChange}
                          >
                            {dataDetail?.masterJenisPengeluaran?.result?.map((val: any, index: number) => (
                              <MenuItem key={index} value={val.id}>
                                {val.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                    {errors.updateDetail?.[index]?.jenis_pengeluaran_id && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.updateDetail[index].jenis_pengeluaran_id !== ''
                          ? ''
                          : errors.updateDetail?.[index]?.jenis_pengeluaran_id?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={2.15} lg={2.25}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                      <Controller
                        name={`updateDetail.${index}.coa_id_`}
                        control={control}
                        defaultValue=''
                        rules={{
                          required: 'This is required'
                        }}
                        render={({ field }) => (
                          <Select label='Coa' disabled={true} value={field.value} onChange={field.onChange}>
                            {dataDetail?.masterCoa?.result?.map((val: any, index: number) => (
                              <MenuItem key={index} value={val.coa_id}>
                                {val.coa_name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                    </FormControl>
                    {errors.updateDetail?.[index]?.coa_id_ && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.updateDetail[index].coa_id_ !== ''
                          ? ''
                          : errors.updateDetail?.[index]?.coa_id_?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.4} lg={1.5}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Cost Center</InputLabel>
                      <Controller
                        name={`updateDetail.${index}.cost_center_id_`}
                        control={control}
                        defaultValue=''
                        render={({ field }) => (
                          <Select
                            label='Cost Center'
                            className='input-container'
                            value={field.value}
                            onChange={field.onChange}
                          >
                            {dataDetail?.masterCostCenter?.result?.length !== 0 ? (
                              dataDetail?.masterCostCenter?.result?.map((val: any, index: number) => (
                                <MenuItem key={index} value={val.costcenter_id}>
                                  {val.costcenter_name}
                                </MenuItem>
                              ))
                            ) : (
                              <MenuItem value={''} disabled>
                                no options
                              </MenuItem>
                            )}
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={1.4} lg={1.5}>
                    <Controller
                      name={`updateDetail.${index}.description`}
                      control={control}
                      defaultValue=''
                      rules={{
                        required: 'This is required'
                      }}
                      render={({ field }) => (
                        <TextField
                          fullWidth
                          label='Description'
                          className='input-container'
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                    {errors.updateDetail?.[index]?.description && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.updateDetail[index].description !== ''
                          ? ''
                          : errors.updateDetail?.[index]?.description?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.25}>
                    <Controller
                      name={`updateDetail.${index}.amount`}
                      control={control}
                      defaultValue=''
                      rules={{
                        required: 'This is required'
                      }}
                      render={({ field }) => (
                        <TextField
                          fullWidth
                          label='Amount'
                          type='tel'
                          className='input-container'
                          value={field.value}
                          onChange={field.onChange}
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                        />
                      )}
                    />
                    {errors.updateDetail?.[index]?.amount && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.updateDetail[index].amount !== ''
                          ? ''
                          : errors.updateDetail?.[index]?.amount?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.5} lg={1}>
                    <Stack direction='row' justifyContent='center'>
                      <Button
                        type='button'
                        variant='contained'
                        color='error'
                        onClick={() => handleRemoveMenuPromo(index)}
                      >
                        <DeleteOutlined />
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              )
          )}

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Button size='large' type='button' variant='contained' onClick={() => handleAddMenuPromo()}>
              Add Detail
            </Button>
          </Grid>
          <Divider sx={{ my: 5 }} />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row-reverse'
            }}
          >
            <Button
              size='large'
              onClick={validateModalAdd ? toggleModalUpdate : handleSubmit(onSubmit)}
              variant='contained'
              disabled={!validateButton}
            >
              {dataHeaderStore.ms_status_ == '3' ? 'Submit' : 'Save'}
            </Button>
          </Box>
          <Modal
            openModal={openModalUpdate}
            title={'Update Detail'}
            subtitle={'are you sure want to update this detail?'}
            toggle={toggleModalUpdate}
            titleButton={'Update'}
            titleBackButton={'Back'}
            onSubmit={handleSubmit(onSubmit)}
          />
        </form>
        <ModalUploadBulk
          isLoading={loading}
          openModal={openModalBulk}
          toggle={toggleModalBulk}
          setFormData={(val: any) => onSubmitBulk(val)}
        />
      </>
    )
  }, [
    toggleModalBulk,
    watchAllFields.listDetail,
    watchAllFields.updateDetail,
    validateModalAdd,
    toggleModalUpdate,
    handleSubmit,
    onSubmit,
    validateButton,
    dataHeaderStore.ms_status_,
    openModalUpdate,
    openModalBulk,
    control,
    errors,
    handleRemoveMenuPromo,
    handleAddMenuPromo,
    onSubmitBulk
  ])

  return renderMain
}

export default TabDetail
