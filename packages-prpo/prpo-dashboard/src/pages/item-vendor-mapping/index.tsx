import { FC, useMemo, useState, useEffect } from 'react'
import {
  Box,
  Card,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField
} from '@mui/material'
// import { debounce } from 'lodash'
import type { PaginationState } from '@tanstack/react-table'
import { useGetItemVendorMapping } from '../../hooks'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { KeyboardArrowLeft, KeyboardArrowRight, Search } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Item Vendor Mapping`)?.payload
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataparams = useMemo(() => {
    return {
      page: 'Item Vendor Mapping',
      globalFilter: globalFilter,
      pagination: pagination
    }
  }, [globalFilter, pagination])

  const siteCode = userData.user_whse.default_site_code ?? 'KNL'
  const dataTable = useGetItemVendorMapping({
    siteCode,
    globalFilter,
    pagination
  })
  const { data, isFetching } = dataTable

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setGlobalFilter(activeTabData?.globalFilter)
      setPagination(activeTabData?.pagination)
    }
  }, [activeTabData?.page, activeTabData?.globalFilter, activeTabData?.pagination])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <Box sx={{ textAlign: 'end', m: 2, pb: 1, pr: 2 }}>
            <TextField
              id='input-with-icon-textfield'
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <Search />
                  </InputAdornment>
                )
              }}
              variant='standard'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
            />
          </Box>
          <Box sx={{ maxHeight: '500px', overflowY: 'auto', borderBottom: '1px solid rgba(76, 78, 100, 0.12)' }}>
            <Table sx={{ position: 'relative' }}>
              <TableBody>
                <TableRow sx={{ background: '#f7f7f9', position: 'sticky', top: 0 }}>
                  {['ITEM CODE', 'ITEM DESC', 'VENDOR CODE', 'VENDOR NAME', 'UOM', 'PRICE'].map(e => (
                    <TableCell
                      key={e}
                      sx={{ py: '8px !important', fontWeight: '500 !important', fontSize: '13px !important' }}
                    >
                      {e}
                    </TableCell>
                  ))}
                </TableRow>

                {!isFetching ? (
                  <>
                    {data?.data?.length > 0 ? (
                      data?.data?.map((item: any) => {
                        let count = 1
                        item.vendorList.map((x: any) => {
                          count += 1
                          x.uomList.map((w: any) => {
                            count += 1
                            w.price.map((_w: any) => {
                              count += 1
                            })
                          })
                        })
                        return (
                          <>
                            <TableRow>
                              <TableCell
                                sx={{ py: '5px !important', borderRight: '1px solid rgba(76, 78, 100, 0.12)' }}
                                rowSpan={count}
                                component='th'
                                scope='row'
                              >
                                {item.item_code}
                              </TableCell>
                              <TableCell
                                sx={{
                                  maxWidth: '350px',
                                  py: '5px !important',
                                  borderRight: '1px solid rgba(76, 78, 100, 0.12)'
                                }}
                                rowSpan={count}
                                component='th'
                                scope='row'
                              >
                                {item.item_desc}
                              </TableCell>
                            </TableRow>
                            {item?.vendorList.map((detail: any) => {
                              let countDetail = 1
                              detail.uomList.map((x: any) => {
                                countDetail += 1
                                x.price.map((_w: any) => {
                                  countDetail += 1
                                })
                              })
                              return (
                                <>
                                  <TableRow>
                                    <TableCell
                                      sx={{
                                        minWidth: '130px',
                                        py: '5px !important',
                                        borderRight: '1px solid rgba(76, 78, 100, 0.12)'
                                      }}
                                      rowSpan={countDetail}
                                    >
                                      {detail.vendor_code}
                                    </TableCell>
                                    <TableCell
                                      sx={{ py: '5px !important', borderRight: '1px solid rgba(76, 78, 100, 0.12)' }}
                                      rowSpan={countDetail}
                                    >
                                      {detail.vendor_name}
                                    </TableCell>
                                  </TableRow>
                                  {detail.uomList.map((val: any) => (
                                    <>
                                      <TableRow>
                                        <TableCell
                                          sx={{
                                            py: '5px !important',
                                            borderRight: '1px solid rgba(76, 78, 100, 0.12)'
                                          }}
                                          rowSpan={val.price.length + 1}
                                        >
                                          {val.uom}
                                        </TableCell>
                                      </TableRow>
                                      {val.price.map((val: any) => (
                                        <TableRow>
                                          <TableCell sx={{ py: '5px !important', textAlign: 'right' }}>
                                            {CoreUtilsNumbro.default.formatCurrency(val.toFixed(2))}
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </>
                                  ))}
                                </>
                              )
                            })}
                          </>
                        )
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} sx={{ textAlign: 'center' }}>
                          Data Not Found
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center' }}>
                      Loading...
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
          <Box
            sx={{
              justifyContent: 'flex-end',
              alignItems: 'center',
              px: 3,
              m: 2,
              display: 'flex',
              fontSize: '14px'
            }}
          >
            <div>Rows per page</div>
            <FormControl variant='standard' sx={{ m: 1, maxWidth: 80, minWidth: 80 }}>
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                value={pagination.pageSize}
                sx={{ ml: 2, fontSize: '14px', width: 70 }}
                onChange={e => {
                  setPagination(prevState => ({ ...prevState, pageSize: Number(e.target.value) }))
                }}
              >
                {[10, 25, 50, 100].map((val: number) => (
                  <MenuItem key={val} value={val}>
                    {val}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <div style={{ margin: '0 25px' }}>
              {`${data?.pageSize * data?.currentPage - data?.pageSize + 1}-${
                data?.pageSize * data?.currentPage > data?.totalCount
                  ? data?.totalCount
                  : data?.pageSize * data?.currentPage
              } of ${data?.totalCount}`}
            </div>
            <KeyboardArrowLeft
              sx={{ mr: 2, cursor: 'pointer' }}
              onClick={() => {
                setPagination(prevState => ({
                  ...prevState,
                  pageIndex: pagination.pageIndex > 0 ? pagination.pageIndex - 1 : pagination.pageIndex
                }))
              }}
            />
            <KeyboardArrowRight
              sx={{ ml: 2, cursor: 'pointer' }}
              onClick={() => {
                setPagination(prevState => ({ ...prevState, pageIndex: pagination.pageIndex + 1 }))
              }}
            />
          </Box>
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    data,
    dataparams,
    globalFilter,
    pagination,
    // isError,
    isFetching
    // isLoading
    // arrayDummy,
    // data?.result
  ])

  return RenderMain
}

export default MainPage
