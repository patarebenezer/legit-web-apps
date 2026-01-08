import { useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, FormControl, Grid, TextField } from '@mui/material'
import { useRouter } from 'next/router'

interface ListItem {
  rfqItem: any
  prHeadList: any
}

interface IProps {
  reqNumDesc: string
  rfqNumDesc: string
  listItem: ListItem
  btnPreview: boolean
  requisitionId?: string
  startLine: number
  endLine: number
  setFormData: (_val: any) => void
  setClearData: (_val: any) => void
  setRfqNumDesc: (_val: string) => void
  setReqNumDesc: (_val: string) => void
  setBtnPreview: (_val: boolean) => void
  searchReqId: (_val: any) => void
  setRfqNum: (_val: number) => void
  setStartLine: (_val: any) => void
  setEndLine: (_val: any) => void
  btnCommitAction: boolean
  valueSearchLine: string
}

export function RfqGenerateField(props: IProps) {
  const {
    btnPreview,
    reqNumDesc,
    rfqNumDesc,
    startLine,
    endLine,
    searchReqId,
    setRfqNum,
    setRfqNumDesc,
    setReqNumDesc,
    setBtnPreview,
    requisitionId,
    listItem,
    setStartLine,
    setEndLine,
    setClearData,
    valueSearchLine
  } = props

  const router = useRouter()
  const reqIdFromRouter = router.query?.requisitionId

  const reqId = requisitionId ? requisitionId : ''

  const [reqNum, setReqNum] = useState<number>(0)
  const filterReq = reqNumDesc !== '' ? reqNumDesc : reqId

  const listRfq = listItem?.rfqItem?.map((object: any) => object)
  const prHeadList = listItem?.prHeadList?.map((object: any) => object?.req_num_desc)
  const listPrLine = listItem?.prHeadList?.find((e: any) => e?.req_num_desc === filterReq)

  const listLineAction = listPrLine?.list_line?.length ? listPrLine?.list_line?.length : 0

  const [lineTo, setLineTo] = useState<number>(0)
  const [lineFrom, setLineFrom] = useState<number>(0)

  useEffect(() => {
    if (valueSearchLine !== '0' && reqNum === 0) {
      setReqNum(parseInt(valueSearchLine))
    }
  }, [reqNum, setRfqNum, valueSearchLine])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Box sx={{ paddingX: 10, pb: 10 }}>
          {/* Row 1 */}
          <Grid container spacing={5} sx={{ mb: 4 }}>
            <Grid item xs={4} md={3}>
              <FormControl fullWidth>
                <Autocomplete
                  sx={{ width: '100%' }}
                  limitTags={2}
                  // disablePortal
                  value={filterReq}
                  id='rfq_generate_req_num'
                  options={prHeadList || []}
                  // disabled={requisitionId !== undefined}
                  onChange={(e: any, values: any) => {
                    setBtnPreview(false)
                    const idPeHead = listItem?.prHeadList?.find((o: any) => o?.req_num_desc === values)
                    // searchReqId(idPeHead?.req_num)
                    setReqNum(idPeHead?.req_num)
                    searchReqId(idPeHead?.req_num ? idPeHead?.req_num : reqIdFromRouter)
                    setReqNumDesc(idPeHead?.req_num_desc)
                    setLineTo(0)
                    setLineFrom(0)
                    setStartLine(0)
                    setEndLine(0)
                    setClearData(false)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      // {...register('rfq_num')}
                      className='form-control'
                      placeholder='Req Num'
                      size='small'
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      label='Req Num'
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid item xs={4} md={3}>
              <FormControl fullWidth>
                <Autocomplete
                  sx={{ width: '100%' }}
                  limitTags={2}
                  value={rfqNumDesc}
                  // disablePortal
                  id='rfq_generate_rfq_num'
                  options={listRfq?.map((e: any) => e?.rfq_num_desc) || []}
                  onChange={(e: any, values: any) => {
                    setBtnPreview(false)
                    setClearData(false)
                    const idRfq = listRfq?.find((o: any) => o?.rfq_num_desc === values)
                    setRfqNumDesc(idRfq?.rfq_num_desc)
                    setRfqNum(idRfq?.rfq_num ? idRfq?.rfq_num : 0)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      // {...register('rfq_num')}
                      className='form-control'
                      placeholder='Add To RFQ'
                      size='small'
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      label='Add To RFQ'
                    />
                  )}
                />
              </FormControl>
            </Grid>
          </Grid>

          {/* Row 2 */}
          <Grid container spacing={5} sx={{ mb: 4 }}>
            {listPrLine?.starting_line ? (
              <Grid item xs={4} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    id='rfq_generate_line_from'
                    value={startLine !== 0 ? startLine : lineFrom === 0 ? listPrLine?.starting_line : lineFrom}
                    options={listPrLine?.list_line || []}
                    onChange={(e: any, values: any) => {
                      setBtnPreview(false)
                      setClearData(false)
                      setLineFrom(values)
                      setStartLine(values)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Starting Line'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='Starting Line'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            ) : (
              <Grid item xs={4} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    id='rfq_generate_line_from'
                    value={''}
                    options={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Starting Line'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='Starting Line'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            )}
            {listPrLine?.end_line ? (
              <Grid item xs={4} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    id='rfq_generate_line_to'
                    value={lineTo !== 0 ? lineTo : endLine === 0 ? listPrLine?.end_line : endLine}
                    options={listPrLine?.list_line || []}
                    onChange={(e: any, values: any) => {
                      setBtnPreview(false)
                      setClearData(false)
                      setLineTo(values)
                      setEndLine(values)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='End Line'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='End Line'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            ) : (
              <Grid item xs={4} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    id='rfq_generate_line_to'
                    value={''}
                    options={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='End Line'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='End Line'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            )}
          </Grid>

          {listLineAction === 0 ? (
            <Button color='primary' variant='contained' size='medium' sx={{ mb: 5 }} disabled>
              Preview
            </Button>
          ) : (
            <>
              {btnPreview ? (
                <Button
                  id='rfq_generate_preview'
                  color='primary'
                  variant='contained'
                  size='medium'
                  sx={{ mb: 5 }}
                  disabled
                >
                  Preview
                </Button>
              ) : (
                <Button
                  id='rfq_generate_preview'
                  color='primary'
                  variant='contained'
                  size='medium'
                  sx={{ mb: 5 }}
                  // disabled={requisitionId !== undefined}
                  onClick={() => {
                    // btnPreview()
                    setClearData(true)
                    setBtnPreview(true)
                    setStartLine(lineFrom !== 0 ? lineFrom : listPrLine?.starting_line ? listPrLine?.starting_line : 0)
                    setEndLine(lineTo !== 0 ? lineTo : listPrLine?.end_line ? listPrLine?.end_line : 0)
                    searchReqId(reqNum ? reqNum : reqIdFromRouter)
                  }}
                >
                  Preview
                </Button>
              )}
            </>
          )}
        </Box>
      </>
    )
  }, [
    filterReq,
    prHeadList,
    rfqNumDesc,
    listRfq,
    listPrLine?.starting_line,
    listPrLine?.list_line,
    listPrLine?.end_line,
    startLine,
    lineFrom,
    endLine,
    lineTo,
    listLineAction,
    btnPreview,
    setBtnPreview,
    listItem?.prHeadList,
    searchReqId,
    reqIdFromRouter,
    setReqNumDesc,
    setStartLine,
    setEndLine,
    setClearData,
    setRfqNumDesc,
    setRfqNum,
    reqNum
  ])

  return RenderMain
}

export default RfqGenerateField
