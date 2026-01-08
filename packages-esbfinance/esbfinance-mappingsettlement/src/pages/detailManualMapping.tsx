import React, { FC, useCallback, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useRouter } from 'next/router'
import moment from 'moment'
import { useGetListTable, useGetDetailBank, useManualMatching } from '../hooks'
import {
  Button,
  Card,
  CardHeader,
  Checkbox,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material'
import { useAppDispatch, useAppSelector } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@esbfinance/utils'

type IFormValues = {
  group: string
  brandName: string
  brandLogo: string
  status: boolean
}

const MainPage: FC<{}> = (props: any) => {
  const { fileName } = props
  const router = useRouter()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const mutationManualMatching = useManualMatching()
  const dispatch = useAppDispatch()

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dataNow = yyyy + '-' + mm + '-' + dd

  const [uploadFrom, setUploadFrom] = useState<string>(dataNow)
  const [uploadTo, setUploadTo] = useState<string>(dataNow)
  const [aggregatorSelected, setAggregator] = useState<number>(1)

  const [settlement, setSettlement] = useState<any>([])
  const [statement, setStatement] = useState<any>([])
  const [mappingSettlement, setMappingSettlement] = useState<any>([])

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })

  const dataTable: any = useGetListTable({
    uploadFrom,
    uploadTo,
    aggregatorSelected,
    mappingStatus: 0,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  // const { data, isError, isFetching, isLoading, refetch } = dataTable;

  const dataTableBankStatement: any = useGetDetailBank({
    uploadFrom,
    uploadTo,
    aggregatorSelected,
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    fileName
  })
  // const { dataBank, isErrorBank, isFetchingBank, isLoadingBank } = dataTableBankStatement;

  const saveMapping = () => {
    let valueSettlement: any = settlement.find((o: { mapping_status: number }) => o.mapping_status === 1)
    let valueStatement: any = statement.find((o: { ismapped: boolean }) => o.ismapped === true)

    if (valueSettlement && valueStatement) {
      setMappingSettlement((prev: any) => [
        ...prev,
        {
          id_settlement: valueSettlement.summary_id,
          amount_settlement: valueSettlement.net_sales_amount,
          id_statement: valueStatement.id,
          amount_statement: valueStatement.amount,
          sales_date: valueStatement.tgl_transaksi_aggregator,
          branch: valueSettlement.branch,
          brand: valueSettlement.brand
        }
      ])

      settlement.forEach((item: { mapping_status: number }) => {
        item.mapping_status = 0
      })
      statement.forEach((item: { ismapped: boolean }) => {
        item.ismapped = false
      })
      setSettlement([...settlement])
      setStatement([...statement])
    }
  }

  const actionGetData = () => {
    const dataSettlement: any = dataTable?.data?.data
    const dataBankStatement: any = dataTableBankStatement?.data?.data

    setSettlement([...dataSettlement])
    setStatement([...dataBankStatement])
  }

  const submitManualMapping = useCallback(() => {
    let tempData: any = []
    mappingSettlement.forEach((e: any) => {
      tempData.push({
        summaryId: e.id_settlement,
        bankStatentId: e.id_statement
      })
    })
    try {
      mutationManualMatching.mutate(
        {
          username: userData.username,
          userfullname: userData.userfullname,
          useremail: userData.useremail,
          dept_code: userData.dept_code,
          toleranceValue: 100,
          manualLists: tempData
        },
        {
          onSuccess(data) {
            if (data) {
              router.push(`/mapping-settlement`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Manual Mapping'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationManualMatching])

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      <>
        <Card sx={{ mb: 3 }}>
          <Grid container spacing={2} style={{ padding: '20px' }}>
            <Grid item xs={3}>
              <FormControl fullWidth>
                <InputLabel id='demo-simple-select-label'>Select Aggregator</InputLabel>
                <Select
                  defaultValue={aggregatorSelected}
                  size='small'
                  label='Select Aggregator'
                  onChange={e => {
                    setAggregator(Number(e.target.value))
                  }}
                >
                  <MenuItem value={1}>OVO</MenuItem>
                  <MenuItem value={2}>GOPAY</MenuItem>
                  <MenuItem value={3}>SHOPEEFOOD</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <TextField
                id='date'
                label='Trans From'
                type='date'
                size='small'
                defaultValue={uploadFrom}
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                onChange={e => {
                  setUploadFrom(e.target.value)
                }}
                color='primary'
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                id='date'
                label='Trans To'
                type='date'
                size='small'
                defaultValue={uploadTo}
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                onChange={e => {
                  setUploadTo(e.target.value)
                }}
                color='primary'
              />
            </Grid>
            <Grid item xs={3}>
              <Button color='primary' onClick={() => actionGetData()} variant='contained'>
                Go
              </Button>
            </Grid>
          </Grid>
        </Card>
        <Grid container spacing={3}>
          <Grid item xs={7}>
            <Card>
              <CardHeader title='List Mapping Settlement' />
              <TableContainer sx={{ maxHeight: 250 }}>
                <Table size='small' sx={{ minWidth: 650 }} stickyHeader aria-label='sticky table'>
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {['#', 'Amount', 'Sales Date', 'branch', 'brand'].map((row, index) => (
                        <TableCell key={index} align={row === '#' ? 'center' : 'left'}>
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {settlement.map((row: any) => {
                      let selectedStatus: any =
                        mappingSettlement.find((o: { id_settlement: number }) => o.id_settlement === row.summary_id) !==
                        undefined
                      return (
                        <TableRow
                          key={row.summary_id}
                          sx={{
                            '&:nth-of-type(odd)': { backgroundColor: '#ebebf4' },
                            '&:last-of-type td, &:last-of-type th': { border: 0 }
                          }}
                        >
                          <TableCell align='center'>
                            <Checkbox
                              size='small'
                              sx={{
                                padding: 0,
                                color: selectedStatus ? '#b6b7c0' : 'gray',
                                cursor: selectedStatus ? 'not-allowed' : ''
                              }}
                              checked={row.mapping_status === 1}
                              onClick={() => {
                                if (!selectedStatus) {
                                  settlement.forEach((item: { summary_id: any; mapping_status: number }) => {
                                    item.summary_id === row.summary_id
                                      ? (item.mapping_status = 1)
                                      : (item.mapping_status = 0)
                                  })
                                  setSettlement([...settlement])
                                }
                              }}
                              inputProps={{ 'aria-label': 'controlled' }}
                            />
                          </TableCell>
                          {/* <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>{row.summary_id}</TableCell> */}
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>
                            {row.net_sales_amount}
                          </TableCell>
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray', whiteSpace: 'nowrap' }}>
                            {moment(row.transaction_date).format('DD-MM-YYYY HH:mm:ss')}
                          </TableCell>
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray', whiteSpace: 'nowrap' }}>
                            {row.branch}
                          </TableCell>
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>{row.brand}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
          <Grid item xs={5}>
            <Card>
              <CardHeader title='List Bank Statement' />
              <TableContainer sx={{ maxHeight: 250 }}>
                {/* <Table sx={{ minWidth: 650 }} size='small' aria-label='customized table'> */}
                <Table stickyHeader aria-label='sticky table' size='small'>
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {['#', 'Amount', 'Sales Date'].map((row, index) => (
                        <TableCell key={index} align={row === '#' ? 'center' : 'left'}>
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {statement.map((row: any) => {
                      let selectedStatus: any =
                        mappingSettlement.find((o: { id_statement: number }) => o.id_statement === row.id) !== undefined
                      return (
                        <TableRow
                          key={row.id}
                          sx={{
                            '&:nth-of-type(odd)': { backgroundColor: '#ebebf4' },
                            '&:last-of-type td, &:last-of-type th': { border: 0 }
                          }}
                        >
                          <TableCell align='center'>
                            <Checkbox
                              size='small'
                              sx={{
                                padding: 0,
                                color: selectedStatus ? '#b6b7c0' : 'gray',
                                cursor: selectedStatus ? 'not-allowed' : ''
                              }}
                              checked={row.ismapped}
                              onClick={() => {
                                statement.forEach((item: { id: any; ismapped: boolean }) => {
                                  item.id === row.id ? (item.ismapped = true) : (item.ismapped = false)
                                })
                                setStatement([...statement])
                              }}
                              inputProps={{ 'aria-label': 'controlled' }}
                            />
                          </TableCell>
                          {/* <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>{row.id}</TableCell> */}
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>{row.amount}</TableCell>
                          <TableCell sx={{ color: selectedStatus ? '#b6b7c0' : 'gray' }}>
                            {moment(row.tgl_transaksi_aggregator).format('DD-MM-YYYY HH:mm:ss')}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>

          <Grid item xs={12} sx={{ textAlign: 'right' }}>
            {statement.length > 0 && settlement.length > 0 && (
              <Button variant='contained' onClick={() => saveMapping()}>
                Save
              </Button>
            )}
          </Grid>
          {mappingSettlement.length > 0 && (
            <>
              <Grid item xs={12}>
                <Card>
                  <CardHeader title='List Mapping Settlement' />
                  <TableContainer>
                    <Table sx={{ minWidth: 650 }} size='small' aria-label='customized table'>
                      <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                        <TableRow>
                          {['Amount Settlement', 'Amount Statement', 'branch', 'brand', 'Sales Date', 'Action'].map(
                            (row, index) => (
                              <TableCell key={index} align={row === '#' ? 'center' : 'left'}>
                                {row}
                              </TableCell>
                            )
                          )}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {mappingSettlement.map((row: any, index: number) => (
                          <TableRow
                            key={index}
                            sx={{
                              '&:nth-of-type(odd)': { backgroundColor: '#ebebf4' },
                              '&:last-of-type td, &:last-of-type th': { border: 0 }
                            }}
                          >
                            <TableCell>{row.amount_settlement}</TableCell>
                            <TableCell>{row.amount_statement}</TableCell>
                            <TableCell>{row.branch}</TableCell>
                            <TableCell>{row.brand}</TableCell>
                            <TableCell>{row.sales_date}</TableCell>
                            <TableCell align='center'>
                              <div
                                style={{
                                  color: 'white',
                                  backgroundColor: 'rgb(255, 62, 29)',
                                  padding: '0px 15px',
                                  borderRadius: '8px',
                                  width: 'fit-content',
                                  cursor: 'pointer'
                                }}
                                onClick={() => {
                                  const indexOfObject = mappingSettlement.findIndex(
                                    (o: { id_settlement: any }) => o.id_settlement === row.id_settlement
                                  )
                                  mappingSettlement.splice(indexOfObject, 1)
                                  setMappingSettlement([...mappingSettlement])
                                }}
                              >
                                x
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Card>
              </Grid>

              <Grid item xs={12} sx={{ textAlign: 'right' }}>
                <Button variant='contained' onClick={() => submitManualMapping()}>
                  Submit
                </Button>
              </Grid>
            </>
          )}
        </Grid>
      </>
    )
  }, [
    // isLoading,
    // data?.data,
    // data?.totalRows,
    // isError,
    // isFetching,
    submitManualMapping,
    actionGetData,
    settlement,
    statement,
    mappingSettlement,
    columnFilters,
    globalFilter,
    // pagination,
    sorting
  ])

  return RenderMain
}

export default MainPage
