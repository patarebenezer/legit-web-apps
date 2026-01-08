import { useContext, useState, useMemo, useCallback, useEffect } from 'react'
import { useRouter } from 'next/router'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { Box, Button, Card, Tooltip, IconButton, Breadcrumbs, Typography, Link, debounce } from '@mui/material'
import type { PaginationState } from '@tanstack/react-table'

import { Refresh } from '@mui/icons-material'

import MaterialReactTable from 'material-react-table'
import { MRT_ColumnDef } from 'material-react-table'

import { useGetListCampaign, useGetListBrand, useAddCampaign } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { OrderBy, SortBy, TCampaign } from 'src/types'
import moment from 'moment'
import { CAMPAIGN_DOMAIN, generateRandomString } from 'src/constants'
import { isEmpty } from 'lodash'

const buttonActionStyle = (theme: any, color: 'MAIN' | 'SECONDARY', size: 'MEDIUM' | 'LARGE') => {
  const bgColor = {
    MAIN: theme.palette.primary.main,
    SECONDARY: theme.palette.secondary.main
  }
  const width = {
    MEDIUM: '12ch',
    LARGE: '15ch'
  }
  return {
    backgroundColor: bgColor[color],
    borderRadius: '16px',
    color: '#fff',
    py: '4px',
    px: '11px',
    maxWidth: width[size],
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  }
}

type TagStatus = 'ACTIVE' | 'INACTIVE' | 'DRAFT'

const tagStyle = (theme: any, status: TagStatus) => {
  const bgColor = {
    ACTIVE: 'rgba(114, 225, 40, 0.25)',
    INACTIVE: 'rgba(255, 77, 73, 0.25)',
    DRAFT: 'rgba(253, 181, 40, 0.25)'
  }

  const textColor = {
    ACTIVE: '#72E128',
    INACTIVE: '#FF4D49',
    DRAFT: '#FDB528'
  }

  return {
    background: bgColor[status],
    borderRadius: '16px',
    color: textColor[status],
    py: '4px',
    px: '11px',
    maxWidth: '12ch',
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    fontWeight: '500'
  }
}

export default function MainPage() {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const [mapBrands, setMapBrands] = useState<{ [key: string]: string }>({})

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const CampaignQuery = useGetListCampaign({
    pageIndex: pagination.pageIndex,
    limit: pagination.pageSize,
    orderBy: OrderBy.createdAt,
    sortBy: SortBy.ASC,
    search: globalFilter
  })

  const campaignMutation = useAddCampaign()

  const { data: listBrands } = useGetListBrand()

  const onAddCampaign = () => {
    router.push(`/campaign/add`)
  }
  const onRefresh = () => {
    CampaignQuery.refetch()
  }

  const toEditCampaign = (campaignID: string) => {
    router.push(`/campaign/edit/${campaignID}`)
  }

  const duplicateCampaign = (payload: TCampaign) => {
    const { campaignId: _, ...rest } = payload
    const buttons =
      rest.buttons?.map((e: any) => {
        const { id: _, ...requiredFields } = e
        return { ...requiredFields }
      }) || []

    campaignMutation.mutate(
      {
        ...rest,
        buttons,
        status: 'draft',
        path: `${payload.path}${generateRandomString()}`
      },
      {
        onSuccess(data: any) {
          if (data) {
            CampaignQuery.refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Campaign Duplicated'
              })
            )
          }
        },
        onError(err: any) {
          console.log('<<error', err)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.message ?? 'Error Submit'
            })
          )
        }
      }
    )
  }

  const columns: MRT_ColumnDef<TCampaign>[] = [
    {
      accessorKey: 'campaignId',
      header: 'ACTION',
      Cell: ({ cell }) => (
        <Box
          sx={theme => buttonActionStyle(theme, 'MAIN', 'MEDIUM')}
          onClick={() => toEditCampaign(cell.getValue<string>())}
        >
          View
        </Box>
      ),
      enableColumnFilter: false,
      size: 130
    },
    {
      accessorKey: 'status',
      header: 'Status',
      Cell: ({ cell }) => (
        <Box sx={theme => tagStyle(theme, cell.getValue<string>() as TagStatus)}>{cell.getValue<string>()}</Box>
      )
    },
    {
      accessorKey: 'name',
      header: 'CAMPAIGN NAME'
    },
    {
      accessorKey: 'path',
      header: 'CAMPAIGN URL',
      Cell: ({ cell }) => {
        const url = `${CAMPAIGN_DOMAIN}/${cell.getValue<string>()}`
        return (
          <Link underline='always' color='primary' href={url} target='_blank'>
            {url}
          </Link>
        )
      }
    },
    {
      accessorKey: 'brandsId',
      header: 'BRAND',
      Cell: ({ cell }) => (
        <Box
          component='p'
          sx={{
            maxWidth: '25ch',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {cell.getValue<Array<string>>().some(e => e === 'ALL')
            ? 'ALL'
            : cell
                .getValue<Array<string>>()
                ?.map(v => mapBrands[v])
                .join(', ')}
        </Box>
      )
    },
    {
      accessorKey: 'validFrom',
      header: 'PERIOD CAMPAIGN FROM',
      Cell: ({ cell }) => (
        <span>{moment(cell.getValue<string>(), 'YYYY-MM-DD HH:mm').format('YYYY-MM-DD hh:mm A')}</span>
      )
    },
    {
      accessorKey: 'validTo',
      header: 'PERIOD CAMPAIGN TO',
      Cell: ({ cell }) => (
        <span>{moment(cell.getValue<string>(), 'YYYY-MM-DD HH:mm').format('YYYY-MM-DD hh:mm A')}</span>
      )
    },
    {
      header: 'DUPLICATE',
      Cell: ({ row }) => (
        <Box
          sx={theme => buttonActionStyle(theme, 'MAIN', 'MEDIUM')}
          onClick={() => {
            duplicateCampaign(row.original)
          }}
        >
          Duplicate
        </Box>
      ),
      enableColumnFilter: false
    }
  ]

  const renderToolbar = () => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={onRefresh}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button color='primary' onClick={onAddCampaign} variant='contained'>
            Add External Ads
          </Button>
        )}
      </Box>
    )
  }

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

  const handleChangePagination = (value: any) => {
    setPagination(value)
    setCachePagination(value)
  }

  useEffect(() => {
    if (!isEmpty(listBrands?.data?.data)) {
      const mappedBrands: { [key: string]: string } = {}
      listBrands?.data?.data?.forEach((b: any) => {
        if (b.brandId) {
          mappedBrands[b.brandId] = b.brandName as string
        }
      })

      setMapBrands(mappedBrands)
    }
  }, [listBrands?.data?.data])

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          CMS
        </Link>
        <Typography color='text.primary'>External Ads</Typography>
      </Breadcrumbs>

      <Card sx={{ marginTop: 5 }}>
        <MaterialReactTable
          columns={columns}
          data={CampaignQuery?.data?.data?.data || []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{ showColumnFilters: false, density: 'compact' }}
          manualPagination
          enableSorting={false}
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
            CampaignQuery.isError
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
          rowCount={CampaignQuery?.data?.data?.total || 0}
          state={{
            globalFilter,
            isLoading: CampaignQuery.isLoading,
            pagination,
            showAlertBanner: CampaignQuery.isError,
            showProgressBars: CampaignQuery.isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
      </Card>
    </>
  )
}
