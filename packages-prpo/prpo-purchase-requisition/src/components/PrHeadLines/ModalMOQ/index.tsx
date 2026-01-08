import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
  TextField,
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  styled,
  CardProps
} from '@mui/material'
import { NumericFormat } from 'react-number-format'
import { Cancel, CheckCircle, HighlightOffRounded, RemoveRedEye } from '@mui/icons-material'

import { CoreUtilsNumbro, HttpClient } from '@prpo/utils'
import { FormAddPrMoq, MoqPrLinesList, MoqResponseList } from 'src/types'
import TableListPR from './Table'
import { sumBy, debounce } from 'lodash'

import { useCheckMoqAutoApproval } from 'src/hooks/prLines'
import { useRouter } from 'next/router'

const CardWrapper = styled(Card)<CardProps>(({ theme }) => ({
  [theme.breakpoints.down('lg')]: {
    flex: 1
  }
}))

interface IProps {
  toggle: () => void
  isFormAdd: () => void
  isFormEdit: (val: any) => void
  resultMoq: any
  listFormAdd: FormAddPrMoq[]
  listAllLines: any
  setNewListAllLines: (val: any) => void
  setVendorCode: (val: string) => void
  setNewResultMoq: (val: any) => void
  isFormOpen: boolean
  setIsFormOpen: (val: boolean) => void
  actionDelete: (reqLine: number, vendorCode: string) => void
  requisitionID: string
  currentReqLine: (val: number) => void
  onActionDetails: () => void
  isDetail: boolean
  validationStatus: (val: boolean) => void
}

