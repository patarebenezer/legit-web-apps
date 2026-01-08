import { useCallback, useEffect, useMemo, useState } from 'react'
import { Autocomplete, Button, Dialog, DialogContent, Grid, TextField, Typography, FormControl } from '@mui/material'
import { Controller } from 'react-hook-form'
import { LoadingButton } from '@mui/lab'
import { get, useForm } from 'react-hook-form'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { Save, Clear } from '@mui/icons-material'
import { useRouter } from 'next/router'
import * as Utils from '@prpo/utils'
import { sum } from 'lodash'

interface IProps {
  setFormData: (_val: any) => void
  openModal: boolean
  isReset: boolean
  toggle?: () => void
  actionSelect?: () => void
  itemSelect: any
  listDataApprover: any
  listDataPic: any
  listType: any
  btnSendApproval: boolean
}

export function ModalFormApproval(props: IProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const {
    openModal,
    toggle,
    actionSelect,
    itemSelect,
    setFormData,
    listDataApprover,
    btnSendApproval,
    isReset,
    listDataPic,
    listType
  } = props

  const [id, setId] = useState<number[]>([])
  const [isExist, setIsExist] = useState<boolean>(false)
  const [reRender, setReRender] = useState<string>('')
  const [rfqType, setRfqType] = useState<string>('')
  const [listAttachment, setListAttachment] = useState<number[]>([1])

  const [listLoadAttachment, setListLoadAttachment] = useState<any>([])
  const dataApprover = listDataApprover.map((object: any) => object.user_fullname)
  const dataPic = listDataPic.map((object: any) => object.pic_name)

  const {
    control,
    getValues,
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors }
  } = useForm<any>({
    defaultValues: {
      rfq_type: 'Budgeted',
      approver: [{ name: '', status: '', email: '' }]
    }
  })
  const watchApproverFields = watch().approver
  const watchAllFields = watch()

  const loadExist = useCallback(() => {
    Utils.HttpClient.get(
      `/api/rfq/GetRFQApprovalInitiateData?rfq_num=${router.query.rfqId}&site_code=${userData.user_whse.default_site_code}`
    )
      .then((response: any) => {
        setIsExist(true)
        const data = response.data.result

        let tempDataApprovel: any = []
        data.list_approver.map((val: any) => {
          tempDataApprovel.push({
            name: val.approver_name,
            email: val.approver_email,
            status: val.rfq_approver_status_desc
          })
        })

        let tempAttachment: any = []
        let tempDataAttachment: any = []
        data.list_attachment.map((val: any, idx: number) => {
          tempAttachment.push(idx + 1)
          tempDataAttachment.push({
            id: val.id,
            name: val.filename
          })
        })

        setListLoadAttachment(tempDataAttachment)
        setValue('rfq_type', data.rfq_type_desc)
        setValue('approver', tempDataApprovel)
        setValue(`requestor_pic`, data.pic_name)
        setValue(`requestor_email`, data.pic_email)
        setRfqType(data.rfq_type_desc)
      })
      .catch((err: any) => {
        console.log('error', err)
      })
  }, [router.query.rfqId, setValue, userData.user_whse.default_site_code])

  useEffect(() => {
    reset({
      rfq_type: 'Budgeted',
      approver: [{ name: '', status: '', email: '' }]
    })
    setListAttachment([1])
    setListLoadAttachment([])
    setId([])

    if (listType[0]?.dropdown_name?.includes('Load')) {
      loadExist()
      setValue('rfq_form', listType[0].dropdown_name)
    } else {
      if (isReset) {
        reset({
          rfq_type: 'Budgeted',
          approver: [{ name: '', status: '', email: '' }]
        })
      }
      setIsExist(false)
      setRfqType('Budgeted')
      setValue('rfq_form', listType[0]?.dropdown_name)
    }
  }, [reset, isReset, setListAttachment, listType, setValue, loadExist])

  const CreateNewData = useCallback(() => {
    setIsExist(false)
    setListAttachment([1])
    setValue('rfq_type', 'Budgeted')
    setValue('approver', [{ name: '', status: '', email: '' }])
    setValue('attachment', [])
    setValue(`requestor_email`, '')
    setRfqType('Budgeted')
  }, [setIsExist, setValue])

  const onSubmit = useCallback(
    (data: any) => {
      let tempApprover: any = []
      let tempAttachment: any = []
      data.approver.map((e: any) => {
        if (e.email !== '') {
          let obj = listDataApprover.find((o: any) => o.user_fullname === e.name)
          tempApprover.push({
            email: e.email,
            name: e.name,
            status: e.status,
            data: {
              user_id: obj?.user_id,
              username: obj?.user_name,
              userfullname: obj?.user_fullname,
              useremail: obj?.user_email,
              user_role: obj?.user_role,
              user_position: obj?.user_position
            }
          })
        }
      })

      data.attachment.map((e: any, idx: any) => {
        if (e[0]) {
          idx > 0 && tempAttachment.push(e)
        }
      })

      tempApprover = tempApprover.filter((item: any) => {
        return item.name !== '' && item.email !== undefined
      })

      const listFileAttachment = data.attachment
        ?.filter((e: any, idx: any) => listAttachment?.indexOf(idx) !== -1)
        ?.map((e: any) => e)

      data.approver = tempApprover
      data.attachment = listFileAttachment
      data.rfq_type = rfqType

      const attachmentTotalSize: number[] = listFileAttachment?.map((e: any) => e[0]?.size)

      const maxAllowedSize: number = 25 * 1000 * 1000
      if (sum(attachmentTotalSize) > maxAllowedSize) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'File size exceeds the maximum allowed size (25mb).'
          })
        )
      } else {
        setFormData(data)
      }
    },
    [dispatch, listAttachment, listDataApprover, setFormData, rfqType]
  )

  const handleDeleteAttachment = useCallback(
    (numberId: number) => {
      let numberID: number[] = []
      const temp = listLoadAttachment.filter((e: any) => {
        return e.id != numberId
      })
      setListLoadAttachment(temp)
      setId(numberID)
      setValue('arrayId', [...id, numberId])
      numberID.push(...id, numberId)
      reset(getValues())
    },
    [getValues, id, listLoadAttachment, reset, setValue]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth={'md'}>
          <Grid>
            <DialogContent>
              {
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Grid item xs={12}>
                    <Typography variant='h5'>FORM APPROVAL RFQ - {router.query.rfq}</Typography>

                    <Typography sx={{ my: 2 }}>Form RFQ Approval</Typography>
                    <Grid item xs={12} md={4}>
                      <>
                        <Autocomplete
                          id='rfq_vendor_selection_form_rfq_approval'
                          disableClearable
                          options={listType.map((value: any) => value.dropdown_name)}
                          defaultValue={listType[0]?.dropdown_name}
                          onChange={(e: any) => {
                            setValue('rfq_form', e.target.textContent)
                            if (e.target.textContent.includes('Load')) {
                              loadExist()
                            } else {
                              CreateNewData()
                            }
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('rfq_form')}
                              className='form-control'
                              size='small'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'rfq_form.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </>
                    </Grid>
                    <Typography sx={{ my: 2 }}>Budgeted / Non Budgeted</Typography>
                    <Grid item xs={12} md={3}>
                      <>
                        <Autocomplete
                          id='rfq_vendor_selection_rfq_type'
                          disableClearable
                          options={['Budgeted', 'Non Budgeted']}
                          value={rfqType}
                          disabled={isExist}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('rfq_type')}
                              onBlur={(e: any) => setRfqType(e.target.value)}
                              className='form-control'
                              size='small'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              error={get(errors, 'rfq_type.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </>
                    </Grid>
                    <Typography sx={{ my: 2 }}>Requestor</Typography>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={3}>
                        <>
                          <TextField
                            id='rfq_vendor_selection_requestor_name'
                            type='text'
                            size='small'
                            value={userData.user_name}
                            disabled
                            fullWidth
                            color='primary'
                            {...register('requestor_name')}
                            error={get(errors, 'requestor_name.message', '') === '' ? false : true}
                          />
                        </>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <>
                          {isExist ? (
                            <TextField
                              id='rfq_vendor_selection_requestor_pic'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              color='primary'
                              {...register(`requestor_pic`)}
                              error={get(errors, `requestor_pic.message`, '') === '' ? false : true}
                            />
                          ) : (
                            <Autocomplete
                              id='rfq_vendor_selection_requestor_pic'
                              disableClearable
                              options={dataPic}
                              onChange={(e: any) => {
                                let obj = listDataPic.find((o: any) => o.pic_name === e.target.textContent).pic_email
                                setValue(`requestor_email`, obj)
                                setValue(`requestor_pic`, e.target.textContent)
                              }}
                              disabled={isExist}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  {...register(`requestor_pic`, { required: 'This is required' })}
                                  className='form-control'
                                  size='small'
                                  color='primary'
                                  InputLabelProps={{ shrink: true }}
                                  error={
                                    get(errors, `requestor_pic.message`, '') === '' ||
                                    (get(errors, `requestor_pic.message`, '') !== '' &&
                                      watchAllFields.requestor_pic !== '')
                                      ? false
                                      : true
                                  }
                                />
                              )}
                            />
                          )}
                        </>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <>
                          <TextField
                            id='rfq_vendor_selection_requestor_email'
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            color='primary'
                            {...register('requestor_email')}
                            error={get(errors, 'requestor_email.message', '') === '' ? false : true}
                          />
                        </>
                      </Grid>
                    </Grid>
                    <Typography sx={{ my: 2 }}>List Approver</Typography>
                    {watchApproverFields.map((index: any, idx: any) => (
                      <Grid container spacing={2} key={idx} sx={{ mb: 2 }}>
                        <Grid item sx={{ width: watchApproverFields.length < 10 ? 45 : 53 }}>
                          <TextField type='text' value={idx + 1} size='small' disabled />
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <>
                            {isExist ? (
                              <TextField
                                type='text'
                                size='small'
                                disabled
                                fullWidth
                                color='primary'
                                {...register(`approver.${idx}.name`)}
                                error={get(errors, `approver.${idx}.name.message`, '') === '' ? false : true}
                              />
                            ) : (
                              <Autocomplete
                                id='rfq_vendor_selection_approver'
                                disableClearable
                                key={reRender}
                                defaultValue={watchApproverFields[idx].name}
                                options={dataApprover}
                                disabled={isExist}
                                getOptionDisabled={option => {
                                  if (watchApproverFields.some((e: any) => e.name === option)) {
                                    return true
                                  }
                                  return false
                                }}
                                onChange={(e: any) => {
                                  let obj = listDataApprover.find(
                                    (o: any) => o.user_fullname === e.target.textContent
                                  ).user_email
                                  setValue(`approver.${idx}.email`, obj)
                                  setValue(`approver.${idx}.name`, e.target.textContent)
                                }}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    {...register(`approver.${idx}.name`, { required: 'This is required' })}
                                    className='form-control'
                                    size='small'
                                    color='primary'
                                    InputLabelProps={{ shrink: true }}
                                    error={
                                      get(errors, `approver.${idx}.name.message`, '') === '' ||
                                      (get(errors, `approver.${idx}.name.message`, '') !== '' &&
                                        watchAllFields.approver[idx] &&
                                        watchAllFields.approver[idx].name !== '')
                                        ? false
                                        : true
                                    }
                                  />
                                )}
                              />
                            )}
                          </>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <FormControl fullWidth>
                            <Controller
                              name={`approver.${idx}.email`}
                              control={control}
                              render={({}) => (
                                <TextField
                                  id='rfq_vendor_selection_approver_email'
                                  type='text'
                                  size='small'
                                  disabled
                                  fullWidth
                                  value={watchAllFields.approver[idx] ? watchAllFields.approver[idx].email : `${idx}`}
                                  {...register(`approver.${idx}.email`)}
                                />
                              )}
                            />
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <>
                            {isExist ? (
                              <TextField
                                type='text'
                                size='small'
                                disabled
                                fullWidth
                                color='primary'
                                {...register(`approver.${idx}.status`)}
                                error={get(errors, `approver.${idx}.status.message`, '') === '' ? false : true}
                              />
                            ) : (
                              <Autocomplete
                                id='rfq_vendor_selection_approver_status'
                                disableClearable
                                key={reRender}
                                defaultValue={watchApproverFields[idx].status}
                                disabled={isExist}
                                options={['Need Approval', 'Approved on Document']}
                                onChange={(e: any) => {
                                  setValue(`approver.${idx}.status`, e.target.textContent)
                                }}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    {...register(`approver.${idx}.status`, { required: 'This is required' })}
                                    className='form-control'
                                    size='small'
                                    color='primary'
                                    InputLabelProps={{ shrink: true }}
                                    error={
                                      get(errors, `approver.${idx}.status.message`, '') === '' ||
                                      (get(errors, `approver.${idx}.status.message`, '') !== '' &&
                                        watchAllFields.approver[idx] &&
                                        watchAllFields.approver[idx].status !== '')
                                        ? false
                                        : true
                                    }
                                  />
                                )}
                              />
                            )}
                          </>
                        </Grid>
                        {watchApproverFields.length > 1 && !isExist && (
                          <Grid item xs={1}>
                            <Button
                              id='rfq_vendor_selection_approver_clear'
                              sx={{ minWidth: '50px !important', width: 50 }}
                              type='button'
                              variant='contained'
                              color='error'
                              size='medium'
                              onClick={() => {
                                setValue(
                                  'approver',
                                  watchApproverFields.filter((e: any, idx1: number) => idx1 !== idx)
                                )
                                setReRender(reRender === '' ? 'render' : '')
                                reset(getValues())
                              }}
                            >
                              <Clear />
                            </Button>
                          </Grid>
                        )}
                      </Grid>
                    ))}
                    {watchApproverFields.length < 10 && !isExist && (
                      <Grid item xs={12} md={3}>
                        <Button
                          id='rfq_vendor_selection_approver_add'
                          type='button'
                          variant='contained'
                          size='medium'
                          onClick={() => {
                            setValue('approver', [...watchApproverFields, `${watchApproverFields.length}`])
                            setReRender(reRender === '' ? 'render' : '')
                            reset(getValues())
                          }}
                        >
                          Add Approver
                        </Button>
                      </Grid>
                    )}
                    <Typography sx={{ my: 2 }}>Attachment</Typography>
                    {isExist &&
                      listLoadAttachment.map((item: any, index: number) => (
                        <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                          <Grid item xs={7}>
                            <TextField type='text' size='small' disabled value={item.name} fullWidth color='primary' />
                          </Grid>
                          <Grid item xs={1}>
                            <Button
                              id='rfq_vendor_selection_approver_clear'
                              sx={{ minWidth: '50px !important', width: 50 }}
                              type='button'
                              variant='contained'
                              color='error'
                              size='medium'
                              onClick={() => {
                                handleDeleteAttachment(item.id)
                                reset(getValues())
                              }}
                            >
                              <Clear />
                            </Button>
                          </Grid>
                        </Grid>
                      ))}
                    {listAttachment.map(index => (
                      <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                        <Grid item xs={7}>
                          <TextField
                            id='rfq_vendor_selection_attachment'
                            type='file'
                            size='small'
                            fullWidth
                            color='primary'
                            {...register(`attachment.${index}`)}
                            error={get(errors, `attachment.${index}.message`, '') === '' ? false : true}
                          />
                        </Grid>
                        {listAttachment.length > 1 && (
                          <Grid item xs={1}>
                            <Button
                              id='rfq_vendor_selection_attachment_clear'
                              sx={{ minWidth: '50px !important', width: 50 }}
                              type='button'
                              variant='contained'
                              color='error'
                              size='medium'
                              onClick={() => {
                                setListAttachment(current => current.filter(e => e !== index))
                                // console.log('index', index)
                                // const attach = watchAttachment.filter((e: any, idx: any) => idx !== index)
                                // setValue('attachment', attach)

                                // console.log('attach', attach)
                                // console.log('attach', attach)
                                // const tempAttachment = ['']
                                // tempAttachment.push(...attach)
                                // setValue('attachment', attach)
                              }}
                            >
                              <Clear />
                            </Button>
                          </Grid>
                        )}
                      </Grid>
                    ))}
                    <Grid item xs={12} md={3} mt={5}>
                      <Button
                        id='rfq_vendor_selection_attachment_add'
                        type='button'
                        variant='contained'
                        size='medium'
                        onClick={() => {
                          setListAttachment(current => [...current, listAttachment[listAttachment.length - 1] + 1])
                        }}
                      >
                        Add Attachment
                      </Button>
                    </Grid>
                  </Grid>
                  <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 5 }}>
                    <>
                      {!btnSendApproval ? (
                        <Button
                          id='rfq_vendor_selection_submit'
                          type='submit'
                          color='primary'
                          variant='contained'
                          size='medium'
                        >
                          Submit
                        </Button>
                      ) : (
                        <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                          Submit
                        </LoadingButton>
                      )}
                      <Button
                        id='rfq_vendor_selection_cancel'
                        type='button'
                        color='error'
                        variant='contained'
                        size='medium'
                        onClick={toggle}
                      >
                        Cancel
                      </Button>
                    </>
                  </Grid>
                </form>
              }
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    router.query.rfq,
    listType,
    isExist,
    userData.user_name,
    register,
    errors,
    dataPic,
    watchApproverFields,
    listLoadAttachment,
    listAttachment,
    btnSendApproval,
    setValue,
    loadExist,
    CreateNewData,
    listDataPic,
    watchAllFields.requestor_pic,
    watchAllFields.approver,
    reRender,
    dataApprover,
    control,
    listDataApprover,
    reset,
    getValues,
    handleDeleteAttachment,
    rfqType
  ])

  return renderMain
}

export default ModalFormApproval
