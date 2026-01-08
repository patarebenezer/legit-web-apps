import { useMemo, useEffect } from 'react'

import { Autocomplete, Box, Button, Grid, TextField } from '@mui/material'
import { useGetItemRfq } from 'src/hooks/rfqGenerate'
import { CoreAuthActions } from '@prpo/auth'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import moment from 'moment'

interface IProps {
  requisitionId?: any
  data: any
  setRfqId: (_val: any) => void
  setRfqDesc: any
  downloadRfq: () => void
  uploadRfq: () => void
  setRfqTemp: (_val: any) => void
  dataparams: any
  rfqStatus: string
}

export function RfqGenerateField(props: IProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { requisitionId, data, setRfqId, setRfqDesc, downloadRfq, uploadRfq, setRfqTemp, dataparams, rfqStatus } = props

  const { data: listRfq } = useGetItemRfq()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const { register } = useForm<any>({
    defaultValues: {
      purchReq: router.query.rfq,
      startingLine: '',
      processOptions: '',
      generateMethod: 'Item / Vendor Rank',
      rollupMethod: 'By Buyer / Refrence',
      preview: false,
      commit: false
    }
  })

  useEffect(() => {
    setRfqTemp(router.query.requisitionId)
  }, [router.query.requisitionId, router.query.rfq, setRfqTemp])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Box sx={{ paddingX: 5 }}>
          <form>
            <Grid container spacing={1} sx={{ mb: 4 }}>
              <Grid item xs={12} md={2}>
                <Autocomplete
                  disableClearable
                  sx={{ width: '100%', mb: 2 }}
                  limitTags={2}
                  id='rfq_lines_rfq_num'
                  value={setRfqDesc}
                  options={listRfq?.map((e: any) => e?.rfq_num_desc) || []}
                  onChange={(e: any, values: any) => {
                    const idRfq = listRfq?.find((o: any) => o?.rfq_num_desc === values)
                    setRfqId(idRfq?.rfq_num)
                    const indexOfRfqLine = dataMultiTab.findIndex((e: any) => {
                      return e.title.includes(`RFQ Line -`) && e.active === true
                    })
                    const indexOfRfqVendorSelection = dataMultiTab.findIndex((e: any, idx: number) => {
                      return e.title.includes(`RFQ Vendor Selection -`) && indexOfRfqLine + 1 === idx
                    })
                    const url = `/${router.locale}/rfq/generate/lines/${idRfq?.rfq_num}?rfq=${idRfq?.rfq_num_desc}`
                    if (
                      indexOfRfqLine !== -1 &&
                      indexOfRfqVendorSelection !== -1 &&
                      !dataMultiTab.some((e: any) => e.title === `RFQ Line - ${idRfq?.rfq_num_desc}`)
                    ) {
                      const tempTab = dataMultiTab.map((val: any) => {
                        return {
                          id: val.id,
                          title: val.title,
                          active: val.active,
                          link: val.link,
                          payload: val.payload
                        }
                      })
                      const payloadMultitab = [
                        ...tempTab.splice(0, indexOfRfqLine),
                        {
                          id: dataMultiTab[indexOfRfqLine].id,
                          title: `RFQ Line - ${idRfq?.rfq_num_desc}`,
                          active: true,
                          link: url,
                          payload: {}
                        },
                        ...tempTab.splice(indexOfRfqVendorSelection)
                      ]
                      dispatch(CoreAuthActions.authSetMultiTab(payloadMultitab))
                      router.push(url)
                    } else {
                      const tempTab = dataMultiTab.map((val: any) => {
                        return {
                          id: val.id,
                          title:
                            !dataMultiTab.some((e: any) => e.title === `RFQ Line - ${idRfq?.rfq_num_desc}`) &&
                            val.active === true &&
                            (val.title === 'RFQ Line' || val.title.includes('RFQ Line -'))
                              ? `RFQ Line - ${idRfq?.rfq_num_desc}`
                              : val.title,
                          active:
                            val.title === `RFQ Line - ${idRfq?.rfq_num_desc}`
                              ? true
                              : dataMultiTab.some((e: any) => e.title === `RFQ Line - ${idRfq?.rfq_num_desc}`) &&
                                val.active === true &&
                                (val.title === 'RFQ Line' || val.title.includes('RFQ Line -'))
                              ? false
                              : val.active,
                          link:
                            ((val.active === true && val.title === 'RFQ Line') ||
                              (val.active === true && val.title.includes('RFQ Line -'))) &&
                            !dataMultiTab.some((e: any) => e.title === `RFQ Line - ${idRfq?.rfq_num_desc}`)
                              ? url
                              : val.link,
                          payload:
                            (val.active === true &&
                              val.title === 'RFQ Line' &&
                              !dataMultiTab.some((e: any) => e.title === `RFQ Line - ${idRfq?.rfq_num_desc}`)) ||
                            (val.active === true && val.title.includes('RFQ Line -'))
                              ? {}
                              : val.payload
                        }
                      })
                      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                      router.push(url)
                    }
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='RFQ Num'
                      size='small'
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      label='RFQ Num'
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={2.5}>
                <TextField
                  id='rfq_lines_status'
                  label='Status'
                  type='text'
                  size='small'
                  value={data ? (data?.rfq_approval_status_desc === '' ? 'Open' : data?.rfq_approval_status_desc) : ''}
                  fullWidth
                  disabled
                  sx={{ mb: 2 }}
                  InputLabelProps={{
                    shrink: true
                  }}
                  placeholder='Status'
                  color='primary'
                  {...register('status')}
                />
              </Grid>
              <Grid item xs={12} md={2.25}>
                <TextField
                  id='rfq_lines_due_date'
                  label='Due Date'
                  type='date'
                  size='small'
                  sx={{ mb: 2 }}
                  value={data ? moment(data?.due_date).format('YYYY-MM-DD') : ''}
                  fullWidth
                  disabled
                  InputLabelProps={{
                    shrink: true
                  }}
                  placeholder='Due Date'
                  color='primary'
                  {...register('due_date')}
                />
              </Grid>
              <Grid item xs={12} md={1.75}>
                <Button
                  id='rfq_lines_select_vendor'
                  color='primary'
                  variant='contained'
                  disabled={router.query.rfq === undefined || rfqStatus !== 'Draft'}
                  sx={{ whiteSpace: 'nowrap' }}
                  fullWidth
                  type='button'
                  onClick={() => {
                    const url = `/rfq/vendor-selection/${requisitionId}?rfq=${router.query.rfq}`
                    let obj = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)
                    let objIndex = dataMultiTab?.findIndex((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)
                    let objExist = dataMultiTab?.find(
                      (o: any) => o?.title === `RFQ Vendor Selection - ${router.query.rfq}`
                    )

                    let maxId = Math.max.apply(
                      Math,
                      dataMultiTab.map((o: any) => o.id)
                    )
                    const tempTab = dataMultiTab.map((val: any) => {
                      return {
                        id: val.id,
                        title: val.title,
                        active: val.title !== `RFQ Vendor Selection - ${router.query.rfq}` ? false : true,
                        link: val.link,
                        payload: obj.title === val.title ? dataparams : val.payload
                      }
                    })
                    if (objExist === undefined) {
                      tempTab.splice(objIndex + 1, 0, {
                        id: maxId + 1,
                        title: `RFQ Vendor Selection - ${router.query.rfq}`,
                        link: url,
                        active: true,
                        payload: { parentRfqTitle: `RFQ Line - ${router.query.rfq}` }
                      })
                      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                    } else {
                      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                    }
                    router.push(url)
                  }}
                >
                  Select Vendor
                </Button>
              </Grid>
              <Grid item xs={12} md={1.75}>
                <Button
                  id='rfq_lines_download_rfq'
                  color='primary'
                  variant='contained'
                  disabled={
                    router.query.rfq === undefined ||
                    data?.rfq_approval_status_desc === 'Fully Approved' ||
                    data?.rfq_approval_status_desc === 'Approval in Progress' ||
                    rfqStatus !== 'Draft'
                  }
                  sx={{ whiteSpace: 'nowrap' }}
                  fullWidth
                  type='button'
                  onClick={downloadRfq}
                >
                  Download RFQ
                </Button>
              </Grid>
              <Grid item xs={12} md={1.75}>
                <Button
                  id='rfq_lines_upload_rfq'
                  color='primary'
                  variant='contained'
                  disabled={
                    router.query.rfq === undefined ||
                    data?.rfq_approval_status_desc === 'Fully Approved' ||
                    data?.rfq_approval_status_desc === 'Approval in Progress' ||
                    rfqStatus !== 'Draft'
                  }
                  sx={{ whiteSpace: 'nowrap' }}
                  fullWidth
                  type='button'
                  onClick={uploadRfq}
                >
                  Upload RFQ
                </Button>
              </Grid>
            </Grid>
          </form>
        </Box>
      </>
    )
  }, [
    setRfqDesc,
    listRfq,
    data,
    register,
    router,
    rfqStatus,
    downloadRfq,
    uploadRfq,
    setRfqId,
    dataMultiTab,
    dispatch,
    requisitionId,
    dataparams
  ])

  return RenderMain
}

export default RfqGenerateField
