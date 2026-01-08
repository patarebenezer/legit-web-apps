/** React Imports */
import React, { FC, useState, useCallback } from 'react'

/** Mui Imports */
import { Breadcrumbs, Typography, Stack, Card, CardHeader, Button, CardContent } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'

/** Next Imports */
import Link from 'next/link'

/** Custom Imports */
import columns from './column'
import { useGetListTable } from 'src/hooks'
import { ModalScanStorage, ModalRegister, ModalMoveStorage } from 'src/components'

/** Third Party Imports */
import MaterialReactTable from 'material-react-table'

/** Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { TApiResponseRackByCode, TDataInventory } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Storage Movement
  </Typography>
]

const MainPage: FC = () => {
  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [selectedRackScan, setSelectedRackScan] = useState<TApiResponseRackByCode | null>(null)
  const [selectedRackScanDestination, setSelectedRackScanDestination] = useState<TApiResponseRackByCode | null>(null)
  const [selectedInventory, setSelectedInventory] = useState<TDataInventory | null>(null)
  const [openModalStorage, setOpenModalStorage] = useState<boolean>(false)
  const [openModalRegister, setOpenModalRegister] = useState<boolean>(false)
  const [openModalMove, setOpenModalMove] = useState<boolean>(false)

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  /** Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onToggleModalStorage = useCallback(() => setOpenModalStorage(prev => !prev), [])
  const onToggleModalRegister = useCallback(() => setOpenModalRegister(prev => !prev), [])
  const onToggleModalMove = useCallback(() => setOpenModalMove(prev => !prev), [])

  const handleSetSelectedRack = useCallback((data: TApiResponseRackByCode | null) => {
    setSelectedRackScan(data)
  }, [])

  const handleSetSelectedRackDestination = useCallback((data: TApiResponseRackByCode | null) => {
    setSelectedRackScanDestination(data)
  }, [])

  const handleSetSelectedInventory = useCallback((data: TDataInventory | null) => {
    setSelectedInventory(data)
  }, [])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Storage Movement'
          action={
            <Button variant='contained' onClick={onToggleModalStorage}>
              Scan Storage
            </Button>
          }
        ></CardHeader>
        <CardContent>
          <MaterialReactTable
            columns={columns(pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            enableSorting={false}
            enableColumnActions={false}
            manualSorting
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
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            onColumnFiltersChange={property => {
              setColumnFilters(property)
              setPagination(prev => ({ ...prev, pageIndex: 0 }))
            }}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </CardContent>
        <ModalScanStorage
          handleClose={onToggleModalStorage}
          open={openModalStorage}
          toggleRegisterModal={onToggleModalRegister}
          toggleMoveModal={onToggleModalMove}
          handleSetSelectedRack={handleSetSelectedRack}
          selectedRackScan={selectedRackScan}
        />
        <ModalRegister
          handleClose={onToggleModalRegister}
          open={openModalRegister}
          selectedRackScan={selectedRackScan}
          handleSetSelectedRack={handleSetSelectedRack}
          selectedInventory={selectedInventory}
          handleSetSelectedInventory={handleSetSelectedInventory}
        />
        <ModalMoveStorage
          handleClose={onToggleModalMove}
          open={openModalMove}
          selectedRackScan={selectedRackScan}
          handleSetSelectedRack={handleSetSelectedRack}
          selectedRackScanDestination={selectedRackScanDestination}
          handleSetSelectedRackDestination={handleSetSelectedRackDestination}
          selectedInventory={selectedInventory}
          handleSetSelectedInventory={handleSetSelectedInventory}
        />
      </Card>
    </Stack>
  )
}

export default MainPage
