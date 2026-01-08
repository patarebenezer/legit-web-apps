import React, { useCallback, useContext, useMemo, useState } from 'react'
import { Typography, Stack, Breadcrumbs, Card, CardHeader, Box } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'
import MaterialReactTable from 'material-react-table'
import column from './column'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'
import { IListOrganization } from 'src/types'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import ModalEdit from 'src/components/ModalEdit'
import { useGetListOrganization, useUpdateOrganization } from 'src/hooks'
import { isEmpty } from 'lodash'
import moment from 'moment'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/organization' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Organization Management
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)
  const dispatch = useAppDispatch()

  /* State */
  const [pagination, setPagination] = useState<PaginationState>({ pageSize: 10, pageIndex: 0 })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [showModal, setShowModal] = useState(false)
  const [selectedOrganization, setSelectedOrganization] = useState<IListOrganization>()

  /* Query API */
  const {
    data: dataOrganization,
    refetch,
    isLoading,
    isFetching,
    isError
  } = useGetListOrganization({ columnFilters, pagination })
  const mutationUpdate = useUpdateOrganization()

  /* Function */
  const onClickEditOrganization = useCallback((data: IListOrganization) => {
    setSelectedOrganization(data)
    setShowModal(true)
  }, [])

  const handleEditOrganization = useCallback(
    (data?: IListOrganization) => {
      mutationUpdate.mutate(
        { id: data?.id, isActive: !data?.isActive },
        {
          onSuccess(data) {
            if (data) {
              setSelectedOrganization(undefined)
              setShowModal(false)
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Sync Status successfully Changed'
                })
              )
            }
          }
        }
      )
    },
    [dispatch, mutationUpdate, refetch]
  )

  const renderLastSync = useMemo(
    () => (
      <Box
        sx={theme => ({
          px: '22px',
          py: '7px',
          borderRadius: '8px',
          backgroundColor: theme.palette.grey['100']
        })}
      >
        <Typography variant='button'>
          Last Sync Active:{' '}
          {moment(dataOrganization?.latestUpdate, 'YYYY-MM-DDTHH:mm:ss.SSSSSS').format('ddd, DD MMM YYYY HH:mm')}
        </Typography>
      </Box>
    ),
    [dataOrganization?.latestUpdate]
  )

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <MaterialReactTable
            columns={column(pagination.pageIndex, pagination.pageSize, canManage, onClickEditOrganization)}
            data={dataOrganization?.data ?? []}
            rowCount={dataOrganization?.totalData ?? 0}
            manualPagination
            manualFiltering
            enableColumnActions={false}
            enableSorting={false}
            muiTableBodyRowProps={{ sx: { backgroundColor: 'transparent' } }}
            renderTopToolbar={() => (
              <CardHeader
                title='Organization Management'
                action={!isEmpty(dataOrganization?.latestUpdate) && renderLastSync}
              />
            )}
            initialState={{ showColumnFilters: true, density: 'compact' }}
            onPaginationChange={setPagination}
            onColumnFiltersChange={setColumnFilters}
            state={{ pagination, columnFilters, isLoading, showProgressBars: isFetching, showAlertBanner: isError }}
          />
        </Card>
        <ModalEdit
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          data={selectedOrganization}
          onSaveChanges={handleEditOrganization}
          isLoading={mutationUpdate.isLoading}
        />
      </Stack>
    )
  }, [
    canManage,
    columnFilters,
    dataOrganization?.data,
    dataOrganization?.latestUpdate,
    dataOrganization?.totalData,
    handleEditOrganization,
    isError,
    isFetching,
    isLoading,
    mutationUpdate.isLoading,
    onClickEditOrganization,
    pagination,
    renderLastSync,
    selectedOrganization,
    showModal
  ])

  return RenderMain
}

export default MainPage
