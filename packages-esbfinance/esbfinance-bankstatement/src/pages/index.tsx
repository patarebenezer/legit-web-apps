import React, { FC, useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useRouter } from 'next/router'
import { ModalAdd } from '../components'

import { useGetListTable, useAddBrand } from '../hooks'
import { Button, Card, CardHeader, Grid, TextField } from '@mui/material'
import { useAppDispatch } from 'esbfinance/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IListBankStatement } from 'src/types'
import { FileUpload } from '@mui/icons-material'
// import DatePicker from 'react-datepicker';

type IFormValues = {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  file: string
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutation = useAddBrand()

  const dispatch = useAppDispatch()

  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dataNow = yyyy + '-' + mm + '-' + dd

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [isLoadingModal, setIsLoadingModal] = useState<boolean>(false)
  const [uploadFrom, setUploadFrom] = useState<string>(dataNow)
  const [uploadTo, setUploadTo] = useState<string>(dataNow)
  const [uploadFromTemp, setUploadFromTemp] = useState<string>(dataNow)
  const [uploadToTemp, setUploadToTemp] = useState<string>(dataNow)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListTable({
    uploadFrom,
    uploadTo,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const toggleModalEditDetails = useCallback(
    (row: IListBankStatement) => {
      router.push(`/bank-statement/detail/${row.filename}`)
    },
    [router]
  )

  const actionGetData = () => {
    setUploadFrom(uploadFromTemp)
    setUploadTo(uploadToTemp)
  }

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      try {
        setIsLoadingModal(true)
        mutation.mutate(
          {
            ...val
          },
          {
            onSuccess(data) {
              if (data) {
                setIsLoadingModal(false)
                toggleModalAdd()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Upload Bank Statement'
                  })
                )
                refetch()
              } else {
                setIsLoadingModal(false)
                toggleModalAdd()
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
    },
    [dispatch, mutation, toggleModalAdd, refetch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={2} style={{ padding: '10px' }}>
        <Grid item xs={5}>
          <Button color='primary' onClick={toggleModalAdd} startIcon={<FileUpload />} variant='contained'>
            Upload
          </Button>
        </Grid>
        <Grid item xs={3}>
          <TextField
            id='date'
            label='Upload From'
            type='date'
            size='small'
            defaultValue={uploadFrom}
            fullWidth
            InputLabelProps={{
              shrink: true
            }}
            onChange={e => {
              setUploadFromTemp(e.target.value)
            }}
            color='primary'
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            id='date'
            label='Upload To'
            type='date'
            size='small'
            defaultValue={uploadTo}
            fullWidth
            InputLabelProps={{
              shrink: true
            }}
            onChange={e => {
              setUploadToTemp(e.target.value)
            }}
            color='primary'
          />
        </Grid>
        <Grid item xs={'auto'}>
          <Button color='primary' onClick={() => actionGetData()} variant='contained'>
            Go
          </Button>
        </Grid>
      </Grid>
    )
  }, [toggleModalAdd, actionGetData])

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Uploaded Bank Statement' />
          <MaterialReactTable
            columns={columns(toggleModalEditDetails, data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            // enableRowNumbers
            enableStickyHeader
            enableStickyFooter
            enableFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 ? '#ebebf4' : '',

                cursor: 'pointer'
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
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalRows ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />

          <ModalAdd
            openModal={openModalAdd}
            isLoading={isLoadingModal}
            toggle={toggleModalAdd}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
        </Card>
      </>
    )
  }, [
    isLoading,
    toggleModalEditDetails,
    data?.data,
    data?.totalRows,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    onSubmitFormData,
    actionGetData
  ])

  return RenderMain
}

export default MainPage
