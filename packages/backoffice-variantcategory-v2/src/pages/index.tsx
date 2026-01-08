import React, { FC, useCallback, useContext, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
  Breadcrumbs
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'
import { columnsVariantCategory } from './column'
import { useDeleteVariantCategory, useGetListVariantCategory } from 'src/hooks'
import { IVariantCategory, PaginationState } from 'src/types'
import { ModalDelete } from 'src/components'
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
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Variant Category
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutationDelete = useDeleteVariantCategory()
  const dispatch = useAppDispatch()
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [variantCategoryId, setVariantCategoryId] = useState<number>(0)

  const dataTable = useGetListVariantCategory({ pagination, searchFilter })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)

      const fileName = `menu_list.${type === 'CSV' ? 'csv' : 'xls'}`

      const params = {
        pageSize: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(searchFilter !== '' ? { search: searchFilter } : {}),
        sortBy: 'asc',
        type: type
      }

      Utils.HttpClient.get(`/api/outlet/v2/backoffice/core/export/variantCategory`, { params, responseType: 'blob' })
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

  const toggleModalDeleteVariantCategory = useCallback(
    (data: IVariantCategory) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setVariantCategoryId(data.variantCategoryId)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  const onClickVariantCategoryDetail = useCallback(
    (row: any) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/variant-category-v2/detail/${row.variantCategoryId}`)
    },
    [ability, router]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          variantCategoryId: variantCategoryId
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
                  msg: 'Success Delete Variant Category'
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
  }, [dispatch, mutationDelete, refetch, toggleModalDelete, variantCategoryId])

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
              router.push(`/variant-category-v2/add`)
            }}
            variant='contained'
          >
            Add Variant Category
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
          <CardHeader title='List Variant Category' />
          <MaterialReactTable
            columns={columnsVariantCategory(
              toggleModalDeleteVariantCategory,
              onClickVariantCategoryDetail,
              pagination.pageIndex,
              pagination.pageSize
            )}
            data={data?.data ?? []}
            manualPagination
            enableSorting={false}
            manualSorting
            onGlobalFilterChange={handleChangeSearch}
            renderTopToolbarCustomActions={renderToolbar}
            onPaginationChange={handleChangePagination}
            enableStickyHeader
            enableStickyFooter
            rowCount={data?.totalData ?? 0}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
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
        <Grid item xs={12} md={6}>
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
      </>
    )
  }, [
    data?.data,
    data?.totalData,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    onClickVariantCategoryDetail,
    onDeleteData,
    openModalDelete,
    pagination,
    renderToolbar,
    toggleModalDelete,
    toggleModalDeleteVariantCategory
  ])

  return RenderMain
}

export default MainPage
