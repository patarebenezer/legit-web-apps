import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { useGetListTable, useDeleteOutlet, useGetMultipleBrand } from '../hooks/index'
import {
  Box,
  Button,
  Card,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  Grid,
  Typography,
  Breadcrumbs,
  TextField,
  Alert,
  Fade
} from '@mui/material'
import { Refresh, FileUploadOutlined, NavigateNext, FileDownload, Close } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { IListOutlet } from 'src/types'
import { ModalDelete, ModalUpload } from 'src/components'
import * as Utils from '@backoffice/utils'
import ModalMultipleBrand from 'src/components/ModalMultipleBrand'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Brand & Outlet</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Outlet - POS Lite
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteOutlet()
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [outletSelected, setOutletSelected] = useState<number>(-99)
  const { data: dataBrands } = useGetMultipleBrand({ outletId: outletSelected })
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModalMultiple, setOpenModalMultiple] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [errorMessages, setErrorMessages] = useState<string[]>([])
  const [openAlert, setOpenAlert] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalMultiple = useCallback(() => {
    setOpenModalMultiple(!openModalMultiple)
  }, [openModalMultiple])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const toggleModalEdit = useCallback(
    (row: MRT_Row<IListOutlet>) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/v2-outlets/detail/${row?.original?.outletId}`)
    },
    [ability, router]
  )

  const toggleModalDeleteOutlet = useCallback(
    (data: MRT_Row<IListOutlet>) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setOutletSelected(data?.original?.outletId)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  const handleGetBrands = useCallback(
    (row: MRT_Row<IListOutlet>) => {
      setOutletSelected(row?.original?.outletId)
      toggleModalMultiple()
    },
    [toggleModalMultiple]
  )

  const {
    data: listOutlet,
    isError,
    isFetching,
    isLoading,
    refetch
  } = useGetListTable({
    globalFilter,
    pagination
  })

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          outletId: outletSelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              // set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Outlet'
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
  }, [dispatch, mutationDelete, toggleModalDelete, outletSelected, refetch])

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)

      const fileName = `outlet_list.${type === 'CSV' ? 'csv' : 'xlsx'}`

      const params = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(globalFilter !== '' ? { search: globalFilter } : {}),
        sortBy: 'asc',
        type: type
      }

      Utils.HttpClient.get(`/api/outlet/v2/backoffice/core/export/outlet`, { params, responseType: 'blob' })
        .then((response: any) => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
        })
        .catch((err: any) => {
          console.log('error>>generateExcel', err)
        })
    },
    [pagination, globalFilter]
  )

  const renderCustomHeader = useCallback(() => {
    return (
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, p: 5, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Tooltip arrow title='Refresh Data'>
              <IconButton onClick={() => refetch()}>
                <Refresh />
              </IconButton>
            </Tooltip>
            <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={toggleModalUpload}>
              Upload
            </Button>
            <Button color='secondary' startIcon={<FileDownload />} variant='outlined' onClick={handleDropdownOpen}>
              Donwload
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handleDropdownClose()}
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
          </Box>
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <TextField
              id='search'
              size='small'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
              placeholder='Search'
            />
            {ability?.can('MANAGE', router.pathname) && (
              <Button
                color='primary'
                onClick={() => {
                  router.push(`/v2-outlets/add`)
                }}
                variant='contained'
              >
                Add Outlets
              </Button>
            )}
          </Box>
        </Box>
        {openAlert && errorMessages.length > 0 && (
          <Box>
            <Fade in={openAlert} {...(openAlert ? { timeout: 500 } : {})}>
              <Alert
                severity='error'
                action={
                  <IconButton size='small' color='inherit' aria-label='close' onClick={() => setOpenAlert(false)}>
                    <Close />
                  </IconButton>
                }
              >
                {errorMessages.map(e => (
                  <Typography key={e} color='inherit'>
                    {e}
                  </Typography>
                ))}
              </Alert>
            </Fade>
          </Box>
        )}
      </Box>
    )
  }, [
    ability,
    anchorEl,
    errorMessages,
    globalFilter,
    handleDropdownClose,
    onExportFile,
    openAlert,
    refetch,
    router,
    toggleModalUpload
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          {renderCustomHeader()}
          <MaterialReactTable
            columns={columns(
              handleGetBrands,
              toggleModalEdit,
              toggleModalDeleteOutlet,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={listOutlet?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableStickyHeader
            enableSorting={false}
            manualSorting
            enableStickyFooter
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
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
            enableTopToolbar={false}
            enableColumnActions={false}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            rowCount={listOutlet?.totalData ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalMultipleBrand
              openModal={openModalMultiple}
              toggle={toggleModalMultiple}
              dataBrands={dataBrands?.data}
            />
          </Grid>
        </Card>
        <ModalUpload
          isOpen={openModalUpload}
          onClose={toggleModalUpload}
          setErrorMsgs={value => {
            setErrorMessages(value)
            setOpenAlert(true)
          }}
          refetch={() => refetch()}
        />
      </>
    )
  }, [
    renderCustomHeader,
    handleGetBrands,
    toggleModalEdit,
    toggleModalDeleteOutlet,
    pagination,
    listOutlet?.data,
    listOutlet?.totalData,
    isError,
    globalFilter,
    isLoading,
    isFetching,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    openModalMultiple,
    toggleModalMultiple,
    dataBrands?.data,
    openModalUpload,
    toggleModalUpload,
    refetch
  ])

  return RenderMain
}

export default MainPage
