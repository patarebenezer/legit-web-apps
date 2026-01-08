import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
  Breadcrumbs
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { columnsMenuCategory } from './columns'
import { FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import ModalDelete from 'src/components/ModalDelete'
import { IListMenuCategory, IPagination } from 'src/types'
import { useDeleteMenuCategory, useGetListMenuCategory } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Menu Category
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutationDelete = useDeleteMenuCategory()
  const dispatch = useAppDispatch()
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [pagination, setPagination] = useState<IPagination>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<IPagination>({
    pageIndex: 0,
    pageSize: 10
  })
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const dataTable = useGetListMenuCategory({ pagination, searchFilter })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const [menuCategoryId, setMenuCategoryId] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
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

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onClickMenuCategory = useCallback(
    (row: IListMenuCategory) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/menu-category-v2/detail/${row.id}`)
    },
    [ability, router]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          menuCategoryId: menuCategoryId
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Menu Category'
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
  }, [dispatch, menuCategoryId, mutationDelete, refetch, toggleModalDelete])

  const toggleModalDeleteProduct = useCallback(
    (data: IListMenuCategory) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setMenuCategoryId(data.id)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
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
      setSearchFilter(value)
    },
    [cachePagination]
  )

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)

      const fileName = `menu_category_list.${type === 'CSV' ? 'csv' : 'xlsx'}`

      const params = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(searchFilter !== '' ? { search: searchFilter } : {}),
        sortBy: 'asc',
        type: type
      }

      Utils.HttpClient.get(`/api/outlet/v2/backoffice/core/export/menuCategory`, { params, responseType: 'blob' })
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
    [pagination, searchFilter]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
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
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/menu-category-v2/add`)
            }}
            variant='contained'
          >
            Add Menu Category
          </Button>
        )}
      </Box>
    )
  }, [ability, anchorEl, handleDropdownClose, onExportFile, refetch, router])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Menu Category' />
          <MaterialReactTable
            columns={columnsMenuCategory(
              onClickMenuCategory,
              toggleModalDeleteProduct,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            onGlobalFilterChange={handleChangeSearch}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
            renderTopToolbarCustomActions={renderToolbar}
            rowCount={data?.totalData ?? 0}
            onPaginationChange={handleChangePagination}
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
            state={{
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>

        <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
      </>
    )
  }, [
    onClickMenuCategory,
    toggleModalDeleteProduct,
    data?.data,
    data?.totalData,
    handleChangeSearch,
    renderToolbar,
    handleChangePagination,
    isError,
    isLoading,
    pagination,
    isFetching,
    openModalDelete,
    toggleModalDelete,
    onDeleteData
  ])

  return RenderMain
}

export default MainPage
