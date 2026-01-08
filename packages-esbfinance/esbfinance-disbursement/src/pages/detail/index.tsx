import { FC, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { TabShowHeader, TabShowDetail, TabShowAttachment, TabHistory, Ribbon } from 'src/components'
import { useGetAllDataById } from 'src/hooks'
import { Card, CardContent, Tab, Tabs, Box, CircularProgress, Typography, Grid } from '@mui/material'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import { CoreDisbursementActions } from '../../index'
import moment from 'moment'

type IProps = {
  id: number
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

const MainPage: FC<IProps> = (props: any) => {
  const { id } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)

  const [value, setValue] = useState<number>(0)

  const { data: allData, refetch } = useGetAllDataById(id)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }
  useEffect(() => {
    refetch()
    if (allData) {
      if (allData?.header) {
        const doc_date = allData?.header?.[0].doc_date
        dispatch(
          CoreDisbursementActions.setDataHeader({
            id: allData?.header[0].id,
            ms_branch_: allData?.header[0].branch_id,
            ms_disbursement_type_: allData?.header[0].type_id,
            doc_date: moment(doc_date).format('YYYY-MM-DD'),
            payment_method: allData?.header[0].payment_method,
            additional_information: allData?.header[0].additional_information,
            total_amount: allData?.header[0].total_amount,
            ms_status_: allData?.header[0].status_id,
            status: allData?.header[0].status
          })
        )
        if (allData?.detail && allData?.attachment) {
          const newArray = allData.detail.map((item: any) => {
            return {
              amount: item.amount,
              ms_branch_branch_id: item.branch_id,
              header_id_: item.header_id,
              id: item.id,
              cost_center_id_: item.costcenter_id,
              description: item.description,
              status: item.status,
              coa_id_: item.coa_id,
              jenis_pengeluaran_id: item.jenis_pengeluaran_id,
              file: allData?.attachment.filter((value: any) => {
                return value.detail_id === item.id
              })
            }
          })
          const arrayDetail = newArray.filter((item: any) => {
            return item.status === true
          })
          dispatch(CoreDisbursementActions.setDataDetail({ listDetail: arrayDetail }))
        } else if (allData?.detail) {
          const newArray = allData.detail.map((item: any) => {
            return {
              amount: item.amount,
              ms_branch_branch_id: item.branch_id,
              header_id_: item.header_id,
              id: item.id,
              cost_center_id_: item.costcenter_id,
              description: item.description,
              status: item.status,
              coa_id_: item.coa_id
            }
          })
          const arrayDetail = newArray.filter((item: any) => {
            return item.status === true
          })
          dispatch(CoreDisbursementActions.setDataDetail({ listDetail: arrayDetail }))
        }
      }
    }
  }, [allData, dispatch, router])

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
          {dataHeaderStore.id ? <Ribbon isApproved title='approved' /> : null}
          <Tabs value={value} onChange={handleChange}>
            <Tab label='Header Information' {...PropsTab(0)} />
            <Tab label='Detail Information' {...PropsTab(1)} />
            <Tab label='Attachment List' {...PropsTab(2)} />
            <Tab label='History List' {...PropsTab(3)} />
          </Tabs>
          <TabPanel value={value} index={0}>
            <CardContent>
              {dataHeaderStore.id ? (
                <TabShowHeader />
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
              <TabShowDetail />
            </CardContent>
          </TabPanel>
          <TabPanel value={value} index={2}>
            <CardContent>
              <TabShowAttachment />
            </CardContent>
          </TabPanel>
          <TabPanel value={value} index={3}>
            <CardContent>
              <Grid>
                <Typography variant='h6'>Table History Disbursement</Typography>
              </Grid>
              <TabHistory />
            </CardContent>
          </TabPanel>
        </Card>
      </>
    )
  }, [dataHeaderStore, value, dataDetailStore.attachment, allData])

  return RenderMain
}

export default MainPage
