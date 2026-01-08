import { FC, useCallback, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { TabHeaderAdd, TabDetailAdd, TabAttachmentAdd } from 'src/components'
import {
  IFormValuesHeader,
  IFormValuesDetailSubmit,
  IEditFormAttachment,
  IListSaveDetail,
  IListSaveAttachment
} from 'src/types'
import { useAddHeader, useSaveDetail, useSaveAttachment, useDeleteHeader } from 'src/hooks'
import { Card, CardContent, Tab } from '@mui/material'
import { TabPanel, TabContext, TabList } from '@mui/lab'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { CoreDisbursementActions } from '../../index'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationHeader = useAddHeader()
  const mutationDetail = useSaveDetail()
  const mutationAttachment = useSaveAttachment()
  const deleteHeader = useDeleteHeader()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataHeader = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const dataDetail = useAppSelector((state: any) => state?.disbursement?.dataDetail)
  const [value, setValue] = useState<string>('header-information')
  const [isLoading, setLoading] = useState<boolean>(false)

  const handleTabsChange = (newValue: string) => {
    setValue(newValue)
  }

  //event submit data
  const onSubmitHeader = useCallback(
    (val: IFormValuesHeader) => {
      try {
        val.user = {
          username: userData.username,
          userfullname: userData.userfullname,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          role_id: userData.role_id
        }
        val.ms_status_ = '1'
        val.status = true
        handleTabsChange('detail-information')
        dispatch(CoreDisbursementActions.setDataHeader(val))
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch]
  )

  const onSubmitDetail = useCallback(
    (val: IFormValuesDetailSubmit) => {
      handleTabsChange('attachment-list')
      dispatch(CoreDisbursementActions.setDataDetail(val))
    },
    [dispatch]
  )

  const onSubmitAttachment = useCallback(
    (val: IEditFormAttachment) => {
      setLoading(true)
      const arrayFile = val.detailAttachment.map((item: any) => {
        return item.file
      })
      const totalAmountDetail: number = dataDetail?.listDetail
        ?.map((item: any) => item.amount)
        .reduce((prev: any, curr: any) => {
          return parseInt(prev) + parseInt(curr)
        })
      const newHeader: IFormValuesHeader = { ...dataHeader, total_amount: totalAmountDetail }
      if (dataHeader) {
        mutationHeader.mutate(
          {
            ...newHeader
          },
          {
            onSuccess(data) {
              if (data.status === 200) {
                const id = data?.data?.statusCode

                const arrayDetail: IListSaveDetail[] = dataDetail.listDetail.map((item: any) => ({
                  ...item,
                  header_id_: id,
                  id: 0,
                  user: {
                    username: userData.username,
                    userfullname: userData.userfullname,
                    useremail: userData.useremail,
                    dept_code: userData.dept_code,
                    role_id: userData.role_id
                  }
                }))
                mutationDetail.mutate([...arrayDetail], {
                  onSuccess(data) {
                    if (data.status === 200) {
                      const detailData = data?.data
                      const paramsAttachment: IListSaveAttachment = {
                        header_id: id,
                        username: userData.username,
                        userfullname: userData.userfullname,
                        useremail: userData.useremail,
                        dept_code: userData.dept_code,
                        status: true,
                        file: arrayFile,
                        file_group: 'attachment',
                        detail_id: detailData.result.map((item: any) => {
                          return item.id
                        })
                      }
                      mutationAttachment.mutate(
                        {
                          ...paramsAttachment
                        },
                        {
                          onSuccess(data) {
                            const string = window.location.pathname.split('/')[3]
                            if (data?.status === 200) {
                              dispatch(CoreDisbursementActions.resetData({}))
                              setLoading(false)
                              router.push(`/disbursement`)
                            } else if (!string) {
                              setLoading(false)
                            } else {
                              deleteHeader.mutate({
                                id: id
                              })
                            }
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'success',
                                msg: 'Add Header Successfully'
                              })
                            )
                          },
                          onError(err: any) {
                            console.log('err>>response>>submit>>>add', err)
                            setLoading(false)
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'error',
                                msg: err?.response?.data?.error?.message ?? 'Error Submit'
                              })
                            )
                          }
                        }
                      )
                    } else {
                      deleteHeader.mutate({
                        id: id
                      })
                    }
                  },
                  onError(err: any) {
                    setLoading(false)
                    console.log('err>>response>>submit>>>add', err)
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
              setLoading(false)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.error?.message ?? 'Error Submit'
                })
              )
            }
          }
        )
      }
    },
    [
      userData.username,
      userData.userfullname,
      userData.useremail,
      userData.dept_code,
      dataHeader,
      mutationHeader,
      dataDetail.listDetail,
      mutationDetail,
      mutationAttachment,
      dispatch,
      router
    ]
  )

  const actionBackButton = useCallback((val: any) => {
    handleTabsChange(val)
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <TabContext value={value}>
            <TabList
              variant='scrollable'
              scrollButtons={false}
              sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
            >
              <Tab sx={{ cursor: 'default', p: 4 }} value='header-information' label='Header Information' />
              <Tab sx={{ cursor: 'default', p: 4 }} value='detail-information' label='Detail Information' />
              <Tab sx={{ cursor: 'default', p: 4 }} value='attachment-list' label='Attachment List' />
            </TabList>
            <TabPanel value='header-information'>
              <CardContent>
                <TabHeaderAdd setFormData={(val: IFormValuesHeader) => onSubmitHeader(val)} />
              </CardContent>
            </TabPanel>

            <TabPanel value='detail-information'>
              <CardContent>
                <TabDetailAdd
                  setFormData={(val: IFormValuesDetailSubmit) => onSubmitDetail(val)}
                  actionBack={(e: any) => actionBackButton(e)}
                />
              </CardContent>
            </TabPanel>

            <TabPanel value='attachment-list'>
              <CardContent>
                <TabAttachmentAdd
                  setFormData={(val: IEditFormAttachment) => onSubmitAttachment(val)}
                  actionBack={(e: any) => actionBackButton(e)}
                  isLoading={isLoading}
                />
              </CardContent>
            </TabPanel>
          </TabContext>
        </Card>
      </>
    )
  }, [value, isLoading, onSubmitHeader, actionBackButton, onSubmitDetail, onSubmitAttachment])

  return RenderMain
}

export default MainPage