export function ModalMOQ(props: IProps) {
  const {
    toggle,
    isFormAdd,
    resultMoq,
    listFormAdd,
    setVendorCode,
    listAllLines,
    setNewListAllLines,
    setNewResultMoq,
    isFormOpen,
    setIsFormOpen,
    actionDelete,
    requisitionID,
    currentReqLine,
    isFormEdit,
    onActionDetails,
    isDetail,
    validationStatus
  } = props

  const router = useRouter()
  const mutationCheckAutoApproval = useCheckMoqAutoApproval()
  const [tempDataResult, setTempDataResult] = useState<any>([])
  const [isMoqCheckAutoApproval, setIsMoqCheckAutoApproval] = useState<boolean>(false)

  // GET NEXT LINE
  useEffect(() => {
    HttpClient.get(`/api/requisitions/details/nextline/${requisitionID}`)
      .then(response => {
        localStorage.setItem('next_line', response?.data?.result?.next_line)
        currentReqLine(response?.data?.result?.next_line)
      })
      .catch(err => {
        console.log('error>>getLine', err)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requisitionID])

  // UPDATE MOQ RESPONSE
  useEffect(() => {
    setTempDataResult(resultMoq)
  }, [resultMoq])

  // CHECK MOQ AUTO APPROVAL
  const onActionCheckMoqAutoApproval = useCallback(
    (payload: any, req_line: any, vendor_code: any, qty_value: any) => {
      setIsMoqCheckAutoApproval(true)
      mutationCheckAutoApproval.mutate(
        { ...payload },
        {
          onSuccess(data: any) {
            if (data?.data?.result?.group_vendor !== null) {
              const response = data?.data?.result?.group_vendor

              // UPDATE RESPONSE
              const updateResult = response.map((e: MoqResponseList) => {
                return {
                  ...e,
                  pr_line_details: e.pr_line_details.map((item: MoqPrLinesList) => {
                    return {
                      ...item,
                      adjustment_qty_validation:
                        !item?.adjustment_qty_validation?.check_adjustment_min_max &&
                        item?.adjustment_qty_validation?.validation_message === ''
                          ? {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            }
                          : item?.adjustment_qty_validation
                          ? item?.adjustment_qty_validation
                          : {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            },
                      multiple_quantity_validation:
                        !item?.multiple_quantity_validation?.check_multiple_quantity &&
                        item?.multiple_quantity_validation?.validation_message === ''
                          ? {
                              check_multiple_quantity: true,
                              validation_message: ''
                            }
                          : item?.multiple_quantity_validation
                          ? item?.multiple_quantity_validation
                          : {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            },
                      min_max_historical_validation:
                        !item?.min_max_historical_validation?.check_min_max &&
                        item.min_max_historical_validation?.validation_message === ''
                          ? {
                              check_min_max: true,
                              validation_message: ''
                            }
                          : item?.min_max_historical_validation
                          ? item?.min_max_historical_validation
                          : {
                              check_min_max: true,
                              validation_message: ''
                            },
                      moq_quantity_validation:
                        !item.moq_quantity_validation?.check_moq_quantity &&
                        item.moq_quantity_validation?.validation_message === ''
                          ? {
                              check_moq_quantity: true,
                              validation_message: ''
                            }
                          : item?.moq_quantity_validation
                          ? item?.moq_quantity_validation
                          : {
                              check_moq_quantity: true,
                              validation_message: ''
                            },
                      status: 'moqExsisting',
                      subtotal_price: item.qty * item.vendor_price
                    }
                  })
                }
              })

              const resultByVendor = updateResult.find((e: any) => e.vendor_code === vendor_code)
              const lines = resultByVendor.pr_line_details.find((item: any) => item.req_line === req_line)

              const moqResultByVendor = tempDataResult?.find((e: any) => e?.vendor_code === vendor_code)
              const newListLines = moqResultByVendor.pr_line_details.map((item: any) =>
                item.req_line == req_line ? lines : item
              )

              //UPDATE EXSISTING RESULT WHEN ISDETAIL OPEN
              if (isDetail) {
                const newListAllLines = listAllLines.map((item: any) =>
                  item.req_line == req_line
                    ? {
                        ...item,
                        qty: qty_value
                      }
                    : item
                )
                setNewListAllLines(newListAllLines)
              }
              //UPDATE MOQ RESULT
              const new_obj = {
                ...moqResultByVendor,
                pr_line_details: newListLines,
                moq_amount_validation: {
                  ...moqResultByVendor.moq_amount_validation,
                  total_amount: sumBy(newListLines, 'subtotal_price'),
                  total_qty: sumBy(newListLines, 'qty'),
                  validation_message: resultByVendor.moq_amount_validation.validation_message
                }
              }

              const new_result = tempDataResult.map((item: any) => (item.vendor_code === vendor_code ? new_obj : item))
              setTempDataResult(new_result)
              setNewResultMoq(new_result)
              setIsMoqCheckAutoApproval(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setIsMoqCheckAutoApproval(false)
          }
        }
      )
    },
    [isDetail, listAllLines, mutationCheckAutoApproval, setNewListAllLines, setNewResultMoq, tempDataResult]
  )

  //VALIDATION BEFORE CONFIRM
  const mergeValidation = useMemo(() => {
    const updateCheckMoqAmount = tempDataResult?.map((e: any) => {
      return {
        ...e,
        moq_amount_validation: {
          ...e.moq_amount_validation,
          check_moq_amount:
            e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount < 0 ? false : true
        }
      }
    })
    const checkMoqAmountList = updateCheckMoqAmount.map((e: any) => e.moq_amount_validation.check_moq_amount)
    const validationPrLinesList = tempDataResult?.map((e: any) =>
      e?.pr_line_details?.map((e: any) => [
        e?.adjustment_qty_validation?.check_adjustment_min_max,
        e?.moq_quantity_validation?.check_moq_quantity,
        e?.multiple_quantity_validation?.check_multiple_quantity,
        e?.min_max_historical_validation?.check_min_max
      ])
    )
    const resultValidation = [...checkMoqAmountList, ...validationPrLinesList.flat(2)]
    validationStatus(resultValidation.includes(false))
    return resultValidation
  }, [tempDataResult, validationStatus])

  const handleItemSearch = debounce((payload: any, req_line: any, vendor_code: any, qty_value: any) => {
    onActionCheckMoqAutoApproval(payload, req_line, vendor_code, qty_value)
  }, 1000)

  const renderMain = useMemo(() => {
    return (
      <>
        <CardWrapper sx={{ maxHeight: '600px', overflowY: 'scroll', width: '80%' }}>
          <CardHeader title='Confirm PR Lines' />
          <CardContent>
            {tempDataResult.map((e: MoqResponseList, index: number) => (
              <Grid container spacing={2} key={index} mb={1} paddingX={2}>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <Box display={'flex'} alignItems={'center'} gap={1}>
                    {e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount < 0 ? (
                      <Cancel sx={{ width: 25, height: 25, color: '#eb4d4b' }} />
                    ) : (
                      <CheckCircle sx={{ width: 25, height: 25, color: '#27ae60' }} />
                    )}
                    <Typography variant='body1'>{e.vendor_name_custom}</Typography>
                  </Box>
                  {e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount < 0 && (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row'
                      }}
                    >
                      <Typography variant='body2' sx={{ fontWeight: 'bold', color: '#eb4d4b' }}>
                        {CoreUtilsNumbro.default.formatCurrency(
                          Number(e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount)
                            .toFixed(2)
                            .toString()
                        )}
                      </Typography>
                      <Typography variant='caption' sx={{ color: '#eb4d4b', marginTop: '-3px' }}>
                        *min order
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Grid item xs={12}>
                  {e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount < 0 && (
                    <Typography variant='body2' sx={{ width: '80%' }}>
                      {e.moq_amount_validation.validation_message}
                    </Typography>
                  )}
                </Grid>

                <Grid item xs={12} mb={2}>
                  <Divider sx={{ my: 2 }} />
                </Grid>
                <>
                  {e.pr_line_details
                    ?.filter(
                      (value: MoqPrLinesList) =>
                        value?.vendor_code !== e?.vendor_code && value.status === 'moqExsisting'
                    )
                    ?.map((item: MoqPrLinesList, index: any) => (
                      <Grid container spacing={2} key={index} mb={4}>
                        {/* REQ LINE */}
                        <Grid item xs={12} sm={2}>
                          <TextField
                            id='moq_modal_req_line'
                            label='Req Line'
                            value={item.req_line}
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            InputLabelProps={{
                              shrink: true
                            }}
                            placeholder='Req Line'
                            color='primary'
                          />
                        </Grid>

                        {/* ITEM CODE */}
                        <Grid item xs={12} sm={5}>
                          <TextField
                            id='moq_modal_item_code'
                            label='Item Code'
                            value={`${item.item_code} - ${item.item_desc}`}
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            InputLabelProps={{
                              shrink: true
                            }}
                            placeholder='Item Code'
                            color='primary'
                          />
                        </Grid>

                        {/* QTY */}
                        <Grid item xs={6} sm={2}>
                          <NumericFormat
                            id='ordered'
                            size='small'
                            className='form-control'
                            fullWidth
                            customInput={TextField}
                            label='QTY'
                            placeholder='QTY'
                            value={item.qty}
                            onValueChange={(val: any) => {
                              if (val.floatValue) {
                                const payload = {
                                  req_num: item.req_num,
                                  req_num_desc: item.req_num_desc,
                                  site_code: item.site_code,
                                  document_date: router.query.date,
                                  submitAutoApprovals: [
                                    {
                                      item_code: item.item_code,
                                      item_desc: item.item_desc,
                                      qty: val.floatValue ? val.floatValue : 0,
                                      req_line: item.req_line,
                                      uom: item.uom,
                                      whse_code: item.whse_code,
                                      due_date: item.due_date
                                    }
                                  ]
                                }
                                handleItemSearch(
                                  payload,
                                  item.req_line,
                                  e.vendor_code,
                                  val.floatValue ? val.floatValue : 0
                                )
                              }
                            }}
                          />
                        </Grid>

                        {/* UOM */}
                        <Grid item xs={6} sm={3}>
                          <TextField
                            id='moq_modal_uom'
                            label='UoM'
                            value={item.uom}
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            InputLabelProps={{
                              shrink: true
                            }}
                            placeholder='UoM'
                            color='primary'
                          />
                        </Grid>

                        {isMoqCheckAutoApproval ? (
                          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', padding: 5 }}>
                            <div className='loader'></div>
                            <Typography sx={{ fontWeight: 600, fontSize: 15 }}>MOQ Checking</Typography>
                          </Box>
                        ) : (
                          <List sx={{ ml: 4 }}>
                            {/* ADJUSMENT  QTY VALIDATION */}
                            {!item.adjustment_qty_validation.check_adjustment_min_max ? (
                              <ListItem>
                                <ListItemIcon>
                                  <HighlightOffRounded sx={{ width: 25, height: 25, color: '#e74c3c' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={`${item.adjustment_qty_validation.validation_message}`}
                                  primaryTypographyProps={{ fontSize: 14 }}
                                />
                              </ListItem>
                            ) : null}

                            {/* MOQ QTY VALIDATION */}
                            {!item.moq_quantity_validation?.check_moq_quantity ? (
                              <ListItem>
                                <ListItemIcon>
                                  <HighlightOffRounded sx={{ width: 25, height: 25, color: '#e74c3c' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={`${item.moq_quantity_validation.validation_message}`}
                                  primaryTypographyProps={{ fontSize: 14 }}
                                />
                              </ListItem>
                            ) : null}

                            {/* MULTIPLE QTY VALIDATION */}
                            {!item.multiple_quantity_validation?.check_multiple_quantity ? (
                              <ListItem>
                                <ListItemIcon>
                                  <HighlightOffRounded sx={{ width: 25, height: 25, color: '#e74c3c' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={`${item.multiple_quantity_validation.validation_message}`}
                                  primaryTypographyProps={{ fontSize: 14 }}
                                />
                              </ListItem>
                            ) : null}

                            {/* MIN MAX HISTORICAL VALIDATION */}
                            {!item.min_max_historical_validation.check_min_max ? (
                              <ListItem>
                                <ListItemIcon>
                                  <HighlightOffRounded sx={{ width: 25, height: 25, color: '#e74c3c' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={`${item.min_max_historical_validation.validation_message}`}
                                  primaryTypographyProps={{ fontSize: 14 }}
                                />
                              </ListItem>
                            ) : null}
                          </List>
                        )}
                      </Grid>
                    ))}
                </>
                <>
                  {e.moq_amount_validation.total_amount - e.moq_amount_validation.vendor_moq_amount < 0 && (
                    <Grid item xs={12} mb={5}>
                      <Button
                        size='small'
                        sx={{ mr: 2 }}
                        disabled={isFormOpen || isMoqCheckAutoApproval}
                        onClick={() => {
                          isFormAdd()
                          setVendorCode(e.vendor_code)
                          setIsFormOpen(true)
                        }}
                        variant='outlined'
                      >
                        Add PR Lines
                      </Button>
                    </Grid>
                  )}
                </>
                <>
                  {listFormAdd?.filter((val: any) => val.vendor_code === e.vendor_code)?.length !== 0 ? (
                    <Grid item xs={12} mb={7}>
                      <TableListPR
                        listFormAdd={listFormAdd?.filter((val: any) => val.vendor_code === e.vendor_code)}
                        onActionDelete={(reqLine: number, vendorCode) => {
                          actionDelete(reqLine, vendorCode)
                        }}
                        isFormOpen={isFormOpen}
                        isFormEdit={(val: any) => {
                          isFormEdit(val)
                          setIsFormOpen(true)
                        }}
                        isDetail={isDetail}
                      />
                    </Grid>
                  ) : null}
                </>
              </Grid>
            ))}

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                marginLeft: 4,
                marginTop: 3,
                width: '50%'
              }}
            >
              <Typography variant='caption'>*</Typography>
              <Typography
                variant='body2'
                sx={{
                  fontSize: 13,
                  fontWeight: 500,
                  fontStyle: 'italic'
                }}
              >
                Please confirm your purchase request again before submitting
              </Typography>
            </Box>

            {isMoqCheckAutoApproval ? (
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                  padding: 5,
                  marginTop: 10,
                  justifyContent: 'center',
                  flexDirection: 'column'
                }}
              >
                <div className='loader'></div>
                <Typography sx={{ fontWeight: 600, fontSize: 15 }}>MOQ Checking</Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  marginTop: 15,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 5
                }}
              >
                <Button
                  color='error'
                  variant='contained'
                  size='medium'
                  disabled={isFormOpen && isDetail}
                  onClick={() => {
                    toggle()
                    setIsFormOpen(false)
                    localStorage.removeItem('next_line')
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant='outlined'
                  size='medium'
                  startIcon={<RemoveRedEye />}
                  disabled={mergeValidation.includes(false) || isDetail}
                  onClick={() => {
                    onActionDetails()
                    setIsFormOpen(true)
                  }}
                >
                  Confirm
                </Button>
              </Box>
            )}
          </CardContent>
        </CardWrapper>
      </>
    )
  }, [
    tempDataResult,
    isMoqCheckAutoApproval,
    isFormOpen,
    isDetail,
    mergeValidation,
    listFormAdd,
    router.query.date,
    handleItemSearch,
    isFormAdd,
    setVendorCode,
    setIsFormOpen,
    actionDelete,
    isFormEdit,
    toggle,
    onActionDetails
  ])

  return renderMain
}

export default ModalMOQ
