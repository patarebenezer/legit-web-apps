import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  Box,
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Typography,
  Paper,
  useTheme,
  Tooltip,
  IconButton
} from '@mui/material'

import { FactCheck, Info } from '@mui/icons-material'
import { visuallyHidden } from '@mui/utils'
import { alpha } from '@mui/material/styles'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface Data {
  rfq_num?: number
  rfq_num_desc: string
  totalline: any
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1
  }
  if (b[orderBy] > a[orderBy]) {
    return 1
  }
  return 0
}

type Order = 'asc' | 'desc'

function getComparator<Key extends keyof any>(
  order: Order,
  orderBy: Key
): (a: { [key in Key]: number | string }, b: { [key in Key]: number | string }) => number {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy)
}

function stableSort<T>(array: readonly T[], comparator: (a: T, b: T) => number) {
  const stabilizedThis = array.map((el, index) => [el, index] as [T, number])
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0])
    if (order !== 0) {
      return order
    }
    return a[1] - b[1]
  })
  return stabilizedThis.map(el => el[0])
}

interface HeadCell {
  disablePadding: boolean
  id: keyof Data
  label: string
  numeric: boolean
}

const headCells: readonly HeadCell[] = [
  {
    id: 'rfq_num_desc',
    numeric: false,
    disablePadding: false,
    label: 'RFQ Num'
  },
  {
    id: 'totalline',
    numeric: true,
    disablePadding: false,
    label: 'Total Line'
  }
]

const DEFAULT_ORDER = 'asc'
const DEFAULT_ORDER_BY = 'totalline'
const DEFAULT_ROWS_PER_PAGE = 5

interface EnhancedTableProps {
  numSelected: number
  onRequestSort: (event: React.MouseEvent<unknown>, newOrderBy: keyof Data) => void
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void
  order: Order
  orderBy: string
  rowCount: number
  userRole: string
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { onSelectAllClick, order, orderBy, numSelected, rowCount, onRequestSort, userRole } = props
  const createSortHandler = (newOrderBy: keyof Data) => (event: React.MouseEvent<unknown>) => {
    onRequestSort(event, newOrderBy)
  }

  return (
    <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
      <TableRow>
        {userRole === 'R007' && (
          <TableCell padding='checkbox'>
            <Checkbox
              color='primary'
              indeterminate={numSelected > 0 && numSelected < rowCount}
              checked={rowCount > 0 && numSelected === rowCount}
              onChange={onSelectAllClick}
              inputProps={{
                'aria-label': 'select all rfq approval list'
              }}
            />
          </TableCell>
        )}

        {headCells.map(headCell => (
          <TableCell
            key={headCell.id}
            align={'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component='span' sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
        <TableCell>Action</TableCell>
      </TableRow>
    </TableHead>
  )
}

interface EnhancedTableToolbarProps {
  numSelected: number
  showModalApproval: () => void
  setApprovalType: (_val?: any) => void
  userRole: string
}

function EnhancedTableToolbar(props: EnhancedTableToolbarProps) {
  const { numSelected, showModalApproval, setApprovalType, userRole } = props
  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: theme => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity)
        })
      }}
    >
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', gap: 5, alignItems: 'center', width: '100%', px: 3 }}
      >
        <Box>
          <Button
            type='submit'
            color='primary'
            variant='contained'
            size='medium'
            onClick={() => {
              showModalApproval()
              setApprovalType('Approved')
            }}
            disabled={numSelected === 0}
            sx={{ mr: 4 }}
          >
            Approve
          </Button>
          <Button
            type='submit'
            color='error'
            variant='contained'
            size='medium'
            onClick={() => {
              showModalApproval()
              setApprovalType('Rejected')
            }}
            disabled={numSelected === 0}
          >
            Reject
          </Button>
        </Box>
        <Box>
          {numSelected > 0 && (
            <Typography
              sx={{ flex: '1 1 100%', textAlign: 'right', fontWeight: 500 }}
              color='inherit'
              variant='subtitle1'
              component='div'
            >
              {numSelected} selected
            </Typography>
          )}
        </Box>
      </Box>
    </Toolbar>
  )
}

