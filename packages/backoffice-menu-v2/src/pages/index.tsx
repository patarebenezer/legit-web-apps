import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { useGetListTable, useImportFile, useRestoreMenu } from '../hooks'
import { IListMenu } from 'src/types'
import { useRouter } from 'next/router'
import {
  Box,
  Button,
  IconButton,
  Tooltip,
  Card,
  CardHeader,
  Menu,
  MenuItem,
  Divider,
  Grid,
  Breadcrumbs,
  Typography,
  ButtonGroup
} from '@mui/material'
import { Refresh, FileUploadOutlined, FileDownloadOutlined, NavigateNext, ArrowDropDown } from '@mui/icons-material'
import { ModalRestore, ModalImport } from '../components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalMultiplePrice from 'src/components/ModalMultiplePrice'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'
import ModalUpload from 'src/components/ModalUpload'

interface FileProp {
  name: string
  type: string
  size: number
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Menu
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutationRestore = useRestoreMenu()
  const mutationSubmitFile = useImportFile()

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [selectedMenuId, setSelectedMenuId] = useState<string>('')
  const [openModalRestore, setOpenModalDelete] = useState<boolean>(false)
  const [openModalImport, setOpenModalImport] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [openModalMultiplePrice, setOpenModalMultiplePrice] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [anchorMore, setAnchorMore] = useState<Element | null>(null)

  const toggleModalRestore = useCallback(() => {
    setOpenModalDelete(!openModalRestore)
  }, [openModalRestore])

  const toggleModalImport = useCallback(() => {
    setOpenModalImport(!openModalImport)
  }, [openModalImport])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const toggleModalMultiplePrice = useCallback(() => {
    setOpenModalMultiplePrice(!openModalMultiplePrice)
  }, [openModalMultiplePrice])

  const onClickRestoreMenu = useCallback(
    (data: IListMenu) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setSelectedMenuId(data.id)
        toggleModalRestore()
      }
    },
    [ability, router.pathname, toggleModalRestore]
  )

  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownOpenMore = (event: React.SyntheticEvent) => {
    setAnchorMore(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTable({
    globalFilter,
    pagination
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onClickMenuDetail = useCallback(
    (row: IListMenu) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/menu-v2/${row.id}`)
    },
    [ability, router]
  )

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      setGlobalFilter(value)
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onRestoreData = useCallback(() => {
    try {
      mutationRestore.mutate(selectedMenuId, {
        onSuccess(data: any) {
          if (data) {
            toggleModalRestore()
            refetch()
            //set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Restore Menu'
              })
            )
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationRestore, refetch, selectedMenuId, toggleModalRestore])

  const submitFile = useCallback(
    (files: FileProp[]) => {
      try {
        mutationSubmitFile.mutate(files, {
          onSuccess(data: any) {
            if (data.status === 200) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Upload File'
                })
              )
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationSubmitFile]
  )

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)

      const fileName = `menu_list.${type === 'CSV' ? 'csv' : 'xls'}`

      const params = {
        pageSize: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(globalFilter !== '' ? { search: globalFilter } : {}),
        sortBy: 'asc',
        type: type
      }

      Utils.HttpClient.get(`/api/outlet/v2/backoffice/core/export/product`, { params, responseType: 'blob' })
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

  const onClickMenuPriceList = useCallback(
    (data: IListMenu) => {
      if (data?.id !== '') {
        setSelectedMenuId(data?.id)
        toggleModalMultiplePrice()
      }
    },
    [toggleModalMultiplePrice]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='secondary'
            startIcon={<FileDownloadOutlined />}
            variant='outlined'
            onClick={() => toggleModalImport()}
          >
            Import
          </Button>
        )}
        <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={handleDropdownOpen}>
          Export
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
        <ButtonGroup variant='outlined' color='secondary' onClick={handleDropdownOpenMore}>
          <Button>More</Button>
          <Button>
            <ArrowDropDown />
          </Button>
        </ButtonGroup>
        <Menu
          anchorEl={anchorMore}
          open={Boolean(anchorMore)}
          onClose={() => setAnchorMore(null)}
          sx={{ '& .MuiMenu-paper': { width: 320 } }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem
            onClick={() => {
              setAnchorMore(null)
              toggleModalUpload()
            }}
            sx={{ py: 2 }}
          >
            Upload Multiple Image for Menu Item
          </MenuItem>
        </Menu>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/menu-v2/add`)
            }}
            variant='contained'
          >
            Add Menu
          </Button>
        )}
      </Box>
    )
  }, [
    ability,
    router,
    anchorEl,
    anchorMore,
    refetch,
    toggleModalImport,
    handleDropdownClose,
    onExportFile,
    toggleModalUpload
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Menu' />
          <MaterialReactTable
            columns={columns(
              onClickMenuDetail,
              onClickRestoreMenu,
              onClickMenuPriceList,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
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
            rowCount={data?.totalData ?? 0}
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
            <ModalRestore openModal={openModalRestore} toggle={toggleModalRestore} restoreData={onRestoreData} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalImport openModal={openModalImport} toggle={toggleModalImport} onSubmitFile={submitFile} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalUpload openModal={openModalUpload} toggle={toggleModalUpload} />
          </Grid>
          <Grid item xs={12} md={12}>
            <ModalMultiplePrice
              openModal={openModalMultiplePrice}
              toggle={toggleModalMultiplePrice}
              id={selectedMenuId}
            />
          </Grid>
        </Card>
      </>
    )
  }, [
    onClickMenuDetail,
    onClickRestoreMenu,
    onClickMenuPriceList,
    pagination,
    data?.data,
    data?.totalData,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    isFetching,
    openModalRestore,
    toggleModalRestore,
    onRestoreData,
    openModalImport,
    toggleModalImport,
    submitFile,
    openModalMultiplePrice,
    toggleModalMultiplePrice,
    openModalUpload,
    toggleModalUpload,
    selectedMenuId
  ])

  return RenderMain
}

export default MainPage
