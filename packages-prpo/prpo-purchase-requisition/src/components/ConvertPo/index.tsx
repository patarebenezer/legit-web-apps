import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, FormControl, Grid, TextField } from '@mui/material'

import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface ListItem {
  prHead: any
  poHead: any
}

interface IProps {
  listItem: ListItem
  setFormData: (_val: any) => void
  setStateDisabled: () => void
  setReqNumDesc: (_val: string) => void
  setPoNum: (_val: number) => void
  setPoNumDesc: (_val: string) => void
  setPoType: (_val: string) => void
  setStartingLine: (_val: string) => void
  setEndLine: (_val: string) => void
  btnProcessAction: boolean
  btnSetDisabled: boolean
}

export function FormConvertPO(props: IProps) {
  const {
    setFormData,
    listItem,
    setPoNum,
    btnProcessAction,
    btnSetDisabled,
    setStateDisabled,
    setPoType,
    setReqNumDesc,
    setPoNumDesc,
    setStartingLine,
    setEndLine
  } = props
  const router = useRouter()
  const reqNumDesc = router.query.req?.toString() ? router.query.req?.toString() : ''

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dateNow = yyyy + '-' + mm + '-' + dd

  const [lineFrom, setLineFrom] = useState<number>(0)
  const [lineTo, setLineTo] = useState<number>(0)
  const [prReq, setPrReq] = useState<boolean>(true)
  const [reqNumHead, setReqNumHead] = useState<string>('')
  const [poTypeDefault, setPoTypeDefault] = useState<string>('')
  const [reqNum, setReqNum] = useState<number>(0)
  const [poNumDescDefault, setPoNumDefault] = useState<string>('')

  const req = reqNumHead === '' ? reqNumDesc : reqNumHead
  const listPrHead = listItem?.prHead?.map((object: any) => object?.req_num_desc)
  const listPrLines = listItem?.prHead?.find((e: any) => e?.req_num_desc === req)
  const listPoHead = listItem?.poHead?.map((object: any) => object?.po_num_desc)

  const listLine = listPrLines?.list_line?.length ? listPrLines?.list_line?.length : 0

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Convert To PO')?.payload

  const {
    register,
    handleSubmit,

    setValue
  } = useForm<any>({
    defaultValues: {
      update_date: dateNow,
      po_type: 'Regular'
    }
  })

  const onSubmit = useCallback(
    (data: any) => {
      data.req_num = reqNum ? reqNum : listPrLines?.req_num
      data.line_from = lineFrom !== 0 ? lineFrom : listPrLines?.starting_line ? listPrLines?.starting_line : 0
      data.line_to = lineTo !== 0 ? lineTo : listPrLines?.end_line ? listPrLines?.end_line : 0
      setFormData(data)
    },
    [setFormData, listPrLines, lineFrom, lineTo, reqNum]
  )

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setPoNumDefault(activeTabData?.poNumDesc)
      setPoTypeDefault(activeTabData?.poType)
      setReqNumHead(activeTabData?.reqNumDesc)
      setLineFrom(activeTabData?.startingLineTemp)
      setLineTo(activeTabData?.endLineTemp)
    } else {
      setPoNumDefault('')
      setPoTypeDefault('Regular')
      setLineFrom(0)
      setLineTo(0)
    }
  }, [setReqNumHead, setPoTypeDefault, activeTabData, setValue, setPoNumDefault, setLineFrom, setLineTo])

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Box sx={{ paddingX: 5, pb: 10 }}>
          <form>
            {/* Row 1 */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={6} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    sx={{ width: '100%' }}
                    id='req_num'
                    options={listPrHead || []}
                    disableClearable
                    // onInputChange={(e: any) => {
                    //   if (e !== null) {
                    //     searchPrHead(e.target.value)
                    //   }
                    // }}
                    value={req}
                    onChange={(e: any, values: any) => {
                      const reqDesc = listItem?.prHead?.find((o: any) => o?.req_num_desc === values)

                      setReqNum(reqDesc?.req_num ? reqDesc?.req_num : 0)
                      setReqNumDesc(values)
                      setPrReq(values ? false : true)
                      setReqNumHead(values)
                      setLineTo(0)
                      setLineFrom(0)
                      setStateDisabled()
                    }}
                    // disabled={reqNumDesc ? true : false}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('req_num')}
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
              <Grid item xs={6} md={3}>
                <FormControl fullWidth>
                  <Autocomplete
                    sx={{ width: '100%' }}
                    limitTags={2}
                    // disablePortal
                    id='poNum'
                    options={listPoHead || []}
                    value={poNumDescDefault}
                    onChange={(e: any, values: any) => {
                      const poNum = listItem?.poHead?.find((o: any) => o?.po_num_desc === values)
                      setPoNum(poNum?.po_num ? poNum?.po_num : 0)
                      setStateDisabled()
                      setPoNumDesc(values)
                      setPoNumDefault(values)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='PO Num'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='PO Num'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            </Grid>

            {/* Row 2 */}
            <Grid container spacing={3} sx={{ mb: 6 }}>
              {listPrLines?.starting_line ? (
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      disableClearable
                      id='line_from'
                      value={lineFrom === 0 ? listPrLines?.starting_line : lineFrom}
                      options={listPrLines?.list_line || []}
                      onChange={(e: any, values: any) => {
                        setLineFrom(values)
                        setStartingLine(values)
                        setStateDisabled()
                      }}
                      // onInputChange={(e: any) => {
                      //   if (e !== null) {
                      //     setSearchLine(e.target.value)
                      //   }
                      // }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('line_from')}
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
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      disableClearable
                      id='line_from'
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

              {listPrLines?.end_line ? (
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      disableClearable
                      id='line_to'
                      value={lineTo === 0 ? listPrLines?.end_line : lineTo}
                      options={listPrLines?.list_line || []}
                      onChange={(e: any, values: any) => {
                        setEndLine(values)
                        setLineTo(values)
                        setStateDisabled()
                      }}
                      // onInputChange={(e: any) => {
                      //   if (e !== null) {
                      //     setSearchLine(e.target.value)
                      //   }
                      // }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('line_to')}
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
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <Autocomplete
                      sx={{ width: '100%' }}
                      limitTags={2}
                      id='line_to'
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
              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <Autocomplete
                    sx={{ width: '100%' }}
                    disableClearable
                    id='poType'
                    options={['Regular', 'Blanket']}
                    onChange={(e: any, values: any) => {
                      setPoTypeDefault(values)
                      setValue('po_type', values)
                      setPoType(values)
                      setStateDisabled()
                    }}
                    value={poTypeDefault}
                    renderInput={params => (
                      <TextField
                        {...params}
                        // {...register('po_type')}
                        className='form-control'
                        placeholder='Po Type'
                        size='small'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        label='Po Type'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </form>
          <Button color='primary' variant='contained' size='medium' onClick={handleSubmit(val => onSubmit(val))}>
            Preview
          </Button>
        </Box>
      </>
    )
  }, [
    listPrHead,
    req,
    listPoHead,
    poNumDescDefault,
    listPrLines?.starting_line,
    listPrLines?.list_line,
    listPrLines?.end_line,
    lineFrom,
    lineTo,
    poTypeDefault,
    handleSubmit,
    listItem?.prHead,
    listItem?.poHead,
    setReqNumDesc,
    setStateDisabled,
    register,
    setPoNum,
    setPoNumDesc,
    setStartingLine,
    setEndLine,
    setValue,
    setPoType,
    onSubmit
  ])

  return RenderMain
}

export default FormConvertPO
