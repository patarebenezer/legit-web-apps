import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import {
  TabHeaderEdit,
  TabAttachmentEdit,
  TabDetailEdit,
  TabHistory,
  Ribbon,
  Modal,
  ButtonStatus,
  ModalReject
} from 'src/components'
import { CircularProgress, Box, Typography, Card, CardContent, Tab, Tabs, Grid } from '@mui/material'
import { IFormValuesHeader, IFormParamsUser } from 'src/types'
import { useUpdateHeader, useGetAllDataById, useSaveDetail, useUpdateNotes, useSaveAttachment } from 'src/hooks'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { CoreDisbursementActions } from '../../index'

type IProps = {
  id: number
}

interface TabPanelProps {
  children?: React.ReactNode
  index?: number
  value: number
}

const MainPage: FC<IProps> = (props: any) => {
  const { id } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const userData: IFormParamsUser = useAppSelector((state: any) => state?.auth?.userData)
  const dataHeaderStore: IFormValuesHeader = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const [value, setValue] = useState<number>(0)
  const [successUpdateHeader, setSuccessUpdateHeader] = useState<boolean>(false)
  const [openModalReject, setOpenModalReject] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [openModalApprove, setOpenModalApprove] = useState<boolean>(false)

  const updateHeader = useUpdateHeader()
  const updateNotes = useUpdateNotes()
  const mutationDetail = useSaveDetail()
  const mutationAttachment = useSaveAttachment()
  const { data: allData, refetch } = useGetAllDataById(id)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }
  const toggleModalNonActive = useCallback(() => {
    setSuccessUpdateHeader(!successUpdateHeader)
  }, [successUpdateHeader])

  const toggleModalReject = useCallback(() => {
    setOpenModalReject(!openModalReject)
  }, [openModalReject])

  const toggleModalApprove = useCallback(() => {
    setOpenModalApprove(!openModalApprove)
  }, [openModalApprove])

  useEffect(() => {
    refetch()
    if (allData) {
      if (allData.header?.length === 0 && successUpdateHeader === false) {
        router.push(`/disbursement`)
      } else if (allData?.header) {
        dispatch(
          CoreDisbursementActions.setDataHeader({
            id: allData?.header[0].id,
            ms_status_: allData?.header[0].status_id
          })
        )
      }
    }
  }, [allData])

  //event submit data
  const onSubmitHeader = useCallback(
    (val: IFormValuesHeader) => {
      setIsLoading(true)
      try {
        val.user = {
          username: userData.username,
          userfullname: userData.username,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          role_id: userData.role_id
        }
        const paramsStatus = {
          id: dataHeaderStore.id,
          notes: '',
          user: val.user,
          ms_status_: 1
        }
        updateHeader.mutate(val, {
          onSuccess(data) {
            if (data && val.status === false) {
              toggleModalNonActive()
              setIsLoading(false)
            } else {
              setIsLoading(false)
              if (dataHeaderStore.ms_status_ == '3') {
                updateNotes.mutate(paramsStatus, {
                  onSuccess() {
                    refetch()
                    setIsLoading(false)
                  },
                  onError(err: any) {
                    console.log('err>>response>>submit>>>add', err)
                    setIsLoading(false)
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'error',
                        msg: err?.response?.data?.error?.message ?? 'Error Submit'
                      })
                    )
                  }
                })
              }
            }
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Update Header Successfully'
              })
            )
          },
          onError(err: any) {
            console.log('err>>response>>submit>>>add', err)
            setIsLoading(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.error?.message ?? 'Error Submit'
              })
            )
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      dataHeaderStore.id,
      dataHeaderStore.ms_status_,
      dispatch,
      refetch,
      toggleModalNonActive,
      updateHeader,
      updateNotes,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.username
    ]
  )

  const onSubmitDetail = useCallback(
    (val: any) => {
      setIsLoading(true)
      const updateDetail =
        val.listDetail[0] && val.listDetail[0].length !== 0 && val.updateDetail[0]
          ? val.listDetail[0].concat(val.updateDetail[0])
          : val.listDetail[0] && val.listDetail[0].length !== 0
          ? val.listDetail[0]
          : val.updateDetail[0]
      val.user = {
        username: userData.username,
        userfullname: userData.username,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id
      }
      const paramsStatus = {
        id: dataHeaderStore.id,
        notes: '',
        user: val.user,
        ms_status_: 1
      }
      mutationDetail.mutate(updateDetail, {
        onSuccess(data) {
          if (data.status === 200) {
            setIsLoading(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Update Detail Successfully'
              })
            )
            if (dataHeaderStore.ms_status_ == '3') {
              updateNotes.mutate(paramsStatus, {
                onSuccess() {
                  refetch()
                  setIsLoading(false)
                },
                onError(err: any) {
                  console.log('err>>response>>submit>>>add', err)
                  setIsLoading(false)
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'error',
                      msg: err?.response?.data?.error?.message ?? 'Error Submit'
                    })
                  )
                }
              })
            }
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit>>>add', err)
          setIsLoading(false)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      })
    },
    [
      dataHeaderStore.id,
      dataHeaderStore.ms_status_,
      dispatch,
      mutationDetail,
      refetch,
      updateNotes,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.username
    ]
  )

  const onSubmitAttachment = useCallback(
    (val: any) => {
      setIsLoading(true)
      const dataWithFile = val.detailAttachment.filter((item: any) => {
        return item.file
      })
      const idAttachment = dataWithFile.map((item: any) => {
        return item.id
      })
      const fileAttachment = dataWithFile.map((item: any) => {
        return item.file
      })
      const paramsAttachment = {
        header_id: id,
        username: userData.username,
        userfullname: userData.userfullname,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id,
        status: true,
        file: fileAttachment,
        file_group: 'attachment',
        detail_id: idAttachment
      }
      val.user = {
        username: userData.username,
        userfullname: userData.username,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id
      }
      const paramsStatus = {
        id: dataHeaderStore.id,
        notes: '',
        user: val.user,
        ms_status_: 1
      }
      mutationAttachment.mutate(
        {
          ...paramsAttachment
        },
        {
          onSuccess() {
            setIsLoading(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Update Attachment Successfully'
              })
            )
            if (dataHeaderStore.ms_status_ == '3') {
              updateNotes.mutate(paramsStatus, {
                onSuccess() {
                  refetch()
                  setIsLoading(false)
                },
                onError(err: any) {
                  console.log('err>>response>>submit>>>add', err)
                  setIsLoading(false)
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'error',
                      msg: err?.response?.data?.error?.message ?? 'Error Submit'
                    })
                  )
                }
              })
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit>>>add', err)
            setIsLoading(false)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.error?.message ?? 'Error Submit'
              })
            )
          }
        }
      )
    },
    [
      dataHeaderStore.id,
      dataHeaderStore.ms_status_,
      dispatch,
      id,
      mutationAttachment,
      refetch,
      updateNotes,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.userfullname,
      userData.username
    ]
  )

  const onSubmitRejected = useCallback(
    (val: any) => {
      setIsLoading(true)
      val.user = {
        username: userData.username,
        userfullname: userData.username,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id
      }
      const paramsRejectedNotes = {
        id: dataHeaderStore.id,
        notes: val.notes,
        user: val.user,
        ms_status_: 3
      }
      updateNotes.mutate(paramsRejectedNotes, {
        onSuccess() {
          toggleModalReject()
          refetch()
          setIsLoading(false)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Header Has Been Rejected'
            })
          )
        },
        onError(err: any) {
          console.log('err>>response>>submit>>>add', err)
          setIsLoading(false)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      })
    },
    [
      dataHeaderStore.id,
      dispatch,
      refetch,
      toggleModalReject,
      updateNotes,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.username
    ]
  )

  const onSubmitApprove = useCallback(
    (val: any) => {
      setIsLoading(true)
      val.user = {
        username: userData.username,
        userfullname: userData.username,
        useremail: userData.useremail,
        dept_code: userData.dept_code,
        role_id: userData.role_id
      }
      const paramsApprove = {
        id: dataHeaderStore.id,
        notes: '',
        user: val.user,
        ms_status_: 2
      }
      updateNotes.mutate(paramsApprove, {
        onSuccess() {
          refetch()
          setIsLoading(false)
          toggleModalApprove()
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Header Has Been Approved'
            })
          )
        },
        onError(err: any) {
          console.log('err>>response>>submit>>>add', err)
          setIsLoading(false)
          toggleModalApprove()
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.error?.message ?? 'Error Submit'
            })
          )
        }
      })
    },
    [
      dataHeaderStore.id,
      dispatch,
      refetch,
      toggleModalApprove,
      updateNotes,
      userData.dept_code,
      userData.role_id,
      userData.useremail,
      userData.username
    ]
  )

  function PropsTab(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    }
  }

  function TabPanel(props: TabPanelProps) {
    const { children, value, index } = props

    return (
      <div
        role='tabpanel'
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
      >
        {value === index && <div>{children}</div>}
      </div>
    )
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ position: 'relative' }}>
          {allData && dataHeaderStore.ms_status_ != '1' && dataHeaderStore.ms_status_ == '2' ? (
            <Ribbon isApproved title='approved' />
          ) : allData && dataHeaderStore.ms_status_ != '1' ? (
            <Ribbon title='rejected' />
          ) : null}
          <Tabs value={value} onChange={handleChange}>
            <Tab label='Header Information' {...PropsTab(0)} />
            <Tab label='Detail Information' {...PropsTab(1)} />
            <Tab label='Attachment List' {...PropsTab(2)} />
            <Tab label='History List' {...PropsTab(3)} />
          </Tabs>
          <>
            <TabPanel value={value} index={0}>
              <CardContent>
                {dataHeaderStore.id && !isLoading ? (
                  <>
                    <Grid container spacing={5} sx={{ mb: 5 }}>
                      {userData.role_id === 'R002' || userData.role_id === 'R003' ? (
                        <Grid item xs={12}>
                          {dataHeaderStore.ms_status_ == '1' ? (
                            <ButtonStatus Rejected={toggleModalReject} Approved={toggleModalApprove} />
                          ) : dataHeaderStore.ms_status_ == '2' ? (
                            <ButtonStatus isApproved Rejected={toggleModalReject} />
                          ) : (
                            <ButtonStatus isRejected Approved={toggleModalApprove} />
                          )}
                        </Grid>
                      ) : null}
                    </Grid>
                    <TabHeaderEdit setFormData={(val: IFormValuesHeader) => onSubmitHeader(val)} />
                  </>
                ) : (
                  <Box sx={{ position: 'relative', height: '200px' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        zIndex: '2'
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  </Box>
                )}
              </CardContent>
            </TabPanel>
            <TabPanel value={value} index={1}>
              <CardContent>
                {allData && !isLoading ? (
                  <TabDetailEdit setFormData={(val: any) => onSubmitDetail(val)} />
                ) : (
                  <Box sx={{ position: 'relative', height: '400px' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        zIndex: '2'
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  </Box>
                )}
              </CardContent>
            </TabPanel>
            <TabPanel value={value} index={2}>
              <CardContent>
                {allData && !isLoading ? (
                  <TabAttachmentEdit setFormData={(val: any) => onSubmitAttachment(val)} />
                ) : (
                  <Box sx={{ position: 'relative', height: '200px' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        zIndex: '2'
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  </Box>
                )}
              </CardContent>
            </TabPanel>
            <TabPanel value={value} index={3}>
              <CardContent>
                {allData ? (
                  <>
                    <Grid>
                      <Typography variant='h6'>Table History Disbursement</Typography>
                    </Grid>
                    <TabHistory />
                  </>
                ) : (
                  <Box sx={{ position: 'relative', height: '200px' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        zIndex: '2'
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  </Box>
                )}
              </CardContent>
            </TabPanel>
          </>
        </Card>
        <Modal
          openModal={successUpdateHeader}
          title={'Success'}
          subtitle={'header has been non-active'}
          onSubmit={() => router.push(`/disbursement`)}
          titleButton={'Back To Disbursement List'}
          isSuccess
        />
        <Modal
          isLoading={isLoading}
          openModal={openModalApprove}
          title={'Approve Header'}
          subtitle={'are you sure want to approve this header?'}
          toggle={toggleModalApprove}
          onSubmit={onSubmitApprove}
          titleButton={'Yes'}
          titleBackButton={'No'}
        />
        <ModalReject
          openModal={openModalReject}
          toggle={toggleModalReject}
          setFormData={(val: any) => onSubmitRejected(val)}
        />
      </>
    )
  }, [
    allData,
    dataHeaderStore.ms_status_,
    dataHeaderStore.id,
    value,
    userData.role_id,
    toggleModalReject,
    toggleModalApprove,
    isLoading,
    successUpdateHeader,
    openModalApprove,
    onSubmitApprove,
    openModalReject,
    onSubmitHeader,
    onSubmitDetail,
    onSubmitAttachment,
    router,
    onSubmitRejected
  ])

  return RenderMain
}

export default MainPage
