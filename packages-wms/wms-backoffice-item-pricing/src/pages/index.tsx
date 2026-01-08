/* React Imports */
import React, { useCallback, useMemo, useState, useContext, useEffect } from 'react'

/* MUI Imports */
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material'
import { FileDownloadOutlined, FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import MaterialReactTable, { MRT_ShowHideColumnsButton } from 'material-react-table'
import { useRouter } from 'next/router'
import _ from 'lodash'
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Custom Imports */
import { ModalImport } from 'src/components'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import columns from './column'
import {
  useGetListMasterPriceGroup,
  useGetListTable,
  useGetExportData,
  useGetExcelTemplate,
  useImportFile
} from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

/* Types Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { FileProp } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-pricing'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Item Pricing
  </Typography>
]

const MainPage = () => {
  /* Hooks */
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const dispatch = useAppDispatch()

  /** Vars */
  const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

  /* States */
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isModalImport, setModalImport] = useState<boolean>(false)
  const [isErrorImport, setErrorImport] = useState<boolean>(false)
  const [dataSuccessImport, setDataSuccessImport] = useState<{ isSuccess: boolean; totalRow: number }>({
    isSuccess: false,
    totalRow: 0
  })
  const [dataBinary, setDataBinary] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

  /* Queries */
  const { data: dataPriceGroup } = useGetListMasterPriceGroup()
  const listMasterPriceGroup = useMemo(() => dataPriceGroup?.data ?? [], [dataPriceGroup?.data])
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    listMasterPriceGroup,
    sorting
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const dataTableMasterPrice = useMemo(() => {
    return data?.data ?? []
  }, [data?.data])

  /** Mutaions */
  const { mutate: mutationExport, isLoading: loadingExport } = useGetExportData({ columnFilters })
  const { mutate: mutationTemplate, isLoading: loadingTemplate } = useGetExcelTemplate()
  const { mutate: mutatationImport, isLoading: loadingImport, isSuccess: isSuccessImport, status } = useImportFile()

  /** Side Effects */
  useEffect(() => {
    let temp = 0
    if (loadingImport && status === 'loading' && temp <= 100) {
      const timer = setInterval(() => {
        setProgress(oldProgress => {
          const diff = Math.random() * 10
          temp = Math.min(oldProgress + diff, 100)
          return temp
        })
      }, 20)

      if (temp === 100) {
        return () => {
          clearInterval(timer)
        }
      }
    }
  }, [isSuccessImport, loadingImport, status])

  /* Functions */
  const toggleModalImport = useCallback(() => {
    setModalImport(!isModalImport)
  }, [isModalImport])

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `WMS_MASTER_ITEM-PRICING_${dayjs().format('YYYY-MM-DD')}.xls`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: err =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, mutationExport])

  const handleDownloadTemplate = useCallback(() => {
    mutationTemplate(undefined, {
      onSuccess: data => {
        const fileName = `TEMPLATE-ITEM-PRICING_${dayjs().format('YYYY-MM-DD')}.xls`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: err =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, mutationTemplate])

  const handleImportFile = useCallback(
    (files: FileProp[]) => {
      setProgress(0)
      try {
        mutatationImport(files, {
          async onSuccess(data: any) {
            setProgress(100)
            if (data?.status === 201) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Upload File'
                })
              )
              const dataRes = JSON.parse(await data?.data.text())
              setDataSuccessImport({ isSuccess: true, totalRow: dataRes?.imported })
            } else if (data?.status === 200) {
              setErrorImport(true)
              setDataBinary(data?.data)
            } else {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error While Uploading Data'
                })
              )
              toggleModalImport()
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutatationImport, refetch, toggleModalImport]
  )

  const handleDownloadErrorFile = useCallback(() => {
    const fileName = `FILE-ERROR-ITEM-PRICING_${dayjs().format('YYYY-MM-DD')}.xls`
    const url = window.URL.createObjectURL(new Blob([dataBinary]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }, [dataBinary])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickItemPricingAction = useCallback(
    (row: any, action: string) => {
      router.push(`/wms/item-pricing/${action}/${row.product.id}`)
    },
    [router]
  )

  const renderData = () => {
    const newData = _.clone(dataTableMasterPrice)
    for (let i = 0; i < dataTableMasterPrice.length; i++) {
      const prices = dataTableMasterPrice[i].prices
      for (let j = 0; j < prices.length; j++) {
        // @ts-ignore
        newData[i][`price${prices[j].masterPriceGroupNumber}`].masterPriceGroupId = prices[j].masterPriceGroupId
        // @ts-ignore
        newData[i][`price${prices[j].masterPriceGroupNumber}`].value = prices[j].value
      }
    }
    return newData
  }
  const renderCustomColumn = () => {
    const newData = _.clone(dataTableMasterPrice)
    for (let i = 0; i < dataTableMasterPrice.length; i++) {
      const prices = dataTableMasterPrice[i].prices
      for (let j = 0; j < prices.length; j++) {
        // @ts-ignore
        newData[i][`price${prices[j].masterPriceGroupNumber}`].masterPriceGroupId = prices[j].masterPriceGroupId
        // @ts-ignore
        newData[i][`price${prices[j]?.masterPriceGroupNumber}`].value = prices[j].value
      }
    }
    const priceColumn = []

    for (let i = 0; i < listMasterPriceGroup.length; i++) {
      for (const property in newData[0]) {
        if (property.includes(`price${i + 1}`)) {
          priceColumn.push({
            accessorKey: `price${i + 1}.value`,
            header: `Price ${i + 1}`,
            enableSorting: false,
            accessorFn: (originalRow: any) => (
              <Box sx={{ color: originalRow?.prices[i]?.isUnderThreshold ? '#ecbc43' : '' }}>
                {originalRow?.prices[i]?.value == null ? '-' : `Rp ${format(originalRow?.prices[i]?.value)} `}
              </Box>
            )
          })
        }
      }
    }
    const newColumn = [
      ...columns(
        onClickItemPricingAction,
        pagination.pageIndex,
        pagination.pageSize,
        ability?.can('MANAGE', router.pathname)
      ),
      ..._.uniqBy(priceColumn, 'header')
    ]
    return newColumn
  }

  /* Render Functions */
  const renderToolbar = useCallback(() => {
    return (
      <Stack spacing={2} direction='row'>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <LoadingButton
          color='secondary'
          startIcon={<FileDownloadOutlined />}
          onClick={toggleModalImport}
          variant='outlined'
        >
          Import
        </LoadingButton>
      </Stack>
    )
  }, [refetch, toggleModalImport])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Item Pricing'
          action={
            ability?.can('MANAGE', router.pathname) && (
              <Stack direction='row' spacing={2}>
                <LoadingButton
                  loading={loadingExport}
                  color='secondary'
                  startIcon={<FileUploadOutlined />}
                  onClick={handleExportTableList}
                  variant='outlined'
                >
                  Export
                </LoadingButton>
                <Button variant='outlined' onClick={() => router.push('/wms/item-pricing/edit-pricing-group')}>
                  Edit Pricing Group
                </Button>
                <Button variant='contained' onClick={() => router.push('/wms/item-pricing/add')}>
                  Add New Item
                </Button>
              </Stack>
            )
          }
        />
        <CardContent>
          <MaterialReactTable
            columns={renderCustomColumn().length > 5 ? (renderCustomColumn() as any) : []}
            data={renderData()}
            rowNumberMode='static'
            initialState={{
              showColumnFilters: true,
              density: 'compact'
            }}
            // manualFiltering
            manualPagination
            enableSorting
            enablePinning
            enableGlobalFilter={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnActions={false}
            onSortingChange={setSorting}
            renderTopToolbarCustomActions={renderToolbar}
            // manualSorting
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
            renderToolbarInternalActions={({ table }) => {
              return (
                <>
                  <MRT_ShowHideColumnsButton table={table} />
                </>
              )
            }}
          />
        </CardContent>
        <ModalImport
          openModal={isModalImport}
          toggle={toggleModalImport}
          downloadTemplate={handleDownloadTemplate}
          handleImport={handleImportFile}
          isLoadingImport={loadingImport}
          isLoadingTemplate={loadingTemplate}
          isErrorUpload={isErrorImport}
          setErrorUpload={setErrorImport}
          dataSuccessImport={dataSuccessImport}
          setDataSuccessImport={setDataSuccessImport}
          handleDownloadErrorFile={handleDownloadErrorFile}
          progressPercentage={progress}
        />
      </Card>
    </Stack>
  )
}

export default MainPage
