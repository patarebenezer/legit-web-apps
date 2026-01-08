import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import { useExportFile, useGetListTable } from '../hooks'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Grid,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  debounce,
  TextField
} from '@mui/material'
import { IListWidget } from 'src/types'
import { useRouter } from 'next/router'
import { ModalAddWidget, ModalDelete } from 'src/components'
import {
  useAddWidget,
  useGetListType,
  useGetListMealTime,
  useGetListScreen,
  useGetListCustomerGroup,
  useGetListBrand,
  useGetListEvent,
  useDeleteWidget
} from '../hooks'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { toString } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

interface IFormValues {
  widgetType: string | null
  widgetTitle: string | null
  widgetDescription: string | null
  view: string | null
  ctaButton: string | null
  linkUrl: string | null
  duration: number | null
  validFrom: string | null
  validTo: string | null
  show: any
  listImages: any
  isActive: boolean | null
  excludeCustomerGroup: any
  backgroundImage: string | null
  mealTime: string | null
  customerGroup: any
  isSortPreference: boolean | null
  dineInMode: boolean | null
  splashImage: string | null
  popupImage: string | null
  limitShowPopup: number | null
  smallBannerImage: string | null
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationDelete = useDeleteWidget()
  const mutationExport = useExportFile()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [openModalAddWidget, setOpenModalAddWidget] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const toggleModalAddWidget = useCallback(() => {
    setOpenModalAddWidget(!openModalAddWidget)
  }, [openModalAddWidget])
  const ability = useContext(AbilityContext)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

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

