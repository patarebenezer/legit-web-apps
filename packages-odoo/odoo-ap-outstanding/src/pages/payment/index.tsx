import React, { FC, useMemo, useState, useEffect, useCallback } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid, Button } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { useGetPayment, useRefreshToken, useCreatePayment } from 'src/hooks'
import { filterInteger, filterString, refreshToken } from 'src/utils'
import { ModalPayment } from 'src/components'
import { bodyDataPayment } from 'src/types'
import { utilActions } from '../../../../odoo-utils/src/index'
import { uniqBy } from 'lodash'

const breadcrumbs = [
  <Typography key='3' fontWeight='600'>
    Payment
  </Typography>
]

const MainPage: FC<{}> = () => {
  const dispatch = useAppDispatch()
  const mutation = useRefreshToken()
  const createPayment = useCreatePayment()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [dataPayment, setDataPayment] = useState<any>([])
  const [isCreatePayment, setIsCreatePayment] = useState<boolean>(false)
  const [urlPaymentOdoo, setUrlPaymentOdoo] = useState<any[]>([])
  const [isCreatePaymentComplete, setIsCreatePaymentComplete] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])

  const dataTable = useGetPayment({
    pageSize: pagination.pageSize,
    page: pagination.pageIndex,
    idOdooVendorPayment: filterInteger('id_odoo_vendor_payment', columnFilters),
    voucherNo: filterString('voucher_no', columnFilters),
    siteCode: authRedux.site_code,
    qtyVouchered: filterInteger('qty_vouchered', columnFilters),
    vendorName: filterString('vendor_name', columnFilters),
    poNum: filterString('po_num', columnFilters),
    poLine: filterInteger('po_line', columnFilters),
    itemCode: filterString('item_code', columnFilters),
    itemDesc: filterString('item_desc', columnFilters),
    qty: filterInteger('qty', columnFilters),
    qtyReceived: filterInteger('qty_received', columnFilters),
    unitPrice: filterInteger('unit_price', columnFilters),
    subtotalPrice: filterInteger('subtotal_price', columnFilters)
  })
  const { data, isError, refetch, isFetching, isLoading } = dataTable

  const RenderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Button
          sx={{
            backgroundColor: '#b95b8c',
            ml: 5,
            color: '#fff',
            ':hover': { backgroundColor: '#a02866' }
          }}
          onClick={() => {
            if (
              uniqBy(
                table.getSelectedRowModel().flatRows.map((row: any) => row.original),
                'site_code'
              ).length > 1
            ) {
              dispatch(
                utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'cannot create payment with different site'
                })
              )
            } else {
              setOpenModal(true)
              setDataPayment(table.getSelectedRowModel().flatRows.map((row: any) => row.original))
              setIsCreatePaymentComplete(false)
            }
          }}
          disabled={table.getSelectedRowModel().flatRows.map((row: any) => row.original).length === 0}
          color='inherit'
          variant='contained'
        >
          Create Payment
        </Button>
      )
    },
    [dispatch]
  )

  const handleSubmitPayment = useCallback(
    (val: bodyDataPayment) => {
      try {
        setIsCreatePayment(true)
        createPayment.mutate(val, {
          onSuccess(data) {
            if (data.code === 201) {
              setIsCreatePayment(false)
              setIsCreatePaymentComplete(true)
              refetch()
              setRowSelection({})
              setUrlPaymentOdoo(
                data.message
                  .filter((_: string, index: number, array: any) => {
                    return index + 1 < array.length
                  })
                  .map((value: string, index: number) => {
                    return {
                      po_num: dataPayment.length ? dataPayment[index].po_num : '',
                      url: value
                    }
                  })
              )
              dispatch(
                utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: data.message
                })
              )
            } else {
              dispatch(
                utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: data.message
                })
              )
            }
          },
          onError(error) {
            console.log(error)
            setIsCreatePaymentComplete(false)
            setIsCreatePayment(false)
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'error',
                msg: `${error}`
              })
            )
          }
        })
      } catch (error) {
        console.log(error)
        setIsCreatePaymentComplete(false)
        setIsCreatePayment(false)
      }
    },
    [createPayment, dataPayment, dispatch, refetch]
  )

  useEffect(() => {
    if (data) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Grid container spacing={5} sx={{ p: 2 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <CardHeader title='Payment' />
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columns()}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableStickyHeader
            enableStickyFooter
            enableRowSelection
            getRowId={(row: any) => row.uuid_row}
            muiSelectAllCheckboxProps={({ table }) => ({
              sx: { color: '#b95b8c !important' },
              onChange: () => {
                if (table.getSelectedRowModel().rows.length === 0) {
                  let object = Object.fromEntries(
                    table
                      .getRowModel()
                      .rows.filter((row: any) => row.original.id_odoo_vendor_payment === null)
                      .map((row: any) => {
                        return { [row.original.uuid_row]: true }
                      })
                      .flatMap(Object.entries)
                  )
                  setRowSelection(object)
                } else {
                  setRowSelection({})
                }
              }
            })}
            muiSelectCheckboxProps={({ row, table }) => ({
              disabled: row.original.id_odoo_vendor_payment !== null ? true : false,
              sx: {
                color: row.original.id_odoo_vendor_payment !== null ? '#BDBDBD' : '#b95b8c !important',
                cursor: row.original.id_odoo_vendor_payment !== null ? 'default' : 'pointer',
                opacity: row.original.id_odoo_vendor_payment !== null ? '0.7' : '2',
                '& .PrivateSwitchBase-input': {
                  width: 'auto',
                  height: 'auto',
                  top: 'auto',
                  left: 'auto',
                  opacity: '0.7',
                  visibility: 'hidden',

                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    background: row.original.id_odoo_vendor_payment !== null ? '#BDBDBD' : '',
                    height: '100%',
                    width: '100%',
                    visibility: 'visible'
                  }
                }
              }
            })}
            onRowSelectionChange={setRowSelection}
            muiLinearProgressProps={({}) => ({
              color: 'inherit',
              sx: { color: '#b95b8c !important' }
            })}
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
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            renderTopToolbarCustomActions={RenderToolbar}
            rowCount={data?.totalFilter ?? 0}
            state={{
              pagination,
              showProgressBars: isFetching,
              isLoading,
              showAlertBanner: isError,
              rowSelection
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <ModalPayment
          openModal={openModal}
          toggle={() => setOpenModal(false)}
          dataPayment={dataPayment}
          setFormData={(val: any) => {
            handleSubmitPayment(val)
          }}
          urlPayment={urlPaymentOdoo}
          isCreatePaymentComplete={isCreatePaymentComplete}
          isCreatePayment={isCreatePayment}
        />
      </>
    )
  }, [
    RenderToolbar,
    data?.data,
    data?.totalFilter,
    dataPayment,
    handleSubmitPayment,
    isCreatePayment,
    isCreatePaymentComplete,
    isError,
    isFetching,
    isLoading,
    openModal,
    pagination,
    rowSelection,
    urlPaymentOdoo
  ])

  return RenderMain
}

export default MainPage
