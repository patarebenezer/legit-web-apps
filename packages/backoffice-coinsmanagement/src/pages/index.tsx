import { FC, useMemo, useState, useCallback, useContext } from 'react'
import columns from './column'
import { useRouter } from 'next/router'
import { useGetListTable, useGetDetailCoin, useAddProgram } from '../hook'
import { Refresh, Search } from '@mui/icons-material'
import { ModalDuplicate } from 'src/components'
import MaterialReactTable from 'material-react-table'
import { IListCoinsManagement } from '../types'
import type { PaginationState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { Box, Button, Card, CardHeader, Tooltip, IconButton, debounce, Grid, TextField } from '@mui/material'
import * as Utils from '@backoffice/utils'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutation = useAddProgram()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  //GET DETAIL COIN
  const [coinSelected, setCoinSelected] = useState<string>('')
  const { data: dataDetailCoin } = useGetDetailCoin({
    coinID: coinSelected
  })

  //STATE
  const [isModalDuplicateOpen, setIsModalDuplicateOpen] = useState<boolean>(false)
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')

  //FETCHING DATA TABLE
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    globalFilter: isDataSearchGo,
    pagination
  })

  //FUCNTIONS
  const toggleModalDuplicate = useCallback(() => {
    setIsModalDuplicateOpen(prev => !prev)
  }, [])

  const onSubmitDuplicate = useCallback(() => {
    const newData = {
      ...dataDetailCoin?.data
    }
    if (newData && newData.parentCategoryMenus) {
      delete newData.parentCategoryMenus
    }
    try {
      mutation.mutate(
        {
          ...newData,
          name: `Copy Of ${dataDetailCoin?.data?.name}`,
          status: 'draft',
          brands: dataDetailCoin?.data?.brands?.map((e: any) => e?.id),
          outlets: dataDetailCoin?.data?.outlets?.map((e: any) => e?.id),
          categoryOutlets: dataDetailCoin?.data?.categoryOutlets?.map((e: any) => e?.id),
          products: dataDetailCoin?.data?.products?.map((e: any) => e?.id),
          categories: dataDetailCoin?.data?.categoryGenerals?.map((e: any) => e?.id),
          customerTiers: dataDetailCoin?.data?.customerTiers?.map((e: any) => e?.tierId),
          customerGroups: dataDetailCoin?.data?.customerGroups?.map((e: any) => e?.id),
          excludeCustomerGroup: dataDetailCoin?.data?.excludeCustomerGroup?.map((e: any) => e?.id),
          parentCategoryMenu: dataDetailCoin?.data?.parentCategoryMenus?.map((e: any) => e),
          tiers: dataDetailCoin?.data?.tiers?.map((e: any) => ({ tierId: e.tierId, value: e.value }))
        },
        {
          onSuccess(data: any) {
            if (data) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Duplicate Program'
                })
              )
              toggleModalDuplicate()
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
  }, [dataDetailCoin?.data, dispatch, mutation, refetch, toggleModalDuplicate])

  const onClickCoinDetail = useCallback(
    (row: IListCoinsManagement) => {
      router.push(`/coins-management/detail/${row.id}/${row.status}`)
    },
    [router]
  )

  const onClickDuplicate = useCallback(
    (row: IListCoinsManagement) => {
      setCoinSelected(row?.id)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )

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
            <Button
              color='primary'
              onClick={() => {
                router.push(`/coins-management/add`)
              }}
              variant='contained'
            >
              Add Program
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
  }, [ability, isDataSearch, refetch, router])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader title='List Program Coins' />
        <MaterialReactTable
          columns={columns(onClickCoinDetail, onClickDuplicate)}
          data={data?.data ?? []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { duplicate: ability?.can('MANAGE', router.pathname) }
          }}
          manualPagination
          enableStickyHeader
          manualSorting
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
            globalFilter,
            isLoading,
            pagination,
            showAlertBanner: isError,
            showProgressBars: isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
        <ModalDuplicate
          isModalDuplicateOpen={isModalDuplicateOpen}
          toggleModalDuplicate={toggleModalDuplicate}
          onSubmitDuplicate={onSubmitDuplicate}
        />
      </Card>
    )
  }, [
    onClickCoinDetail,
    onClickDuplicate,
    data?.data,
    data?.total,
    ability,
    router.pathname,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDuplicateOpen,
    toggleModalDuplicate,
    onSubmitDuplicate
  ])

  return RenderMain
}

export default MainPage