interface IProps {
  listData: any
  showDetail: (_val: any) => void
  showHistory: (_val: any) => void
  showModalApproval: () => void
  setApprovalType: (_val: any) => void
  rfqNumListSelected: (_val: any) => void
}

export function ListApproval(props: IProps) {
  const { listData, showDetail, showHistory, showModalApproval, setApprovalType, rfqNumListSelected } = props

  const theme = useTheme()
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const [order, setOrder] = useState<Order>(DEFAULT_ORDER)
  const [orderBy, setOrderBy] = useState<keyof Data>(DEFAULT_ORDER_BY)
  const [selected, setSelected] = useState<readonly string[]>([])
  const [rfqNumSelected, setRfqNumSelected] = useState<number>(0)
  const [page, setPage] = useState(0)
  const [visibleRows, setVisibleRows] = useState<any>(null)
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE)
  const [paddingHeight, setPaddingHeight] = useState<number>(0)

  useEffect(() => {
    let rowsOnMount = stableSort(listData, getComparator(DEFAULT_ORDER, DEFAULT_ORDER_BY))
    rowsOnMount = rowsOnMount.slice(0 * DEFAULT_ROWS_PER_PAGE, 0 * DEFAULT_ROWS_PER_PAGE + DEFAULT_ROWS_PER_PAGE)

    setVisibleRows(rowsOnMount)
  }, [])

  const handleRequestSort = useCallback(
    (event: React.MouseEvent<unknown>, newOrderBy: keyof Data) => {
      const isAsc = orderBy === newOrderBy && order === 'asc'
      const toggledOrder = isAsc ? 'desc' : 'asc'
      setOrder(toggledOrder)
      setOrderBy(newOrderBy)

      const sortedRows = stableSort(listData, getComparator(toggledOrder, newOrderBy))
      const updatedRows = sortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      setVisibleRows(updatedRows)
    },
    [order, orderBy, page, rowsPerPage]
  )

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = listData?.map((n: any) => n.isAllowAction === true && n.id)
      setSelected(newSelected)
      rfqNumListSelected(newSelected?.filter((e: any) => e !== false))
      setRfqNumSelected(0)
      return
    }
    setSelected([])
    rfqNumListSelected([])
    setRfqNumSelected(0)
  }

  const handleClick = (event: React.MouseEvent<unknown>, name: string) => {
    const selectedIndex = selected.indexOf(name)
    let newSelected: readonly string[] = []

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name)
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1))
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1))
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(selected.slice(0, selectedIndex), selected.slice(selectedIndex + 1))
    }

    setSelected(newSelected)
    setRfqNumSelected(0)
    rfqNumListSelected(newSelected)
  }

  const handleChangePage = useCallback(
    (event: unknown, newPage: number) => {
      setPage(newPage)

      const sortedRows = stableSort(listData, getComparator(order, orderBy))
      const updatedRows = sortedRows.slice(newPage * rowsPerPage, newPage * rowsPerPage + rowsPerPage)
      setVisibleRows(updatedRows)
    },
    [order, orderBy, rowsPerPage]
  )

  const handleChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const updatedRowsPerPage = parseInt(event.target.value, 10)
      setRowsPerPage(updatedRowsPerPage)

      setPage(0)

      const sortedRows = stableSort(listData, getComparator(order, orderBy))
      const updatedRows = sortedRows.slice(0 * updatedRowsPerPage, 0 * updatedRowsPerPage + updatedRowsPerPage)
      setVisibleRows(updatedRows)

      // There is no layout jump to handle on the first page.
      setPaddingHeight(0)
    },
    [order, orderBy]
  )

  const isSelected = (name: string) => selected.indexOf(name) !== -1
  const itemFilterSelected = selected?.filter((e: any) => e !== false)

  console.log('selected', selected)
  const renderMain = useMemo(() => {
    return (
      <Box sx={{ width: '100%' }}>
        <Paper sx={{ width: '100%', mb: 2 }}>
          {userData.user_role === 'R007' && (
            <EnhancedTableToolbar
              numSelected={itemFilterSelected.length}
              showModalApproval={() => showModalApproval()}
              setApprovalType={setApprovalType}
              userRole={userData.user_role}
            />
          )}
          <TableContainer sx={{ minHeight: '200px', maxHeight: '350px' }}>
            <Table aria-labelledby='tableTitle' stickyHeader>
              <EnhancedTableHead
                numSelected={selected.length}
                order={order}
                orderBy={orderBy}
                onSelectAllClick={handleSelectAllClick}
                onRequestSort={handleRequestSort}
                rowCount={listData?.length}
                userRole={userData.user_role}
              />
              {listData.length !== 0 ? (
                <TableBody>
                  {visibleRows
                    ? visibleRows.map((row: any, index: any) => {
                        const isItemSelected = isSelected(row.id)
                        const labelId = `enhanced-table-checkbox-${index}`

                        return (
                          <TableRow
                            role='checkbox'
                            aria-checked={isItemSelected}
                            tabIndex={-1}
                            key={row.rfq_num}
                            selected={isItemSelected}
                            sx={{
                              '&:nth-of-type(odd)': {
                                backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : ''
                              },
                              '&:last-of-type td, &:last-of-type th': { border: 0 }
                            }}
                            className={`${rfqNumSelected === row.rfq_num ? 'activeRowRfqApproval' : ''}`}
                          >
                            {userData.user_role === 'R007' && (
                              <TableCell padding='checkbox'>
                                {row.isAllowAction ? (
                                  <Checkbox
                                    onClick={event => {
                                      handleClick(event, row.id)
                                    }}
                                    color='primary'
                                    checked={isItemSelected}
                                    inputProps={{
                                      'aria-labelledby': labelId
                                    }}
                                  />
                                ) : (
                                  <Checkbox
                                    disabled
                                    color='primary'
                                    checked
                                    inputProps={{
                                      'aria-labelledby': labelId
                                    }}
                                  />
                                )}
                              </TableCell>
                            )}

                            <TableCell component='th' id={labelId} scope='row' padding='none'>
                              {row.rfq_num_desc}
                            </TableCell>
                            <TableCell align='left'>{row.totalline}</TableCell>
                            <TableCell align='right'>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Tooltip title='RFQ Detail'>
                                  <IconButton
                                    aria-label='info'
                                    sx={{ color: row.rfq_num === rfqNumSelected ? 'white' : '#666CFF' }}
                                    onClick={() => {
                                      showDetail(row)
                                      setRfqNumSelected(row.rfq_num)
                                    }}
                                  >
                                    <Info />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title='RFQ History'>
                                  <IconButton
                                    aria-label='info'
                                    sx={{ color: row.rfq_num === rfqNumSelected ? 'white' : '#666CFF' }}
                                    onClick={() => showHistory(row)}
                                  >
                                    <FactCheck />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    : null}
                  {paddingHeight > 0 && (
                    <TableRow
                      style={{
                        height: paddingHeight
                      }}
                    >
                      <TableCell colSpan={6} />
                    </TableRow>
                  )}
                </TableBody>
              ) : (
                <TableBody>
                  <TableRow
                    sx={{
                      boxShadow: 1,
                      '&:nth-of-type(odd)': {
                        backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : ''
                      },
                      '&:last-of-type td, &:last-of-type th': { border: 0 }
                    }}
                  >
                    <TableCell colSpan={4} sx={{ textAlign: 'center' }}>
                      <span style={{ fontWeight: 500 }}>No Data Found</span>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component='div'
            count={listData?.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Box>
    )
  }, [
    listData,
    showDetail,
    showHistory,
    showModalApproval,
    setApprovalType,
    rfqNumListSelected,
    handleChangeRowsPerPage,
    handleChangePage,
    handleClick,
    handleRequestSort,
    handleSelectAllClick
  ])

  return renderMain
}

export default ListApproval
