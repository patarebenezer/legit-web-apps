/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import {
  Box,
  Button,
  CardActions,
  Grid,
  TextField,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  tableCellClasses,
  TablePagination,
  TableFooter,
  CircularProgress,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { Download } from '@mui/icons-material'

/* Third Party Imports */
import { NumericFormat, numericFormatter } from 'react-number-format'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { useForm, Controller, FormProvider } from 'react-hook-form'
import { differenceWith, isEqual } from 'lodash'
import MaterialReactTable from 'material-react-table'

/** Custom Components */
import {
  useGetListForecastResult,
  useGetExportData,
  usePostSaveResult,
  usePostAnalyzeFc,
  useGetAllBrandFcResult,
  useGetTopBrand
} from 'src/hooks'
import { FilterDialog, TablePaginationActions, TableSearch } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import SunburstChart from 'wms-backoffice/src/core/components/sunburst-chart'
import * as Utils from '@backoffice/utils'
import { columnTop5Brand } from 'src/helpers'
import colorJson from '../../helpers/color.json'
import colorDetail from '../../helpers/colorDetail.json'

/* Type Imports */
import type { IProps } from './types'
import { IFormGRFC, IProductListGRFC, Type5brand, TypeFilterMoal } from 'src/types'

const GenerateForecastAllView: React.FC<IProps> = props => {
  const { data, generatedId, startWeekDate, endWeekDate, isInActivePeriod, refetch } = props

  /* States */
  const [searchMenuQuery, setSearchMenuQuery] = useState('')
  const [productDiff, setProductDiff] = useState<IProductListGRFC[]>([])
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(10)
  const [formattedData, setFormattedData] = useState<any>(null)
  const [selectedBrandMenu, setSelectedBrandMenu] = useState<Type5brand | null>(null)
  const [indexBrand, setIndexBrand] = useState<number>(0)
  const [optionFilter, setOptionFilter] = useState<TypeFilterMoal[]>([])

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Variables */
  const status = data?.data.status || ''
  const isProcessed = ['READY_TO_ANALYZED', 'ANALYZED'].includes(status)
  const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

  /** Stores */
  const useFormMethods = useForm<IFormGRFC>({
    mode: 'all',
    reValidateMode: 'onChange',
    defaultValues: { productList: [], filterModal: [] }
  })

  const { control, watch, setValue, getValues } = useFormMethods

  const productList = watch('productList')

  /** Queries */
  const forecastResultList = useGetListForecastResult({
    id: generatedId,
    pagination: { pageIndex: page, pageSize: rowsPerPage },
    search: searchMenuQuery,
    brandList: optionFilter,
    startWeekDate,
    endWeekDate
  })

  const { data: resFcResult, isSuccess: isSuccesForeCastResult, isFetching: isFetchData } = forecastResultList

  const getAllBrandFilter = useGetAllBrandFcResult({ id: generatedId })
  const { data: resAllBrand, isSuccess: isSuccessAllBrand } = getAllBrandFilter

  const getTopBrand = useGetTopBrand({ id: generatedId })
  const { data: resTopBrand, isSuccess: isSuccessTopBrand } = getTopBrand

  /** Mutations */
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData({
    id: generatedId,
    pagination: { pageIndex: page, pageSize: rowsPerPage },
    search: searchMenuQuery,
    brandList: optionFilter,
    startWeekDate,
    endWeekDate
  })

  const { mutateAsync: mutationSaveResult, isLoading: isLoadingSaveResult } = usePostSaveResult()
  const { mutateAsync: mutationPostAnalyze, isLoading: isLoadingAnalyzeFc } = usePostAnalyzeFc()

  /** SIdeEffects */
  useEffect(() => {
    if (isSuccesForeCastResult) {
      const format = resFcResult?.data.map(el => ({
        ...el,
        percentage: el.adjustForecast / el.totalForecast
      }))
      setValue('productList', format)
      setProductDiff(format)
    }
  }, [isSuccesForeCastResult, resFcResult?.data, setValue])

  useEffect(() => {
    if (isSuccessAllBrand) {
      const format = resAllBrand?.data?.map(el => ({
        label: el,
        value: false
      }))
      setValue('filterModal', format)
    }
  }, [isSuccessAllBrand, resAllBrand?.data, setValue])

  useEffect(() => {
    if (isSuccessTopBrand) {
      const format = {
        name: '',
        color: '#FFFFFF',
        children: [
          {
            name: 'Top Five',
            size: resTopBrand?.data.topFive.length * 100,
            itemName: 'Top Five',
            color: '#314862',
            children: resTopBrand?.data.topFive.map((el, i) => ({
              name: el.brandName,
              size: el.percentage,
              itemName: `${el.percentage.toString()}%`,
              color: colorJson.color[i].color,
              children: el.topMenu.map(child => ({
                name: child.itemName,
                size: el.percentage / 0.15,
                itemName: `${child.percentage.toString()}%`,
                color: colorJson.color[i].color
              }))
            }))
          },
          {
            name: 'Others',
            size: resTopBrand?.data.others.length * 100,
            itemName: 'Others',
            color: '#93C5FD',
            children: resTopBrand?.data.others.map((el, i) => ({
              name: el.brandName,
              size: el.percentage,
              itemName: `${el.percentage.toString()}%`,
              color: colorJson.color[i].color,
              children: el.topMenu.map((child: any) => ({
                name: child.itemName,
                size: el.percentage / 0.15,
                itemName: `${child.percentage.toString()}%`,
                color: colorJson.color[i].color
              }))
            }))
          }
        ]
      }
      setFormattedData(format)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccessTopBrand, resTopBrand?.data])

  /** Functions */
  const handleSearchMenu = useCallback(
    (value: string) => {
      const payload = {
        id: generatedId,
        adjustments: differenceWith(getValues().productList, productDiff, isEqual).map(el => ({
          task_id: el.taskId,
          adjusted_menu: el.itemName,
          adjust_percentage: el.percentage.toString()
        }))
      }
      if (!isProcessed) {
        mutationSaveResult(
          { ...payload },
          {
            onSuccess: () => {
              setSearchMenuQuery(value)
              setPage(0)
            }
          }
        )
      } else {
        setSearchMenuQuery(value)
        setPage(0)
      }
    },
    [mutationSaveResult, getValues, generatedId, productDiff, isProcessed]
  )

  const debouncedHandleSearchMenu = debounce(handleSearchMenu, 1000)

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - Number(resFcResult?.total)) : 0

  const onSelectBrandMenu = (row: Type5brand, idx: number) => {
    setSelectedBrandMenu(row)
    setIndexBrand(idx)
  }

  const handleChangePage = useCallback(
    (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
      const payload = {
        id: generatedId,
        adjustments: differenceWith(getValues().productList, productDiff, isEqual).map(el => ({
          task_id: el.taskId,
          adjusted_menu: el.itemName,
          adjust_percentage: el.percentage.toString()
        }))
      }
      if (!isProcessed) {
        mutationSaveResult(
          { ...payload },
          {
            onSuccess(data) {
              if (data) {
              }
            }
          }
        )
      }
      setPage(newPage)
      setValue('productList', [])
    },
    [generatedId, getValues, mutationSaveResult, productDiff, setValue, isProcessed]
  )

  const handleChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const payload = {
        id: generatedId,
        adjustments: differenceWith(getValues().productList, productDiff, isEqual).map(el => ({
          task_id: el.taskId,
          adjusted_menu: el.itemName,
          adjust_percentage: el.percentage.toString()
        }))
      }
      if (!isProcessed) {
        mutationSaveResult(
          { ...payload },
          {
            onSuccess(data) {
              if (data) {
              }
            }
          }
        )
      }
      setRowsPerPage(parseInt(event.target.value, 10))
      setPage(0)
      setValue('productList', [])
    },
    [generatedId, getValues, mutationSaveResult, productDiff, setValue, isProcessed]
  )

  const onSubmitResult = useCallback(
    (data: IFormGRFC) => {
      const payload = {
        id: generatedId,
        status: 'READY_TO_ANALYZED',
        adjustments: differenceWith(data.productList, productDiff, isEqual).map(el => ({
          task_id: el.taskId,
          adjusted_menu: el.itemName,
          adjust_percentage: el.percentage.toString()
        }))
      }
      mutationSaveResult(
        { ...payload },
        {
          onSuccess() {
            refetch()
          }
        }
      )
    },

    [generatedId, mutationSaveResult, productDiff, refetch]
  )

  const handleExportTableList = useCallback(() => {
    mutationExport(undefined, {
      onSuccess: data => {
        const fileName = `DEMAND_PLANNER_${dayjs().format('YYYY-MM-DD')}.xls`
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

  const onClickAnalyzeForecast = useCallback(() => {
    mutationPostAnalyze(
      { id: generatedId },
      {
        onSuccess(data) {
          router.push(`/wms/demand-planner/analyze/${data.analyzeId}`)
        }
      }
    )
  }, [generatedId, mutationPostAnalyze, router])

  /** Rener Functions */
  const inputPercentage = useCallback(
    (idx: number) => {
      return (
        <Controller
          control={control}
          name={`productList.${idx}.adjustForecast`}
          defaultValue={0}
          rules={{ required: true }}
          render={({ field: { onChange, value, ...rest } }) => (
            <NumericFormat
              {...rest}
              value={value ?? 0}
              fullWidth
              disabled={isProcessed}
              className='form-control'
              customInput={TextField}
              thousandSeparator=','
              allowNegative={false}
              decimalScale={2}
              inputProps={{ style: { textAlign: 'center' } }}
              onValueChange={({ floatValue }) => {
                onChange(floatValue ?? 0)
                if (!watch(`productList.${idx}.totalForecast`)) {
                  setValue(`productList.${idx}.percentage`, floatValue ?? 0)
                } else {
                  setValue(
                    `productList.${idx}.percentage`,
                    floatValue ? floatValue / watch(`productList.${idx}.totalForecast`) : 0
                  )
                }
              }}
            />
          )}
        />
      )
    },
    [control, setValue, watch, isProcessed]
  )

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7',
      padding: '10px'
    }
  }))

  const StyledTableCellBrand = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: colorDetail.colors[indexBrand].color,
      color: theme.palette.common.white,
      padding: '10px'
    }
  }))

  /* Variables */
  const originalTotalAdjustForecast =
    resFcResult?.data.reduce((total, product) => total + product.adjustForecast, 0) ?? 0
  const grandForecastWithoutThisPage = (resFcResult?.grandForecast ?? 0) - originalTotalAdjustForecast
  const grandForecastFromAllInputs = productList.reduce((total, product) => total + product.adjustForecast, 0)
  const grandForecastWithCurrentInputValues = grandForecastWithoutThisPage + grandForecastFromAllInputs

  return (
    <React.Fragment>
      <Grid container spacing={5}>
        <Grid item xs={12} md={4}>
          <SunburstChart data={formattedData} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MaterialReactTable
            columns={columnTop5Brand(onSelectBrandMenu)}
            data={resTopBrand?.data.topFive ?? []}
            rowNumberMode='static'
            manualFiltering
            enablePagination={false}
            enableTopToolbar={false}
            enableSorting={false}
            enableColumnActions={false}
            enableBottomToolbar={false}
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
          />
        </Grid>
        <Grid item xs={12} md={4}>
          {selectedBrandMenu && (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <StyledTableCellBrand>{selectedBrandMenu?.brandName}</StyledTableCellBrand>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedBrandMenu?.topMenu.map((el, idx) => (
                    <TableRow
                      sx={{
                        '& > *': { borderBottom: 'unset' },
                        backgroundColor: colorDetail.colors[indexBrand].children[0].color,
                        color: colorDetail.colors[indexBrand].color
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography
                            variant='body2'
                            sx={{
                              color: colorDetail.colors[indexBrand].color
                            }}
                          >{`${idx + 1}. ${el.itemName}`}</Typography>
                          <Typography
                            variant='body2'
                            sx={{
                              color: colorDetail.colors[indexBrand].color
                            }}
                          >{`${format(el?.percentage)}%`}</Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Grid>
      </Grid>
      <Grid item xs={12} sx={{ mt: 5 }}>
        <Box sx={{ border: '1px solid #CBD5E1', borderRadius: '16px', overflow: 'hidden' }}>
          <Grid container spacing={5} sx={{ p: 5, alignItems: 'center' }}>
            <Grid item xs={12} md>
              <TableSearch onValueChange={debouncedHandleSearchMenu} onClear={() => handleSearchMenu('')} />
            </Grid>
            <Grid item xs={12} md='auto'>
              <Button fullWidth size='large' variant='outlined' onClick={() => setIsFilterModalOpen(true)}>
                Filter
              </Button>
            </Grid>
          </Grid>
          <TableContainer component={Paper} sx={{ mb: 8 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell align='center'>No</StyledTableCell>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell>Item Name</StyledTableCell>
                  <StyledTableCell>Brand Name</StyledTableCell>
                  <StyledTableCell align='center'>Total Forecast</StyledTableCell>
                  <StyledTableCell align='center'>Adjust Forecast</StyledTableCell>
                  <StyledTableCell align='center'>Percentage</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productList?.length ? (
                  productList.map((product, idx) => (
                    <TableRow key={`${product.itemName}-${idx}`}>
                      <TableCell align='center'>{idx + 1 + page * rowsPerPage}</TableCell>
                      <TableCell>{product.itemCode || '-'}</TableCell>
                      <TableCell>{product.itemName || '-'}</TableCell>
                      <TableCell>{product.brandName || '-'}</TableCell>
                      <TableCell align='center'>
                        {product.totalForecast != null ? format(product?.totalForecast) : '-'}
                      </TableCell>
                      <TableCell align='center' width={180}>
                        {inputPercentage(idx)}
                      </TableCell>
                      <TableCell align='center'>
                        {`${format(
                          product.adjustForecast
                            ? (product.adjustForecast / grandForecastWithCurrentInputValues) * 100
                            : 0
                        )}%`}
                      </TableCell>
                    </TableRow>
                  ))
                ) : isFetchData ? null : (
                  <TableRow>
                    <TableCell colSpan={7} align='center'>
                      <Typography fontStyle='italic' align='center'>
                        No records to display
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
                {emptyRows > 0 && (
                  <TableRow style={{ height: 53 * emptyRows }}>
                    <TableCell colSpan={7} />
                  </TableRow>
                )}
                {isFetchData && (
                  <TableRow style={{ height: 53 * emptyRows }}>
                    <TableCell colSpan={7} align='center'>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    colSpan={7}
                    count={Number(resFcResult?.total)}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                      inputProps: {
                        'aria-label': 'rows per page'
                      },
                      native: true
                    }}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                  />
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </Box>
      </Grid>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              variant='contained'
              disabled={isProcessed}
              onClick={() => onSubmitResult(getValues())}
              loading={isLoadingSaveResult}
            >
              Save Result
            </LoadingButton>
          </Grid>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              variant='outlined'
              loading={loadingExportData}
              color='secondary'
              disabled={!isProcessed}
              onClick={handleExportTableList}
              startIcon={<Download />}
            >
              Export XLS
            </LoadingButton>
          </Grid>
          <Grid item xs={12} md={4}>
            <LoadingButton
              fullWidth
              loading={isLoadingAnalyzeFc}
              variant='contained'
              disabled={!isProcessed || !isInActivePeriod}
              onClick={onClickAnalyzeForecast}
            >
              Analyze Forecast
            </LoadingButton>
          </Grid>
        </Grid>
      </CardActions>
      <FormProvider {...useFormMethods}>
        <FilterDialog
          open={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          onSubmit={(formValues: IFormGRFC) => {
            setOptionFilter(formValues.filterModal)
            setIsFilterModalOpen(false)
          }}
        />
      </FormProvider>
    </React.Fragment>
  )
}

export default GenerateForecastAllView
