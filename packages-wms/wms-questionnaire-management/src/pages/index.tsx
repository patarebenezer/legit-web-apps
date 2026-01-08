/* React Imports */
import React, { useContext, useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, Button, Typography, Stack, Breadcrumbs } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import columns from './column'
import {
  useDeleteQuestionnaire,
  useDuplicateQuestionnaire,
  useGetListDepartment,
  useGetListQuestionnaire
} from 'src/hooks'
import { IDepartementType, IListQuestionnaire } from 'src/types'
import ModalConfirmAction, { ModalCustomProps } from 'src/components/ModalConfirmAction'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/questionnaire-management' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Questionnaire Management
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [openModalConfirmAction, setOpenModalConfirmAction] = useState(false)
  const [modalState, setModalState] = useState<ModalCustomProps>({
    title: '',
    textInfo: ''
  })
  const [listDepartment, setListDepartment] = useState<IDepartementType[]>([])

  /* Hooks API */
  useGetListDepartment({ setListDepartment })
  const { data: dataQuestionnaire, refetch } = useGetListQuestionnaire({ columnFilters, pagination })
  const mutationDelete = useDeleteQuestionnaire()
  const mutationDuplicate = useDuplicateQuestionnaire()

  /* Function */
  const handleDeleteuestionnaire = useCallback(
    (data: IListQuestionnaire) => {
      setOpenModalConfirmAction(true)
      setModalState({
        title: 'Delete Questionnaire?',
        textInfo: `Are you sure want to delete this "${data.name}" questionnaire?`,
        negativeText: 'Check Again',
        negativeColor: 'primary',
        negativeVariant: 'text',
        negativeAction: () => setOpenModalConfirmAction(false),
        positiveText: 'Delete',
        positiveColor: 'error',
        positiveVariant: 'contained',
        positiveAction: () => {
          setOpenModalConfirmAction(false)
          mutationDelete.mutate(data.id, {
            onSuccess: val => {
              if (val) {
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Questionnaire Successfully Deleted'
                  })
                )
              }
            }
          })
        }
      })
    },
    [dispatch, mutationDelete, refetch]
  )

  const handleDuplicateQuestionnaire = useCallback(
    (data: IListQuestionnaire) => {
      mutationDuplicate.mutate(data.id, {
        onSuccess: val => {
          if (val) {
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Questionnaire Successfully Duplicated'
              })
            )
          }
        }
      })
    },
    [dispatch, mutationDuplicate, refetch]
  )

  const onClickAction = useCallback(
    (row: IListQuestionnaire, action: string) => {
      if (action === 'edit') {
        router.push(`/wms/questionnaire-management/${action}/${row.id}`)
      } else if (action === 'duplicate') {
        handleDuplicateQuestionnaire(row)
      } else {
        handleDeleteuestionnaire(row)
      }
    },
    [handleDeleteuestionnaire, handleDuplicateQuestionnaire, router]
  )

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Questionnaire Management'
            {...(ability?.can('MANAGE', router.pathname)
              ? {
                  action: (
                    <Stack direction='row'>
                      <Button
                        color='primary'
                        onClick={() => {
                          router.push('/wms/questionnaire-management/add')
                        }}
                        variant='contained'
                      >
                        Add New
                      </Button>
                    </Stack>
                  )
                }
              : {})}
          />
          <MaterialReactTable
            columns={columns(
              onClickAction,
              pagination.pageIndex,
              pagination.pageSize,
              Boolean(ability?.can('MANAGE', router.pathname)),
              listDepartment
            )}
            data={dataQuestionnaire?.data ?? []}
            rowCount={dataQuestionnaire?.totalData ?? 0}
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            enableSorting={false}
            enableColumnActions={false}
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF',
                cursor: 'pointer'
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            onColumnFiltersChange={property => {
              setColumnFilters(property)
              setPagination(prev => ({ ...prev, pageIndex: 0 }))
            }}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            state={{
              pagination,
              showAlertBanner: false,
              showProgressBars: false,
              columnFilters
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
        <ModalConfirmAction
          isOpen={openModalConfirmAction}
          onClose={() => setOpenModalConfirmAction(false)}
          {...modalState}
        />
      </Stack>
    )
  }, [
    ability,
    router,
    onClickAction,
    pagination,
    listDepartment,
    dataQuestionnaire?.data,
    dataQuestionnaire?.totalData,
    columnFilters,
    openModalConfirmAction,
    modalState
  ])

  return RenderMain
}

export default MainPage