  const [widgetSelected, setWidgetSelected] = useState<number>(-99)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listEvent } = useGetListEvent()
  const { data: listBrand } = useGetListBrand()
  const mutation = useAddWidget()
  const dispatch = useAppDispatch()
  const { data: listType, refetch: refetchType } = useGetListType()
  const { data: listScreen, refetch: refetchScreen } = useGetListScreen()
  const { data: dataListMealTime } = useGetListMealTime()
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const dataTable = useGetListTable({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting
  })
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const [linkImageBackground, setLinkImageBackground] = useState<any>(null)
  const [linkImageSplashScreen, setLinkImageSplashScreen] = useState<any>(null)
  const [linkImagePopUp, setLinkImagePopUp] = useState<any>(null)
  const [linkImageSmallBanner, setLinkImageSmallBanner] = useState<any>(null)

  const toggleModalDeleteWidget = useCallback(
    (data: IListWidget) => {
      setWidgetSelected(data.widgetId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'asc',
          type: type
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `widget_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
  )

  const onSubmit = useCallback(
    (val: IFormValues) => {
      var dataMeal = val?.mealTime !== null || val?.mealTime !== '' ? val?.mealTime?.split(',', 1) : ''
      if (moment(val?.validTo).format('YYYY-MM-DD HH:mm') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm')) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Valid to cannot be less than the valid from date'
          })
        )
      } else if (val?.widgetType?.toUpperCase() === 'SPLASH SCREEN' && !linkImageSplashScreen) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Splash Screen Required'
          })
        )
      } else if (val?.widgetType?.toUpperCase() === 'POP UP BANNER' && !linkImagePopUp) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Pop Up Banner Required'
          })
        )
      } else if (val?.widgetType?.toUpperCase() === 'SMALL BANNER' && !linkImageSmallBanner) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Small Banner Banner Required'
          })
        )
      } else if (val?.widgetType?.toUpperCase() === 'IMAGE CAROUSEL WITH BACKGROUND' && !linkImageBackground) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Background Required'
          })
        )
      } else {
        try {
          mutation.mutate(
            {
              widgetType: val.widgetType,
              widgetTitle: val.widgetTitle,
              widgetDescription: val.widgetDescription,
              view: !val?.view ? 'DEFAULT_VIEW' : val?.view,
              ctaButton: val.ctaButton,
              linkUrl: val.linkUrl,
              duration: Number(val.duration),
              listImages: val.listImages ?? [],
              validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
              validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm'),
              show: val.show,
              isActive: toString(val.isActive) === 'true',
              excludeCustomerGroup: val?.excludeCustomerGroup?.map((e: any) => e?.id) ?? [],
              backgroundImage: linkImageBackground?.data?.data?.link ?? '',
              mealTime: val?.mealTime !== null || val?.mealTime !== '' ? toString(dataMeal) : '',
              customerGroup: customerGroupValue?.some((e: any) => e?.groupName === 'Select All')
                ? ['ALL']
                : customerGroupValue.map((e: any) => e?.id) ?? [],
              isSortPreference: val.isSortPreference,
              dineInMode: false,
              splashImage: linkImageSplashScreen?.data?.data?.link ?? '',
              popupImage: linkImagePopUp?.data?.data?.link ?? '',
              smallBannerImage: linkImageSmallBanner?.data?.data?.link ?? '',
              limitShowPopup: Number(val.limitShowPopup)
            },
            {
              onSuccess(data) {
                if (data) {
                  toggleModalAddWidget()
                  router.push(`/widget/${data?.data?.data?.widgetId}`)
                  refetch()
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Widget'
                    })
                  )
                }
              },
              onError(err: any) {
                console.log('<<err', err)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'error',
                    msg: err?.response?.data?.message ?? 'Error Add Widget'
                  })
                )
              }
            }
          )
        } catch (error: any) {
          console.log('<<error', error)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: error?.response?.data?.message ?? 'Error Add Widget'
            })
          )
        }
      }
    },
    [
      dispatch,
      linkImagePopUp,
      linkImageSmallBanner,
      mutation,
      toggleModalAddWidget,
      router,
      refetch,
      customerGroupValue,
      linkImageBackground,
      linkImageSplashScreen
    ]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          widgetId: widgetSelected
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
                  msg: 'Success Delete Widget'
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
  }, [dispatch, mutationDelete, toggleModalDelete, widgetSelected, refetch])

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

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', router.pathname) && (
            <>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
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
            </>
          )}
          {ability?.can('MANAGE', router.pathname) && (
            <Button
              color='primary'
              variant='contained'
              onClick={() => {
                toggleModalAddWidget()
                refetchType()
                refetchScreen()
              }}
            >
              Add Widgets
            </Button>
          )}
        </Box>
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [
    ability,
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    isDataSearch,
    refetch,
    handleDropdownClose,
    onExportFile,
    toggleModalAddWidget,
    refetchType,
    refetchScreen
  ])

  const onClickWidgetDetail = useCallback(
    (row: IListWidget) => {
      router.push(`/widget/${row.widgetId}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Widget' />

          <MaterialReactTable
            columns={columns(onClickWidgetDetail, toggleModalDeleteWidget, ability?.can('MANAGE', router.pathname))}
            data={data?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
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
            onColumnFiltersChange={handleChangeColumnFilter}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            rowCount={data?.totalData ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
          <Grid item xs={12} md={6}>
            <ModalAddWidget
              openModal={openModalAddWidget}
              toggle={toggleModalAddWidget}
              options={listType?.data}
              fetchingSubmit={fetchingSubmit}
              optionsCustGroup={listCustomerGroup}
              customerGroupValue={customerGroupValue}
              setCustomerGroupValue={setCustomerGroupValue}
              optionsMealTime={dataListMealTime?.data}
              linkImageSplashScreen={linkImageSplashScreen}
              setLinkImageSplashScreen={setLinkImageSplashScreen}
              linkImageBackground={linkImageBackground}
              optionsScreen={listScreen?.data}
              optionsBrand={listBrand?.data}
              optionsEvent={listEvent?.data}
              setLinkImagePopUp={setLinkImagePopUp}
              linkImagePopUp={linkImagePopUp}
              setLinkImageSmallBanner={setLinkImageSmallBanner}
              linkImageSmallBanner={linkImageSmallBanner}
              setLinkImageBackground={setLinkImageBackground}
              setFormData={(val: IFormValues) => onSubmit(val)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    onClickWidgetDetail,
    toggleModalDeleteWidget,
    ability,
    router.pathname,
    data?.data,
    data?.totalData,
    isError,
    renderToolbar,
    handleChangeColumnFilter,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    openModalAddWidget,
    toggleModalAddWidget,
    listType?.data,
    fetchingSubmit,
    listCustomerGroup,
    customerGroupValue,
    dataListMealTime?.data,
    linkImageSplashScreen,
    linkImageBackground,
    listScreen?.data,
    listBrand?.data,
    listEvent?.data,
    linkImagePopUp,
    linkImageSmallBanner,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    onSubmit
  ])

  return RenderMain
}

export default MainPage
