import React, { FC, useMemo, useContext, useCallback, useState, useEffect } from 'react'
import { Box, Button, Card, CardHeader, Grid, IconButton, TextField, Tooltip, debounce } from '@mui/material'
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import {
  useAddWidgetBundle,
  useDeleteWidgetBundle,
  useGetDetailWidget,
  useGetDetailWidgetBundle,
  useGetListCustomerGroup,
  useGetListTableBundle,
  useUpdateWidgetBundle
} from 'src/hooks'
import columnsBundle from './columnBundle'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { Refresh, Search } from '@mui/icons-material'
import { IListWidgetDetail } from 'src/types'
import { ModalAddItemVideo, ModalDelete, ModalEdit } from 'src/components'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import moment from 'moment'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { isEmpty } from 'lodash'

const MainPage: FC<{ widgetId: number; widgetDetailId: number }> = props => {
  const { widgetId, widgetDetailId } = props
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const router = useRouter()
  const mutationAdd = useAddWidgetBundle({ widgetId, widgetDetailId })
  const { data: dataDetailWidget } = useGetDetailWidget({
    widgetId
  })
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const { data, isError, isFetching, isLoading, refetch } = useGetListTableBundle({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    widgetId,
    widgetDetailId
  })

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
    [cachePagination, debouncedResults]
  )

  const [dataSelected, setDataSelected] = useState<any>()
  const [widgetDetail, setWidgetDetail] = useState<string>('')
  const [linkVideo, setLinkVideo] = useState<any>(null)
  const [widgetDetailIdDelete, setWidgetDetailIdDelete] = useState<string>('')
  const mutationDelete = useDeleteWidgetBundle()
  const mutationUpdate = useUpdateWidgetBundle({ widgetId, widgetDetailId, id: widgetDetail })
  const { data: detailBundleWidget } = useGetDetailWidgetBundle({ widgetId, widgetDetailId, id: widgetDetail })
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [customerGroupValueItem, setCustomerGroupValueItem] = useState<any>([])
  const [customerGroupValueUpdateItem, setCustomerGroupValueUpdateItem] = useState<any>([])
  const [linkImageThumbnail, setLinkImageThumbnail] = useState<any>(null)
  const [validFromPage, setValidFromPage] = useState<any>(null)
  const [validToPage, setValidToPage] = useState<any>(null)
  const [linkImageEdit, setLinkImageEdit] = useState<any>(null)
  const [linkVideoEdit, setLinkVideoEdit] = useState<any>(null)
  const [linkImageThumbnailEdit, setLinkImageThumbnailEdit] = useState<any>(null)

  const [openModalAddItemVideo, setOpenModalAddItemVideo] = useState<boolean>(false)

  const toggleModalAddItemVideo = useCallback(() => {
    setOpenModalAddItemVideo(!openModalAddItemVideo)
  }, [openModalAddItemVideo])

  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const [openModalViewVideo, setOpenModalViewVideo] = useState<boolean>(false)

  const toggleModalViewVideo = useCallback(() => {
    setOpenModalViewVideo(!openModalViewVideo)
  }, [openModalViewVideo])

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  useEffect(() => {
    if (!isEmpty(dataDetailWidget?.data) && !isEmpty(listCustomerGroup)) {
      setValidFromPage(dataDetailWidget?.data?.validFrom)
      setValidToPage(dataDetailWidget?.data?.validTo)
    }
  }, [dataDetailWidget?.data, listCustomerGroup])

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
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemVideo}>
              Add Item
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
  }, [ability, isDataSearch, refetch, router.pathname, toggleModalAddItemVideo])

  const toggleModalEditDetails = useCallback(
    (data: any) => {
      setDataSelected(data)
      setWidgetDetail(data?.id)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalViewVideoDetails = useCallback(
    (data: IListWidgetDetail) => {
      setDataSelected(data)
      setLinkVideo(data?.urlVideo)
      toggleModalViewVideo()
    },
    [toggleModalViewVideo]
  )

  const toggleModalDeleteWidget = useCallback(
    (data: any) => {
      setWidgetDetailIdDelete(data?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onSubmitFormDataAddItem = useCallback(
    (val: any) => {
      mutationAdd.mutate(
        {
          name: val.name ?? '',
          urlImage: linkImageThumbnail?.data?.data?.link ?? '',
          description: val?.description ?? '',
          readMoreDesc: val?.readMoreDesc ?? '',
          readMoreTitle: val?.readMoreTitle ?? '',
          urlVideo: linkVideo?.data?.data?.link ? linkVideo?.data?.data?.link : '',
          linkUrl: val.linkUrl ?? '',
          customerGroup: customerGroupValueItem?.some((e: any) => e?.groupName === 'Select All' || e === 'Select All')
            ? []
            : customerGroupValueItem.map((e: any) => e?.id || e) ?? [],
          ctaButton: val.ctaButton ?? '',
          validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm:ss'),
          validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm:ss')
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalAddItemVideo()
              setCustomerGroupValueItem([])
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Item Bundle'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
          }
        }
      )
    },
    [
      customerGroupValueItem,
      dispatch,
      linkImageThumbnail?.data?.data?.link,
      linkVideo?.data?.data?.link,
      mutationAdd,
      refetch,
      toggleModalAddItemVideo
    ]
  )

  const onSubmitFormDataUpdateItem = useCallback(
    (val: any) => {
      mutationUpdate.mutate(
        {
          readMoreDesc: val?.readMoreDesc ?? null,
          readMoreTitle: val?.readMoreTitle ?? null,
          name: val.name ?? null,
          urlImage: typeof linkImageEdit === 'string' ? linkImageEdit : linkImageEdit?.data?.data?.link ?? null,
          urlVideo: typeof linkVideoEdit === 'string' ? linkVideoEdit : linkVideoEdit?.data?.data?.link ?? null,
          linkUrl: val.linkUrl ?? '',
          ctaButton: val.ctaButton ?? '',
          description: val?.description ?? '',
          customerGroup: customerGroupValueUpdateItem?.some(
            (e: any) => e?.groupName === 'Select All' || e === 'Select All'
          )
            ? []
            : customerGroupValueUpdateItem.map((e: any) => e?.id || e) ?? [],
          validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm:ss'),
          validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm:ss')
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalEdit()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Item Bundle'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Update Item Bundle'
              })
            )
          }
        }
      )
    },
    [customerGroupValueUpdateItem, dispatch, linkImageEdit, linkVideoEdit, mutationUpdate, refetch, toggleModalEdit]
  )

  const onDeleteData = useCallback(() => {
    mutationDelete.mutate(
      {
        id: widgetDetailIdDelete,
        widgetId,
        widgetDetailId
      },
      {
        onSuccess(data: any) {
          if (data) {
            toggleModalDelete()
            refetch()
            //set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Widget Item Bundle'
              })
            )
          }
        },
        onError(err: any) {
          console.log('<<error', err)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.message ?? 'Error Delete Widget'
            })
          )
        }
      }
    )
  }, [mutationDelete, widgetDetailIdDelete, widgetId, widgetDetailId, toggleModalDelete, refetch, dispatch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Items Bundle' />
          <MaterialReactTable
            columns={columnsBundle(
              toggleModalEditDetails,
              toggleModalViewVideoDetails,
              toggleModalDeleteWidget,
              ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
            )}
            data={data?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
            }}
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
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            rowCount={data?.total ?? 0}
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
          <ModalAddItemVideo
            openModal={openModalAddItemVideo}
            toggle={toggleModalAddItemVideo}
            options={[]}
            fetchingSubmit={false}
            optionsCustomerGroup={listCustomerGroup}
            customerGroupValue={customerGroupValueItem}
            setCustomerGroupValue={setCustomerGroupValueItem}
            setLinkVideo={setLinkVideo}
            setLinkImageThumbnail={setLinkImageThumbnail}
            linkImageThumbnail={linkImageThumbnail}
            linkVideo={linkVideo}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: any) => onSubmitFormDataAddItem(val)}
          />
          <ModalEdit
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected ?? detailBundleWidget?.data?.data}
            widgetCategory={'VIDEO'}
            optionsCustomerGroup={listCustomerGroup}
            customerGroupValue={customerGroupValueUpdateItem}
            setCustomerGroupValue={setCustomerGroupValueUpdateItem}
            optionsContent={[]}
            options={[]}
            optionsBrand={[]}
            optionsTicket={[]}
            setLinkImage={setLinkImageEdit}
            linkImage={linkImageEdit}
            optionsCategory={[]}
            validFromPage={validFromPage}
            reservation={false}
            optionsReservation={[]}
            validToPage={validToPage}
            setLinkVideo={setLinkVideoEdit}
            fetchingSubmitEdit={false}
            linkVideo={linkVideoEdit}
            setLinkImageThumbnail={setLinkImageThumbnailEdit}
            linkImageThumbnail={linkImageThumbnailEdit}
            setFormData={(val: any) => onSubmitFormDataUpdateItem(val)}
          />
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Card>
      </>
    )
  }, [
    ability,
    columnFilters,
    customerGroupValueItem,
    customerGroupValueUpdateItem,
    data?.data,
    data?.total,
    dataSelected,
    detailBundleWidget?.data?.data,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    linkImageEdit,
    linkImageThumbnail,
    linkImageThumbnailEdit,
    linkVideo,
    linkVideoEdit,
    listCustomerGroup,
    onDeleteData,
    onSubmitFormDataAddItem,
    onSubmitFormDataUpdateItem,
    openModalAddItemVideo,
    openModalDelete,
    openModalEdit,
    pagination,
    renderToolbar,
    router.pathname,
    toggleModalAddItemVideo,
    toggleModalDelete,
    toggleModalDeleteWidget,
    toggleModalEdit,
    toggleModalEditDetails,
    toggleModalViewVideoDetails,
    validFromPage,
    validToPage
  ])

  return RenderMain
}

export default MainPage
