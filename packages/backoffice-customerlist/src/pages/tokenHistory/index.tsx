import { useCallback, useMemo, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import {
  useGetDetailCustomerList,
  useGetListTokenHistory,
  useExportFile,
  useGetListEvent,
  useGetTokenBalance
} from '../../hooks'
import { NumericFormat } from 'react-number-format'
import {
  Box,
  Button,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Grid,
  Autocomplete,
  debounce,
  TextField,
  FormHelperText
} from '@mui/material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'

const disabledField = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

type IProps = {
  id: string
}

export function TokenHistory(props: IProps) {
  const { id } = props
  const ability = useContext(AbilityContext)
  const router = useRouter()

  //QUERY
  const dispatch = useAppDispatch()
  const { data: listEvent } = useGetListEvent()
  const mutationExport = useExportFile({ id, menu: 'TOKEN_HISTORY' })
  const { data: dataDetailCustomerList } = useGetDetailCustomerList({
    id
  })

  //STATE
  const [eventId, setEventId] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  //GET TOKEN BALANCE
  const { data: tokenBalance } = useGetTokenBalance({
    eventId,
    id
  })

  //GET TABLE LIST
  const { data, isError, isFetching, refetch } = useGetListTokenHistory({
    eventId,
    id,
    globalFilter,
    pagination
  })

  //FUCNTION
  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${dataDetailCustomerList?.data?.data?.name}_token_history.${
                type === 'CSV' ? 'csv' : 'xlsx'
              }`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [
      mutationExport,
      pagination.pageSize,
      pagination.pageIndex,
      globalFilter,
      dataDetailCustomerList?.data?.data?.name,
      dispatch
    ]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <>
            <Button
              disabled={mutationExport?.isLoading}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              onClick={e => setAnchorEl(e.currentTarget)}
            >
              Export
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              sx={{ '& .MuiMenu-paper': { width: 230 } }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
            >
              <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                Excel
              </MenuItem>
              <Divider sx={{ mt: 0, mb: 1 }} />
              <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                CSV
              </MenuItem>
            </Menu>
          </>
        )}
      </Box>
    )
  }, [mutationExport?.isLoading, ability, router, anchorEl, refetch, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Grid container spacing={5}>
          <Grid item xs={12} md={6}>
            <Autocomplete
              disablePortal
              freeSolo
              id='combo-box-demo'
              options={listEvent || []}
              getOptionLabel={(options: any) => options?.name}
              onChange={(_, e) => setEventId(e?.id ?? '')}
              fullWidth
              renderInput={params => (
                <TextField
                  {...params}
                  className='form-control'
                  label='Event Name'
                  placeholder='Choose Event Name'
                  size='small'
                  id='outlined-search'
                  color='error'
                />
              )}
            />
            {!eventId && (
              <FormHelperText sx={{ color: 'error.main', fontSize: '13px', p: '10px' }}>
                Choose Event Name *
              </FormHelperText>
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <NumericFormat
              size='small'
              label='Token Balance'
              customInput={TextField}
              thousandSeparator='.'
              sx={disabledField}
              fullWidth
              decimalSeparator=','
              value={tokenBalance?.balance ?? ''}
              disabled
            />
          </Grid>
        </Grid>
        <Box sx={{ mt: '16px' }}>
          <MaterialReactTable
            columns={columns()}
            data={data?.data ?? []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            renderTopToolbarCustomActions={renderToolbar}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              globalFilter,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Box>
      </>
    )
  }, [
    listEvent,
    eventId,
    tokenBalance?.balance,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    pagination,
    isFetching
  ])

  return RenderMain
}

export default TokenHistory
