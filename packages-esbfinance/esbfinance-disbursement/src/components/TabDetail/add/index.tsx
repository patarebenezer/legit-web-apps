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
  TextField
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useMasterCostCenter, useMasterCoa, useMasterBranch, useMasterJenisPengeluaran } from 'src/hooks'

import ModalUploadBulk from 'src/components/ModalUploadBulk'
import { useUploadBulk } from 'src/hooks'
import { Controller } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import { IFormValuesDetailSubmit, IFormValuesDetail } from 'src/types'
import { CoreDisbursementActions } from 'src/index'
import { Download, Upload, DeleteOutlined } from '@mui/icons-material'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'

interface IProps {
  setFormData: (_val: IFormValuesDetailSubmit) => void
  actionBack: (_val: any) => void
}

export function TabDetail(props: IProps) {
  const { setFormData, actionBack } = props
  const [openModalBulk, setOpenModalBulk] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)

  const {
    reset,
    getValues,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IFormValuesDetailSubmit>({
    defaultValues: {},
    mode: 'onChange'
  })

  const watchAllFields = watch()
  const uploadBulk = useUploadBulk()
  const dispatch = useAppDispatch()
  const { data: masterBranch } = useMasterBranch()
  const { data: masterCostCenter } = useMasterCostCenter()
  const { data: masterCoa } = useMasterCoa()
  const { data: masterJenisPengeluaran } = useMasterJenisPengeluaran()

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data,
    masterCostCenter: masterCostCenter?.data,
    masterJenisPengeluaran: masterJenisPengeluaran?.data
  }

  const handleBackToHeader = useCallback(() => {
    actionBack('header-information')
    dispatch(CoreDisbursementActions.setDataDetail({ listDetail: watchAllFields.listDetail }))
  }, [actionBack, dispatch, watchAllFields.listDetail])

  const toggleModalBulk = useCallback(() => {
    setOpenModalBulk(!openModalBulk)
  }, [openModalBulk])

  const handleAddDetail = useCallback(() => {
    const temp: any = watchAllFields.listDetail
    if (temp) {
      setValue('listDetail', [
        ...temp,
        {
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
      setValue('listDetail', [
        {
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
  }, [getValues, reset, setValue, watchAllFields.listDetail])

  const handleRemoveDetail = useCallback(
    (removedIndex: number) => {
      if (watchAllFields.listDetail && watchAllFields?.listDetail?.length !== 0) {
        const temp: IFormValuesDetail[] = watchAllFields.listDetail
        setValue(
          'listDetail',
          temp.filter((_, index: number) => {
            return index !== removedIndex
          })
        )
        reset(getValues())
      }
    },
    [getValues, reset, setValue, watchAllFields.listDetail]
  )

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
      setIsLoading(true)
      uploadBulk.mutate(val, {
        onSuccess(data) {
          if (data?.status === 200) {
            toggleModalBulk()
            setIsLoading(false)
            dispatch(
              utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Upload bulk successfully'
              })
            )
            const dataStore = data?.data.result.map((item: any) => {
              return {
                coa_id_: item.coaId,
                jenis_pengeluaran_id: item.jenisPengeluaranId,
                description: item.description,
                amount: item.amount,
                branch_id: item.branchId
              }
            })
            const filterDataNotEmpty = watchAllFields.listDetail.filter((item: any) => {
              return (
                item.coa_id_ !== '' ||
                item.jenis_pengeluaran_id !== '' ||
                item.description !== '' ||
                item.branch_id !== '' ||
                item.cost_center_id_ !== ''
              )
            })
            const dataBulk = filterDataNotEmpty.concat(dataStore)
            dataBulk.map((item: any, index: number) => {
              setValue(`listDetail.${index}.coa_id_`, item.coa_id_)
              setValue(`listDetail.${index}.jenis_pengeluaran_id`, item.jenis_pengeluaran_id)
              setValue(`listDetail.${index}.description`, item.description)
              setValue(`listDetail.${index}.amount`, item.amount)
              setValue(`listDetail.${index}.branch_id`, item.branch_id)
              setValue(`listDetail.${index}.cost_center_id_`, item.cost_center_id_ ? item.cost_center_id_ : '')
            })
          }
        },
        onError(err: any) {
          setIsLoading(false)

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
    [dispatch, setValue, toggleModalBulk, uploadBulk, watchAllFields.listDetail]
  )

  const onSubmit = useCallback(
    (data: IFormValuesDetailSubmit) => {
      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    if (!watchAllFields.listDetail) {
      handleAddDetail()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (dataDetailStore.listDetail) {
      dataDetailStore.listDetail.map((item: any, index: number) => {
        setValue(`listDetail.${index}.coa_id_`, item.coa_id_)
        setValue(`listDetail.${index}.jenis_pengeluaran_id`, item.jenis_pengeluaran_id)
        setValue(`listDetail.${index}.description`, item.description)
        setValue(`listDetail.${index}.amount`, item.amount)
        setValue(`listDetail.${index}.branch_id`, item.branch_id)
        setValue(`listDetail.${index}.cost_center_id_`, item.cost_center_id_ ? item.cost_center_id_ : '')
      })
    }
  }, [dataDetailStore])

  useEffect(() => {
    if (watchAllFields.listDetail) {
      const idPengeluaran = watchAllFields.listDetail.map((item: any) => {
        return item.jenis_pengeluaran_id
      })

      const filterPengeluaran = idPengeluaran.map((item: any) => {
        const targetedItem = dataDetail?.masterJenisPengeluaran?.result?.find((innerItem: any) => innerItem.id === item)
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
  }, [dataDetail?.masterJenisPengeluaran?.result, setValue, watchAllFields])

  const renderMain = useMemo(() => {
    return (
      <>
        <Grid container spacing={5} sx={{ mt: -10, mb: 10 }} justifyContent='flex-start'>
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
        <form onSubmit={handleSubmit(onSubmit)}>
          {watchAllFields?.listDetail && masterCoa
            ? watchAllFields?.listDetail?.map((_: any, index: number) => (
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
                    {errors.listDetail?.[index]?.branch_id && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.listDetail[index].branch_id !== ''
                          ? ''
                          : errors.listDetail?.[index]?.branch_id?.message}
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
                        {watchAllFields.listDetail[index].jenis_pengeluaran_id !== ''
                          ? ''
                          : errors.listDetail?.[index]?.jenis_pengeluaran_id?.message}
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
                        {watchAllFields.listDetail[index].coa_id_ !== ''
                          ? ''
                          : errors.listDetail?.[index]?.coa_id_?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.65} lg={1.75}>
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
                        />
                      )}
                    />
                    {errors.listDetail?.[index]?.description && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.listDetail[index].branch_id !== ''
                          ? ''
                          : errors.listDetail?.[index]?.description?.message}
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
                        />
                      )}
                    />
                    {errors.listDetail?.[index]?.amount && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {watchAllFields.listDetail[index].amount !== ''
                          ? ''
                          : errors.listDetail?.[index]?.amount?.message}
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={1.25} lg={0.75} justifyContent='flex-end' alignContent='center'>
                    <Button
                      size='medium'
                      type='button'
                      variant='contained'
                      color='error'
                      onClick={() => handleRemoveDetail(index)}
                    >
                      <DeleteOutlined />
                    </Button>
                  </Grid>
                </Grid>
              ))
            : null}

          <Grid item xs={12} sx={{ marginTop: 5 }}>
            <Button size='large' type='button' variant='contained' onClick={() => handleAddDetail()}>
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
            <Button size='large' type='submit' variant='contained'>
              Next
            </Button>
            <Button
              size='large'
              type='button'
              sx={{ mr: 2 }}
              variant='outlined'
              color='secondary'
              onClick={() => handleBackToHeader()}
            >
              Back
            </Button>
          </Box>
        </form>
        <ModalUploadBulk
          isLoading={isLoading}
          openModal={openModalBulk}
          toggle={toggleModalBulk}
          setFormData={(val: any) => onSubmitBulk(val)}
        />
      </>
    )
  }, [
    toggleModalBulk,
    handleSubmit,
    onSubmit,
    watchAllFields.listDetail,
    masterCoa,
    isLoading,
    openModalBulk,
    control,
    errors.listDetail,
    dataDetail?.masterBranch?.result,
    dataDetail?.masterJenisPengeluaran?.result,
    dataDetail?.masterCoa?.result,
    dataDetail?.masterCostCenter?.result,
    handleRemoveDetail,
    handleAddDetail,
    handleBackToHeader,
    onSubmitBulk
  ])

  return renderMain
}

export default TabDetail
