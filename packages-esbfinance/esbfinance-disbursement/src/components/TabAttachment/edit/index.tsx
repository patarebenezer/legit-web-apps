import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
  Typography,
  Stack,
  TextField,
  FormHelperText,
  FormControl
} from '@mui/material'
import { useMasterCoa, useMasterBranch, useGetAllDataById, useDeleteAttachment } from 'src/hooks'
import { useForm } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { useAppSelector, useAppDispatch } from 'esbfinance/src/hooks/useStore'
import { IAddFormAttachment, IEditFormAttachment } from 'src/types'
import { DeleteOutlined } from '@mui/icons-material'
import NProgress from 'nprogress'
import * as utils from '@esbfinance/utils'
import Modal from 'src/components/Modal'

interface IProps {
  setFormData: (_val: IAddFormAttachment) => void
}

export function TabAttachment(props: IProps) {
  const { setFormData } = props
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const [newDataAttachment, setNewDataAttachment] = useState<any>([])
  const [idAttachment, setIdAttachment] = useState<number>(0)
  const [modalDelete, setModalDelete] = useState<boolean>(false)
  const [modalUpdate, setModalUpdate] = useState<boolean>(false)
  const [validateSubmit, setValidateSubmit] = useState<boolean>(false)
  const [validateModal, setValidateModal] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const {
    reset,
    getValues,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IEditFormAttachment>({
    defaultValues: {}
  })

  const watchAllFields = watch()
  const { data: masterBranch } = useMasterBranch()
  const { data: masterCoa } = useMasterCoa()
  const { data: allData, refetch } = useGetAllDataById(dataHeaderStore.id)
  const deleteAttachment = useDeleteAttachment()

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data
  }

  const toggleModalDelete = useCallback(() => {
    setModalDelete(!modalDelete)
  }, [modalDelete])

  const toggleModalUpdate = useCallback(() => {
    setModalUpdate(!modalUpdate)
  }, [modalUpdate])

  const handleAddRowFile = useCallback(
    (index: number) => {
      if (watchAllFields.detailAttachment[index].file) {
        const tempFile: any = watchAllFields.detailAttachment[index].file
        setValue(`detailAttachment.${index}.file`, [...tempFile, ''])
        reset(getValues())
      } else {
        setValue(`detailAttachment.${index}.file`, [''])
        reset(getValues())
      }
    },
    [getValues, reset, setValue, watchAllFields.detailAttachment]
  )

  const handleRemoveRowFile = useCallback(
    (numberIndex: number, removedIndex: number) => {
      if (watchAllFields.detailAttachment[numberIndex]?.file) {
        const temp: any = watchAllFields.detailAttachment[numberIndex]?.file
        setValue(
          `detailAttachment.${numberIndex}.file`,
          temp.filter((_: any, fileIndex: number) => {
            return fileIndex !== removedIndex
          })
        )
        reset(getValues())
      }
    },
    [getValues, reset, setValue, watchAllFields.detailAttachment]
  )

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

  const onSubmit = useCallback(
    (data: any) => {
      setFormData(data)
    },
    [setFormData]
  )

  const deleteFile = useCallback(() => {
    setIsLoading(true)
    const paramsDelete = {
      id: idAttachment,
      header_id: dataHeaderStore.id,
      user: {
        username: userData.username,
        userfullname: userData.userfullname,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id
      }
    }
    deleteAttachment.mutate(
      {
        ...paramsDelete
      },
      {
        onSuccess() {
          dispatch(
            utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Attachment has been deleted'
            })
          )
          toggleModalDelete()
          refetch()
          setIsLoading(false)
        },
        onError(err: any) {
          console.log('err>>response>>submit>>>add', err)
          setIsLoading(false)
          dispatch(
            utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      }
    )
  }, [
    dataHeaderStore.id,
    deleteAttachment,
    dispatch,
    idAttachment,
    refetch,
    toggleModalDelete,
    userData.dept_code,
    userData.role_id,
    userData.useremail,
    userData.userfullname,
    userData.username
  ])

  useEffect(() => {
    if (watchAllFields.detailAttachment) {
      if (watchAllFields.detailAttachment.some(element => element.file.includes(''))) {
        setValidateModal(false)
      } else {
        setValidateModal(true)
      }
    }
    if (watchAllFields.detailAttachment) {
      if (watchAllFields.detailAttachment.every(element => element.file.length === 0)) {
        setValidateSubmit(false)
      } else {
        setValidateSubmit(true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(watchAllFields.detailAttachment)])

  useEffect(() => {
    refetch()
    if (allData?.detail && allData?.attachment) {
      const newArray = allData.detail
        .map((item: any) => {
          return {
            branch_id: item.branch_id,
            status: item.status,
            id: item.id,
            coa_id_: item.coa_id,
            file: allData?.attachment.filter((value: any) => {
              return value.detail_id === item.id && value.status === true
            })
          }
        })
        .filter((item: any) => {
          return item.status === true
        })
      newArray.map((item: any, index: number) => {
        if (item.file.length === 0) {
          setValue(`detailAttachment.${index}.file`, [''])
        } else {
          setValue(`detailAttachment.${index}.file`, [])
        }
        setValue(`detailAttachment.${index}.id`, item.id)
      })
      setNewDataAttachment(newArray)
    }
  }, [allData, refetch])

  const ButtonAdd = useCallback(
    (props: any) => {
      const { index, isDisabled } = props
      return (
        <Button
          size='medium'
          type='button'
          variant='contained'
          disabled={isDisabled}
          onClick={() => handleAddRowFile(index)}
          sx={{
            minHeight: 0,
            minWidth: 0,
            py: '10px',
            px: '15px'
          }}
        >
          Add file
        </Button>
      )
    },
    [handleAddRowFile]
  )

  function ButtonDeleteRowFile(props: any) {
    const { onClick } = props
    return (
      <Button
        size='medium'
        type='button'
        variant='contained'
        color='error'
        sx={{ maxHeight: '38px' }}
        onClick={onClick}
      >
        <DeleteOutlined />
      </Button>
    )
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
        <form onSubmit={handleSubmit(onSubmit)}>
          {newDataAttachment && dataDetail?.masterCoa
            ? newDataAttachment.map((item: any, index2: number) => (
                <Grid sx={{ mt: -5 }} container spacing={5} key={index2} alignItems='flex-end'>
                  <Grid item xs={12} sx={{ mb: -5 }}>
                    <Typography variant='h6' gutterBottom>
                      {`Detail ${index2 + 1}`}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                      <Select
                        label='Branch'
                        value={dataDetail?.masterBranch?.result ? item.branch_id : ''}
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
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth>
                      <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                      <Select
                        label='Coa'
                        value={dataDetail?.masterCoa?.result.length ? item.coa_id_ : ''}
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
                  {item.file.length !== 0
                    ? item.file.map((item: any, index: number) =>
                        index === 0 ? (
                          <Grid item xs={12} md={6} key={index} alignItems='flex-end'>
                            <Stack direction='row' spacing={5} justifyContent='end'>
                              <TextField
                                fullWidth
                                label='Filename'
                                value={item.file_name}
                                disabled={true}
                                size='small'
                                variant='outlined'
                              />
                              <ButtonDownload fileName={item.file_name} />
                              <ButtonDeleteRowFile
                                onClick={() => {
                                  toggleModalDelete()
                                  setIdAttachment(item.id)
                                }}
                              />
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
                                  value={item.file_name}
                                  disabled={true}
                                  size='small'
                                  variant='outlined'
                                />
                                <ButtonDownload fileName={item.file_name} />
                                <ButtonDeleteRowFile
                                  onClick={() => {
                                    toggleModalDelete()
                                    setIdAttachment(item.id)
                                  }}
                                />
                              </Stack>
                            </Grid>
                          </Grid>
                        )
                      )
                    : watchAllFields?.detailAttachment[index2]?.file &&
                      watchAllFields?.detailAttachment[index2].file.map((_: any, index: number) =>
                        index === 0 ? (
                          <Grid item xs={12} md={6} key={index} justifyContent='flex-end'>
                            <Stack direction='row' justifyContent='end'>
                              <FormControl fullWidth>
                                <Controller
                                  name={`detailAttachment.${index2}.file.${index}`}
                                  control={control}
                                  defaultValue={''}
                                  rules={{
                                    required: 'This is required'
                                  }}
                                  render={({ field }) => (
                                    <>
                                      <input
                                        defaultValue={''}
                                        id='files'
                                        style={{
                                          border: '1px solid #ccc',
                                          padding: '8px 12px',
                                          cursor: 'pointer',
                                          borderRadius: '8px'
                                        }}
                                        type='file'
                                        onChange={e => {
                                          field.onChange(e.target.files)
                                          setValue(`detailAttachment`, watchAllFields.detailAttachment)
                                        }}
                                      />
                                    </>
                                  )}
                                />
                                {errors?.detailAttachment?.[index2]?.file?.[index] && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {watchAllFields.detailAttachment?.[index2]?.file[index] !== ''
                                      ? ''
                                      : 'This is required'}
                                  </FormHelperText>
                                )}
                              </FormControl>
                            </Stack>
                          </Grid>
                        ) : null
                      )}
                  {item.file.length === 0 && watchAllFields?.detailAttachment[index2].file
                    ? watchAllFields?.detailAttachment[index2].file.map((_: any, index: number, arr: any) =>
                        index > 0 ? (
                          <Grid container spacing={5} sx={{ mt: 0.5 }} key={index} alignItems='flex-end'>
                            <Grid item md={6.1} sx={{ display: { xs: 'none', md: 'block' } }}></Grid>
                            <Grid item xs={12} md={5.9} justifyContent='flex-end'>
                              <Stack direction='row' spacing={11} justifyContent='end'>
                                <FormControl fullWidth>
                                  <Controller
                                    name={`detailAttachment.${index2}.file.${index}`}
                                    control={control}
                                    defaultValue={''}
                                    rules={{
                                      required: 'This is required'
                                    }}
                                    render={({ field }) => (
                                      <>
                                        <input
                                          defaultValue={''}
                                          id='files'
                                          style={{
                                            border: '1px solid #ccc',
                                            padding: '8px 12px',
                                            cursor: 'pointer',
                                            borderRadius: '8px'
                                          }}
                                          type='file'
                                          onChange={e => {
                                            field.onChange(e.target.files)
                                            setValue(`detailAttachment`, watchAllFields.detailAttachment)
                                          }}
                                        />
                                      </>
                                    )}
                                  />
                                  {errors?.detailAttachment?.[index2]?.file?.[index] && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                      {watchAllFields.detailAttachment[index2]?.file[index] !== ''
                                        ? ''
                                        : 'This is required'}
                                    </FormHelperText>
                                  )}
                                </FormControl>
                                {index + 1 === arr.length ? (
                                  <ButtonDeleteRowFile onClick={() => handleRemoveRowFile(index2, index)} />
                                ) : item === '' ? (
                                  <ButtonDeleteRowFile onClick={() => handleRemoveRowFile(index2, index)} />
                                ) : null}
                              </Stack>
                            </Grid>
                          </Grid>
                        ) : null
                      )
                    : item.file.length !== 0 &&
                      watchAllFields?.detailAttachment[index2].file &&
                      watchAllFields?.detailAttachment[index2].file.map((_: any, index: number, arr: any) => (
                        <Grid container spacing={5} sx={{ mt: 0.5 }} key={index} alignItems='flex-end'>
                          <Grid item md={6.1} sx={{ display: { xs: 'none', md: 'block' } }}></Grid>
                          <Grid item xs={12} md={5.9} justifyContent='flex-end'>
                            <Stack direction='row' spacing={11} justifyContent='end'>
                              <FormControl fullWidth>
                                <Controller
                                  name={`detailAttachment.${index2}.file.${index}`}
                                  control={control}
                                  defaultValue={''}
                                  rules={{
                                    required: 'This is required'
                                  }}
                                  render={({ field }) => (
                                    <>
                                      <input
                                        defaultValue={''}
                                        id='files'
                                        style={{
                                          border: '1px solid #ccc',
                                          padding: '8px 12px',
                                          cursor: 'pointer',
                                          borderRadius: '8px'
                                        }}
                                        type='file'
                                        onChange={e => {
                                          field.onChange(e.target.files)
                                          setValue(`detailAttachment`, watchAllFields.detailAttachment)
                                        }}
                                      />
                                    </>
                                  )}
                                />
                                {errors?.detailAttachment?.[index2]?.file?.[index] && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {watchAllFields.detailAttachment[index2]?.file[index] !== ''
                                      ? ''
                                      : 'This is required'}
                                  </FormHelperText>
                                )}
                              </FormControl>
                              {index + 1 === arr.length ? (
                                <ButtonDeleteRowFile onClick={() => handleRemoveRowFile(index2, index)} />
                              ) : item === '' ? (
                                <ButtonDeleteRowFile onClick={() => handleRemoveRowFile(index2, index)} />
                              ) : null}
                            </Stack>
                          </Grid>
                        </Grid>
                      ))}
                  <Grid item xs={12} alignItems='flex-end' sx={{ mt: 5 }}>
                    <Stack direction='row' justifyContent='end'>
                      <ButtonAdd
                        index={index2}
                        isDisabled={
                          !watchAllFields.detailAttachment[index2]?.file
                            ? false
                            : watchAllFields.detailAttachment?.[index2]?.file &&
                              watchAllFields.detailAttachment?.[index2]?.file.includes('')
                            ? true
                            : false
                        }
                      />
                    </Stack>
                  </Grid>
                </Grid>
              ))
            : null}
          <Divider />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row-reverse',
              marginTop: 5
            }}
          >
            <Button
              size='large'
              variant='contained'
              onClick={validateModal ? toggleModalUpdate : handleSubmit(onSubmit)}
              disabled={!validateSubmit}
            >
              {dataHeaderStore.ms_status_ == '3' ? 'Submit' : 'Save'}
            </Button>
          </Box>
          <Modal
            openModal={modalUpdate}
            title={'Update Attachment'}
            subtitle={'are you sure want to update this attachment?'}
            toggle={toggleModalUpdate}
            titleButton={'Update'}
            titleBackButton={'Back'}
            onSubmit={handleSubmit(onSubmit)}
          />
        </form>
        <Modal
          isLoading={isLoading}
          openModal={modalDelete}
          title={'Delete File'}
          subtitle={'are you sure want to delete this file?'}
          toggle={toggleModalDelete}
          onSubmit={deleteFile}
          titleButton={'Delete'}
          titleBackButton={'Back'}
        />
      </>
    )
  }, [
    ButtonAdd,
    ButtonDownload,
    control,
    dataDetail?.masterBranch?.result,
    dataDetail?.masterCoa,
    dataHeaderStore.ms_status_,
    deleteFile,
    errors?.detailAttachment,
    handleRemoveRowFile,
    handleSubmit,
    isLoading,
    modalDelete,
    modalUpdate,
    newDataAttachment,
    onSubmit,
    setValue,
    toggleModalDelete,
    toggleModalUpdate,
    validateModal,
    validateSubmit,
    watchAllFields.detailAttachment
  ])

  return renderMain
}

export default TabAttachment
