import React, { useMemo, useCallback, useEffect, useState, SyntheticEvent, useContext } from 'react'
import {
  Button,
  Box,
  Grid,
  TextField,
  CardHeader,
  CardContent,
  DialogContent,
  FormHelperText,
  Typography,
  Card,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  debounce,
  Divider,
  Menu,
  MenuItem
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import * as Utils from '@backoffice/utils'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import MaterialReactTable from 'material-react-table'
import {
  useGetDetailCustomerGroup,
  useGenerateCustomerList,
  useGetListBrand,
  useGetListCategory,
  useGetListCategoryOutlet,
  useGetListPreferences,
  useUpdateCustomerGroup,
  useGetListTableDetailCustomerGroup,
  useUploadCustomerList,
  useDeleteCustomer,
  useExportFile,
  useGetListVoucher,
  useGetDropdownContent
} from 'src/hooks'
import columns from './columnCust'
import { IData, IListCustomerList, IPropsGenerateCustomerList } from 'src/types'
import { isEmpty, toString } from 'lodash'
import { ModalAddCustomer, ModalDeleteCustomer, ModalInfo, ModalUpload } from 'src/components'
import { FileUploadOutlined, Search } from '@mui/icons-material'
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import LinearProgress from '@mui/material/LinearProgress'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import moment from 'moment'
interface IFormInput {
  groupName: string | null
  groupDescription: string | null
  status: string | null
  mediaSource: string | null
  mediaUrl: string | null
  sourceData: string | null
  generateGroup: any
  idUrl: any
}

interface IFormInputGenerate {
  ageFrom?: number | null
  ageTo?: number | null
  brandIds?: any
  categoryIds?: any
  categoryOutletIds?: any
  automaticInsert?: any
  frequencyFrom?: number | null
  frequencyTo?: number | null
  gender?: string | null
  startDate?: string | null
  endDate?: string | null
  preferenceIds?: any
  spendingFrom?: number | null
  spendingTo?: number | null
  voucherId?: string | null
  voucherCode?: string | null
  statusVoucher?: string | null
  startLastTransaction?: string | null
  endLastTransaction?: string | null
}

type IProps = {
  groupID: string
  status: string
}

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  }
}

export function EditCustomerGroup(props: IProps) {
  //props
  const { groupID, status } = props

  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const [isGenerate, setIsGenerate] = useState<boolean>(true)
  const mutationExport = useExportFile({ groupID, isGenerate })
  const mutationDelete = useDeleteCustomer()
  const mutation = useUpdateCustomerGroup({ groupID: groupID })
  const { data: listBrand } = useGetListBrand()
  const { data: listPreferences } = useGetListPreferences()
  const { data: listCategory } = useGetListCategory()
  const { data: listCategoryOutlet } = useGetListCategoryOutlet()
  const { data: dataDetailCustomerGroup } = useGetDetailCustomerGroup({
    groupID: groupID
  })
  const { data: listVoucher } = useGetListVoucher()
  const { data: dataDropdownContent } = useGetDropdownContent()
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 })
  const [sortingTable2, setSortingTable2] = useState<SortingState>([])
  const [paginationTable2, setPaginationTable2] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 })
  const [dataCustList, setDataCustList] = useState<any>([])
  const [dataCustList2, setDataCustList2] = useState<boolean>(false)
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [fields, setFields] = useState<any>({
    ageFrom: null,
    ageTo: null,
    frequencyFrom: null,
    frequencyTo: null,
    spendingFrom: null,
    spendingTo: null,
    brandIds: [],
    categoryIds: [],
    categoryOutletIds: [],
    preferenceIds: [],
    gender: null,
    startDate: null,
    endDate: null,
    voucherId: null,
    voucherCode: null,
    statusVoucher: null,
    startLastTransaction: null,
    endLastTransaction: null
  })

  const [fields2, setFields2] = useState<any>({
    ageFrom: null,
    ageTo: null,
    frequencyFrom: null,
    frequencyTo: null,
    spendingFrom: null,
    spendingTo: null,
    brandIds: [],
    categoryIds: [],
    categoryOutletIds: [],
    preferenceIds: [],
    gender: null,
    startDate: null,
    endDate: null,
    voucherId: null,
    voucherCode: null,
    statusVoucher: null,
    startLastTransaction: null,
    endLastTransaction: null
  })

  const [openModalInfo, setOpenModalInfo] = useState<boolean>(false)
  const toggleModalInfo = useCallback(() => {
    setOpenModalInfo(!openModalInfo)
  }, [openModalInfo])
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])
  const [generateOnClick, setGenerateOnClick] = useState<boolean>(false)
  const [uploadOnClick, setUploadOnClick] = useState<boolean>(false)
  const [fetchingAddCustomer, setFetchingAddCustomer] = useState<boolean>(false)
  const [generateGroupsDefault, setGenerateGroupsDefault] = useState<any>([])
  const [generateGroups, setGenerateGroups] = useState<any>([])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePaginationTable2, setCachePaginationTable2] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [openModalAddCustomer, setOpenModalAddCustomer] = useState<boolean>(false)
  const toggleModalAddCustomer = useCallback(() => {
    setOpenModalAddCustomer(!openModalAddCustomer)
  }, [openModalAddCustomer])
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [customerSelected, setCustomerSelected] = useState<any>()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isPartnership, setIsPartnership] = useState<boolean>(false)
  const [automaticInsert, setAutomaticInsert] = useState<boolean>(false)

  const {
    register,
    setValue,
    clearErrors,
    watch,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IData>()

  const watchState = watch()

  useEffect(() => {
    // what to do set value link image sama partnership swicth sama formnya
    if (!isEmpty(dataDetailCustomerGroup?.data)) {
      setValue('groupName', dataDetailCustomerGroup?.data?.groupName)
      setValue('groupDescription', dataDetailCustomerGroup?.data?.groupDescription)
      setValue('status', dataDetailCustomerGroup?.data?.status)
      setValue('mediaSource', dataDetailCustomerGroup?.data?.mediaSource)
      setValue('mediaUrl', dataDetailCustomerGroup?.data?.mediaUrl)
      setDataCustList(data)
      const cacheBrands: any[] = []
      const cacheCategoryGenerals: any[] = []
      const cacheCategoryOutlets: any[] = []
      const cachePreferences: any[] = []
      for (const x in dataDetailCustomerGroup?.data?.generateGroup?.brandIds) {
        for (const y in listBrand?.data) {
          if (dataDetailCustomerGroup?.data?.generateGroup?.brandIds[x] === listBrand?.data[y].brandId) {
            cacheBrands.push(listBrand?.data[y])
          }
        }
      }
      for (const x in dataDetailCustomerGroup?.data?.generateGroup?.categoryIds) {
        for (const y in listCategory?.data) {
          if (dataDetailCustomerGroup?.data?.generateGroup?.categoryIds[x] === listCategory?.data[y].categoryId) {
            cacheCategoryGenerals.push(listCategory?.data[y])
          }
        }
      }
      for (const x in dataDetailCustomerGroup?.data?.generateGroup?.categoryOutletIds) {
        for (const y in listCategoryOutlet?.data?.data) {
          if (
            dataDetailCustomerGroup?.data?.generateGroup?.categoryOutletIds[x] === listCategoryOutlet?.data?.data[y].id
          ) {
            cacheCategoryOutlets.push(listCategoryOutlet?.data?.data[y])
          }
        }
      }
      for (const x in dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds) {
        for (const y in listPreferences?.data) {
          if (
            dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds[x] === listPreferences?.data[y].preferenceId
          ) {
            cachePreferences.push(listPreferences?.data[y])
          }
        }
      }
      setFields({
        ageFrom: dataDetailCustomerGroup?.data?.generateGroup?.ageFrom,
        ageTo: dataDetailCustomerGroup?.data?.generateGroup?.ageTo,
        frequencyFrom: dataDetailCustomerGroup?.data?.generateGroup?.frequencyFrom,
        frequencyTo: dataDetailCustomerGroup?.data?.generateGroup?.frequencyTo,
        spendingFrom: dataDetailCustomerGroup?.data?.generateGroup?.spendingFrom,
        spendingTo: dataDetailCustomerGroup?.data?.generateGroup?.spendingTo,
        brandIds: dataDetailCustomerGroup?.data?.generateGroup?.brandIds
          ? listBrand?.data?.filter(
              (_e: { brandId: number }) =>
                dataDetailCustomerGroup?.data?.generateGroup?.brandIds?.find((_f: any) => Number(_f) === _e?.brandId)
            )
          : dataDetailCustomerGroup?.data?.generateGroup?.brandIds,
        categoryIds: dataDetailCustomerGroup?.data?.generateGroup?.categoryIds
          ? listCategory?.data?.filter(
              (_e: { categoryId: number }) =>
                dataDetailCustomerGroup?.data?.generateGroup?.categoryIds?.find(
                  (_f: any) => Number(_f) === _e?.categoryId
                )
            )
          : dataDetailCustomerGroup?.data?.generateGroup?.categoryIds,
        categoryOutletIds: dataDetailCustomerGroup?.data?.generateGroup?.categoryOutletIds
          ? cacheCategoryOutlets
          : dataDetailCustomerGroup?.data?.generateGroup?.categoryOutletIds,
        preferenceIds: dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds
          ? listPreferences?.data?.filter(
              (_e: { preferenceId: number }) =>
                dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds?.find(
                  (_f: any) => Number(_f) === _e?.preferenceId
                )
            )
          : dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds,
        gender: dataDetailCustomerGroup?.data?.generateGroup?.gender,
        startDate: dataDetailCustomerGroup?.data?.generateGroup?.startDate,
        endDate: dataDetailCustomerGroup?.data?.generateGroup?.endDate,
        voucherCode: dataDetailCustomerGroup?.data?.generateGroup?.voucherCode,
        voucherId: dataDetailCustomerGroup?.data?.generateGroup?.voucherId,
        statusVoucher: dataDetailCustomerGroup?.data?.generateGroup?.statusVoucher,
        startLastTransaction: dataDetailCustomerGroup?.data?.generateGroup?.startLastTransaction
          ? moment(dataDetailCustomerGroup?.data?.generateGroup?.startLastTransaction).format('YYYY-MM-DD')
          : null,
        endLastTransaction: dataDetailCustomerGroup?.data?.generateGroup?.endLastTransaction
          ? moment(dataDetailCustomerGroup?.data?.generateGroup?.endLastTransaction).format('YYYY-MM-DD')
          : null
      })

      setGenerateGroupsDefault({
        ageFrom: dataDetailCustomerGroup?.data?.generateGroup?.ageFrom,
        ageTo: dataDetailCustomerGroup?.data?.generateGroup?.ageTo,
        frequencyFrom: dataDetailCustomerGroup?.data?.generateGroup?.frequencyFrom,
        frequencyTo: dataDetailCustomerGroup?.data?.generateGroup?.frequencyTo,
        spendingFrom: dataDetailCustomerGroup?.data?.generateGroup?.spendingFrom,
        spendingTo: dataDetailCustomerGroup?.data?.generateGroup?.spendingTo,
        brandIds: dataDetailCustomerGroup?.data?.generateGroup?.brandIds,
        categoryIds: dataDetailCustomerGroup?.data?.generateGroup?.categoryIds,
        categoryOutletIds: dataDetailCustomerGroup?.data?.generateGroup?.categoryOutletIds,
        preferenceIds: dataDetailCustomerGroup?.data?.generateGroup?.preferenceIds,
        gender: dataDetailCustomerGroup?.data?.generateGroup?.gender,
        startDate: dataDetailCustomerGroup?.data?.generateGroup?.startDate,
        endDate: dataDetailCustomerGroup?.data?.generateGroup?.endDate,
        voucherCode: dataDetailCustomerGroup?.data?.generateGroup?.voucherCode,
        voucherId: dataDetailCustomerGroup?.data?.generateGroup?.voucherId,
        statusVoucher: dataDetailCustomerGroup?.data?.generateGroup?.statusVoucher,
        startLastTransaction: dataDetailCustomerGroup?.data?.generateGroup?.startLastTransaction
          ? moment(dataDetailCustomerGroup?.data?.generateGroup?.startLastTransaction).format('YYYY-MM-DD')
          : null,
        endLastTransaction: dataDetailCustomerGroup?.data?.generateGroup?.endLastTransaction
          ? moment(dataDetailCustomerGroup?.data?.generateGroup?.endLastTransaction).format('YYYY-MM-DD')
          : null
      })
      if (isGenerate) {
        setLinkDocument(dataDetailCustomerGroup?.data?.urlUpload)
      }
      setGenerateOnClick(dataDetailCustomerGroup?.data?.sourceData === 'upload' ? false : true ?? null)
      setUploadOnClick(dataDetailCustomerGroup?.data?.sourceData === 'upload' ? true : false ?? null)
    }
  }, [
    dataDetailCustomerGroup?.data,
    isGenerate,
    listBrand?.data,
    listCategory?.data,
    listCategoryOutlet?.data?.data,
    listPreferences?.data,
    setValue
  ])

  useEffect(() => {
    if (!isEmpty(dataDetailCustomerGroup?.data)) {
      setAutomaticInsert(dataDetailCustomerGroup?.data?.isAuto)
    }
  }, [dataDetailCustomerGroup?.data?.isAuto])

  const mutationGenerate = useGenerateCustomerList({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    generateGroups
  })

  const mutationUpload = useUploadCustomerList({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    urlUpload:
      linkDocument?.data?.data?.id !== null || linkDocument?.data?.data?.id !== ''
        ? linkDocument?.data?.data?.id
        : linkDocument
        ? linkDocument
        : dataDetailCustomerGroup?.data?.urlUpload !== null || dataDetailCustomerGroup?.data?.urlUpload !== ''
        ? dataDetailCustomerGroup?.data?.urlUpload
        : null
  })

  const {
    data: dataGeneate,
    isError: isErrorGenerate,
    isFetching: isFetchingGenerate,
    isLoading: isLoadingGenerate,
    refetch: refetchGenerate
  } = mutationGenerate

  const dataTable: any = useGetListTableDetailCustomerGroup({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    groupID
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onSubmitDelete = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          tagId: groupID,
          userIds: [toString(customerSelected)] ?? []
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Customer'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>delete', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>delete', error)
    }
  }, [dispatch, mutationDelete, toggleModalDelete, customerSelected, refetch, groupID])

  const {
    data: dataUpload,
    isError: isErrorUpload,
    isFetching: isFetchingUpload,
    isLoading: isLoadingUpload,
    refetch: refetchUpload
  } = mutationUpload

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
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
        var mobPhone = value?.replace(/^0+/, '')
        setGlobalFilter(mobPhone.replace(/[-]/g, ''))
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)
      mutationExport.mutate(
        isGenerate
          ? {
              limit: pagination.pageSize,
              orderBy: 'createdAt',
              pageIndex: pagination.pageIndex,
              ...(globalFilter !== '' ? { search: globalFilter } : {}),
              sortBy: 'asc',
              type: type
            }
          : {
              type: type,
              data: {
                ...(generateGroups?.ageFrom !== null ? { ageFrom: generateGroups?.ageFrom } : {}),
                ...(generateGroups?.ageTo !== null ? { ageTo: generateGroups?.ageTo } : {}),
                ...(generateGroups?.brandIds
                  ? generateGroups?.brandIds.length !== 0
                    ? { brandIds: generateGroups?.brandIds }
                    : {}
                  : {}),
                ...(generateGroups?.categoryIds
                  ? generateGroups?.categoryIds.length !== 0
                    ? { categoryIds: generateGroups?.categoryIds }
                    : {}
                  : {}),
                ...(generateGroups?.categoryOutletIds
                  ? generateGroups?.categoryOutletIds.length !== 0
                    ? { categoryOutletIds: generateGroups?.categoryOutletIds }
                    : {}
                  : {}),
                ...(generateGroups?.frequencyFrom !== null ? { frequencyFrom: generateGroups?.frequencyFrom } : {}),
                ...(generateGroups?.frequencyTo !== null ? { frequencyTo: generateGroups?.frequencyTo } : {}),
                ...(generateGroups?.gender !== null ? { gender: generateGroups?.gender } : {}),
                ...(generateGroups?.startDate !== null ? { startDate: generateGroups?.startDate } : {}),
                ...(generateGroups?.endDate !== null ? { endDate: generateGroups?.endDate } : {}),
                ...(generateGroups?.preferenceIds
                  ? generateGroups?.preferenceIds.length !== 0
                    ? { preferenceIds: generateGroups?.preferenceIds }
                    : {}
                  : {}),
                ...(generateGroups?.spendingFrom !== null ? { spendingFrom: generateGroups?.spendingFrom } : {}),
                ...(generateGroups?.spendingTo !== null ? { spendingTo: generateGroups?.spendingTo } : {}),
                ...(generateGroups?.statusVoucher !== null ? { statusVoucher: generateGroups?.statusVoucher } : {}),
                ...(generateGroups?.voucherCode !== null ? { voucherCode: generateGroups?.voucherCode } : {}),
                ...(generateGroups?.voucherId !== null ? { voucherId: generateGroups?.voucherId } : {}),
                ...(generateGroups?.startLastTransaction !== null
                  ? { startLastTransaction: generateGroups?.startLastTransaction + ' 00:00:00' }
                  : {}),
                ...(generateGroups?.endLastTransaction !== null
                  ? { endLastTransaction: generateGroups?.endLastTransaction + ' 00:00:00' }
                  : {}),
                ...(globalFilter !== '' ? { search: globalFilter } : {}),
                limit: pagination.pageSize,
                pageIndex: pagination.pageIndex
              }
            },
        {
          onSuccess(response: any) {
            if (response) {
              const groupName = dataDetailCustomerGroup?.data?.groupName
              const fileName = `${groupName}.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [
      mutationExport,
      isGenerate,
      pagination.pageSize,
      pagination.pageIndex,
      globalFilter,
      generateGroups?.ageFrom,
      generateGroups?.ageTo,
      generateGroups?.brandIds,
      generateGroups?.categoryIds,
      generateGroups?.categoryOutletIds,
      generateGroups?.frequencyFrom,
      generateGroups?.frequencyTo,
      generateGroups?.gender,
      generateGroups?.startDate,
      generateGroups?.endDate,
      generateGroups?.preferenceIds,
      generateGroups?.spendingFrom,
      generateGroups?.spendingTo,
      generateGroups?.statusVoucher,
      generateGroups?.voucherCode,
      generateGroups?.voucherId,
      generateGroups?.startLastTransaction,
      generateGroups?.endLastTransaction,
      dataDetailCustomerGroup?.data?.groupName,
      dispatch
    ]
  )

  const renderToolbar = useCallback(() => {
    if (ability?.can('MANAGE', '/' + router.pathname.split('/')[1])) {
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
            <Button
              disabled={mutationExport?.isLoading}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              onClick={handleDropdownOpen}
            >
              Export
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handleDropdownClose()}
              sx={{ '& .MuiMenu-paper': { width: 230 } }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
            >
              <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                Excel
              </MenuItem>
              <Divider sx={{ mt: 0, mb: 1 }} />
              <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                CSV
              </MenuItem>
            </Menu>
            <Button variant='contained' disabled={fetchingAddCustomer} onClick={toggleModalAddCustomer}>
              Add Customer
            </Button>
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
    }
  }, [
    ability,
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    fetchingAddCustomer,
    toggleModalAddCustomer,
    isDataSearch,
    handleDropdownClose,
    onExportFile
  ])

  const handleOpenModalDelete = useCallback(
    (row: IListCustomerList) => {
      setCustomerSelected(row?.userId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onSubmit = useCallback(
    (val: IFormInput, statusSubmit: string) => {
      try {
        mutation.mutate(
          {
            groupName: val.groupName,
            idUrl:
              uploadOnClick === null || uploadOnClick === false
                ? null
                : uploadOnClick
                ? linkDocument?.data?.data?.id
                  ? linkDocument?.data?.data?.id
                  : dataDetailCustomerGroup?.data?.urlUpload
                : null,
            groupDescription: val.groupDescription,
            isAuto: automaticInsert,
            mediaSource: val?.mediaSource ? val?.mediaSource : null,
            mediaUrl: val?.mediaUrl ? val?.mediaUrl : null,
            status: status === 'draft' && statusSubmit === '' ? 'active' : val.status,
            sourceData: generateOnClick
              ? 'generate'
              : uploadOnClick
              ? 'upload'
              : dataDetailCustomerGroup?.data?.sourceData,
            generateGroup:
              generateOnClick === null || generateOnClick === false
                ? {}
                : generateOnClick
                ? isGenerate
                  ? {
                      ...(generateGroupsDefault?.ageFrom !== null ? { ageFrom: generateGroupsDefault?.ageFrom } : {}),
                      ...(generateGroupsDefault?.ageTo !== null ? { ageTo: generateGroupsDefault?.ageTo } : {}),
                      ...(generateGroupsDefault?.brandIds
                        ? generateGroupsDefault?.brandIds.length !== 0
                          ? { brandIds: generateGroupsDefault?.brandIds }
                          : {}
                        : {}),
                      ...(generateGroupsDefault?.categoryIds
                        ? generateGroupsDefault?.categoryIds.length !== 0
                          ? { categoryIds: generateGroupsDefault?.categoryIds }
                          : {}
                        : {}),
                      ...(generateGroupsDefault?.categoryOutletIds
                        ? generateGroupsDefault?.categoryOutletIds.length !== 0
                          ? { categoryOutletIds: generateGroupsDefault?.categoryOutletIds }
                          : {}
                        : {}),
                      ...(generateGroupsDefault?.frequencyFrom !== null
                        ? { frequencyFrom: generateGroupsDefault?.frequencyFrom }
                        : {}),
                      ...(generateGroupsDefault?.frequencyTo !== null
                        ? { frequencyTo: generateGroupsDefault?.frequencyTo }
                        : {}),
                      ...(generateGroupsDefault?.gender !== null ? { gender: generateGroupsDefault?.gender } : {}),
                      ...(generateGroupsDefault?.startDate !== null
                        ? { startDate: generateGroupsDefault?.startDate }
                        : {}),
                      ...(generateGroupsDefault?.endDate !== null ? { endDate: generateGroupsDefault?.endDate } : {}),
                      ...(generateGroupsDefault?.preferenceIds
                        ? generateGroupsDefault?.preferenceIds.length !== 0
                          ? { preferenceIds: generateGroupsDefault?.preferenceIds }
                          : {}
                        : {}),
                      ...(generateGroupsDefault?.spendingFrom !== null
                        ? { spendingFrom: generateGroupsDefault?.spendingFrom }
                        : {}),
                      ...(generateGroupsDefault?.spendingTo !== null
                        ? { spendingTo: generateGroupsDefault?.spendingTo }
                        : {}),
                      ...(generateGroupsDefault?.statusVoucher !== null
                        ? { statusVoucher: generateGroupsDefault?.statusVoucher }
                        : {}),
                      ...(generateGroupsDefault?.voucherCode !== null
                        ? { voucherCode: generateGroupsDefault?.voucherCode }
                        : {}),
                      ...(generateGroupsDefault?.voucherId !== null
                        ? { voucherId: generateGroupsDefault?.voucherId }
                        : {}),
                      ...(generateGroupsDefault?.startLastTransaction !== null
                        ? { startLastTransaction: generateGroupsDefault?.startLastTransaction + ' 00:00:00' }
                        : {}),
                      ...(generateGroupsDefault?.endLastTransaction !== null
                        ? { endLastTransaction: generateGroupsDefault?.endLastTransaction + ' 00:00:00' }
                        : {})
                    }
                  : {
                      ...(generateGroups?.ageFrom !== null ? { ageFrom: generateGroups?.ageFrom } : {}),
                      ...(generateGroups?.ageTo !== null ? { ageTo: generateGroups?.ageTo } : {}),
                      ...(generateGroups?.brandIds
                        ? generateGroups?.brandIds.length !== 0
                          ? { brandIds: generateGroups?.brandIds }
                          : {}
                        : {}),
                      ...(generateGroups?.categoryIds
                        ? generateGroups?.categoryIds.length !== 0
                          ? { categoryIds: generateGroups?.categoryIds }
                          : {}
                        : {}),
                      ...(generateGroups?.categoryOutletIds
                        ? generateGroups?.categoryOutletIds.length !== 0
                          ? { categoryOutletIds: generateGroups?.categoryOutletIds }
                          : {}
                        : {}),
                      ...(generateGroups?.frequencyFrom !== null
                        ? { frequencyFrom: generateGroups?.frequencyFrom }
                        : {}),
                      ...(generateGroups?.frequencyTo !== null ? { frequencyTo: generateGroups?.frequencyTo } : {}),
                      ...(generateGroups?.gender !== null ? { gender: generateGroups?.gender } : {}),
                      ...(generateGroups?.startDate !== null ? { startDate: generateGroups?.startDate } : {}),
                      ...(generateGroups?.endDate !== null ? { endDate: generateGroups?.endDate } : {}),
                      ...(generateGroups?.preferenceIds
                        ? generateGroups?.preferenceIds.length !== 0
                          ? { preferenceIds: generateGroups?.preferenceIds }
                          : {}
                        : {}),
                      ...(generateGroups?.spendingFrom !== null ? { spendingFrom: generateGroups?.spendingFrom } : {}),
                      ...(generateGroups?.spendingTo !== null ? { spendingTo: generateGroups?.spendingTo } : {}),
                      ...(generateGroups?.statusVoucher !== null
                        ? { statusVoucher: generateGroups?.statusVoucher }
                        : {}),
                      ...(generateGroups?.voucherCode !== null ? { voucherCode: generateGroups?.voucherCode } : {}),
                      ...(generateGroups?.voucherId !== null ? { voucherId: generateGroups?.voucherId } : {}),
                      ...(generateGroups?.startLastTransaction !== null
                        ? { startLastTransaction: generateGroups?.startLastTransaction + ' 00:00:00' }
                        : {}),
                      ...(generateGroups?.endLastTransaction !== null
                        ? { endLastTransaction: generateGroups?.endLastTransaction + ' 00:00:00' }
                        : {})
                    }
                : {}
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/customer-group`)
                //set notif success and middleware listen this event

                reset({
                  groupName: '',
                  groupDescription: '',
                  status: '',
                  sourceData: '',
                  generateGroup: '',
                  idUrl: ''
                })
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Group'
                  })
                )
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
    [
      dispatch,
      mutation,
      router,
      linkDocument,
      dataDetailCustomerGroup?.data,
      isGenerate,
      automaticInsert,
      reset,
      generateGroupsDefault,
      generateGroups,
      generateOnClick,
      uploadOnClick,
      status
    ]
  )

  const onSubmitGenerate = useCallback(
    (val: IFormInputGenerate) => {
      setIsGenerate(false)
      const dataBrand = []
      const dataCategoryOutlet = []
      const dataCategoryGeneral = []
      const dataPreferences = []
      for (let key in val.brandIds) {
        dataBrand.push(val.brandIds[key].brandId ? val.brandIds[key].brandId : val.brandIds[key])
      }
      for (let key2 in val.categoryOutletIds) {
        dataCategoryOutlet.push(
          val.categoryOutletIds[key2].id ? val.categoryOutletIds[key2].id : val.categoryOutletIds[key2]
        )
      }
      for (let key3 in val.categoryIds) {
        dataCategoryGeneral.push(
          val.categoryIds[key3].categoryId ? val.categoryIds[key3].categoryId : val.categoryIds[key3]
        )
      }
      for (let key4 in val.preferenceIds) {
        dataPreferences.push(
          val.preferenceIds[key4].preferenceId ? val.preferenceIds[key4].preferenceId : val.preferenceIds[key4]
        )
      }
      setFields2({
        ageFrom: val.ageFrom !== null ? Number(val.ageFrom) : null,
        ageTo: val.ageTo !== null ? Number(val.ageTo) : null,
        brandIds: val.brandIds !== null ? val.brandIds : [],
        categoryIds: val.categoryIds !== null ? val.categoryIds : [],
        categoryOutletIds: val.categoryOutletIds !== null ? val.categoryOutletIds : [],
        frequencyFrom: val.frequencyFrom !== null ? Number(val.frequencyFrom) : null,
        frequencyTo: val.frequencyTo !== null ? Number(val.frequencyTo) : null,
        gender: val.gender !== null ? val.gender : null,
        startDate: val.startDate !== null ? val.startDate : null,
        endDate: val.endDate !== null ? val.endDate : null,
        preferenceIds: val.preferenceIds !== null ? val.preferenceIds : [],
        spendingFrom: val.spendingFrom !== null ? Number(val.spendingFrom) : null,
        spendingTo: val.spendingTo !== null ? Number(val.spendingTo) : null,
        voucherId: val.voucherId !== null ? val.voucherId : null,
        voucherCode: val.voucherCode !== null ? val.voucherCode : null,
        statusVoucher: val.statusVoucher !== null ? val.statusVoucher : null,
        startLastTransaction:
          val.startLastTransaction !== null ? moment(val.startLastTransaction).format('YYYY-MM-DD') : null,
        endLastTransaction: val.endLastTransaction !== null ? moment(val.endLastTransaction).format('YYYY-MM-DD') : null
      })
      setGenerateGroups({
        ageFrom: val.ageFrom !== null ? Number(val.ageFrom) : null,
        ageTo: val.ageTo !== null ? Number(val.ageTo) : null,
        brandIds: dataBrand,
        categoryIds: dataCategoryGeneral,
        categoryOutletIds: dataCategoryOutlet,
        frequencyFrom: val.frequencyFrom !== null ? Number(val.frequencyFrom) : null,
        frequencyTo: val.frequencyTo !== null ? Number(val.frequencyTo) : null,
        gender: val.gender !== null ? val.gender : null,
        startDate: val.startDate !== null ? val.startDate : null,
        endDate: val.endDate !== null ? val.endDate : null,
        preferenceIds: dataPreferences,
        spendingFrom: val.spendingFrom !== null ? Number(val.spendingFrom) : null,
        spendingTo: val.spendingTo !== null ? Number(val.spendingTo) : null,
        voucherId: val.voucherId !== null ? val.voucherId : null,
        voucherCode: val.voucherCode !== null ? val.voucherCode : null,
        statusVoucher: val.statusVoucher !== null ? val.statusVoucher : null,
        startLastTransaction:
          val.startLastTransaction !== null ? moment(val.startLastTransaction).format('YYYY-MM-DD') : null,
        endLastTransaction: val.endLastTransaction !== null ? moment(val.endLastTransaction).format('YYYY-MM-DD') : null
      })
      toggleModalInfo()
      setDataCustList2(true)
      refetchGenerate()
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Generate'
        })
      )
    },
    [dispatch, toggleModalInfo, refetchGenerate]
  )

  const RenderForm1 = useMemo(() => {
    if (isEmpty(dataDetailCustomerGroup?.data)) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Card>
          <CardHeader title='Detail Customer Group' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Group Name'
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Group Name'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        {...register('groupName', {
                          required: 'This is required'
                        })}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'groupName.message', '') === '' ? false : true}
                      />
                      {errors.groupName && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.groupName.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}></Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Group Description'
                        id='outlined-search'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        placeholder='Enter Group Description'
                        {...register('groupDescription', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'groupDescription.message', '') === '' ? false : true}
                      />
                      {errors.groupDescription && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.groupDescription.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}></Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='URL'
                        id='outlined-search'
                        fullWidth
                        placeholder='Enter URL'
                        {...register('mediaUrl', {})}
                        onChange={e => {
                          setValue('mediaUrl', e?.target?.value)
                          clearErrors('mediaUrl')
                        }}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'mediaUrl.message', '') === '' ? false : true}
                      />
                      {errors.mediaUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mediaUrl.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Media Source'
                        id='outlined-search'
                        fullWidth
                        placeholder='Enter Media Source'
                        {...register('mediaSource', {
                          required: watchState?.mediaUrl !== '' && 'This is required'
                        })}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'mediaSource.message', '') === '' ? false : true}
                      />
                      {errors.mediaSource && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mediaSource.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant='body2' sx={{ mb: 3 }}>
                        Customer List
                      </Typography>
                      <Button
                        color='primary'
                        variant='outlined'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={[!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && style, { mr: 2 }]}
                        onClick={() => {
                          toggleModalUpload()
                          setGenerateOnClick(false)
                          setUploadOnClick(true)
                        }}
                      >
                        UPLOAD
                      </Button>
                      <span>Or</span>
                      <Button
                        color='primary'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={[!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && style, { ml: 2 }]}
                        onClick={() => {
                          toggleModalInfo()
                          setGenerateOnClick(true)
                          setUploadOnClick(false)
                          setLinkDocument(null)
                        }}
                        variant='outlined'
                      >
                        GENERATE
                      </Button>
                    </Grid>
                    {dataDetailCustomerGroup?.data?.status !== 'draft' && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Status</Typography>
                        <FormControl fullWidth>
                          <RadioGroup
                            sx={{ paddingLeft: 3 }}
                            aria-labelledby='demo-controlled-radio-buttons-group'
                            name='controlled-radio-buttons-group'
                            row
                            defaultValue={status}
                          >
                            <FormControlLabel
                              value={'active'}
                              control={
                                <Radio
                                  size='small'
                                  {...register('status', {
                                    required: 'This is required'
                                  })}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                />
                              }
                              label='Active'
                            />
                            <FormControlLabel
                              value={'inActive'}
                              control={
                                <Radio
                                  size='small'
                                  {...register('status', {
                                    required: 'This is required'
                                  })}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                />
                              }
                              label='InActive'
                            />
                          </RadioGroup>
                          {errors?.status && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              <>{errors?.status?.message}</>
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    )}
                  </Grid>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                      mt: '20px'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 3
                      }}
                    >
                      {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                        <Button
                          size='medium'
                          variant='contained'
                          disabled={mutation?.isLoading}
                          onClick={handleSubmit(values => onSubmit(values, ''))}
                        >
                          Save Changes
                        </Button>
                      )}
                      <Button
                        size='medium'
                        color='secondary'
                        variant='outlined'
                        disabled={mutation?.isLoading}
                        onClick={() => {
                          reset({
                            groupName: '',
                            groupDescription: '',
                            status: '',
                            sourceData: '',
                            generateGroup: '',
                            idUrl: ''
                          })
                          router.push(`/customer-group`)
                        }}
                      >
                        Cancel
                      </Button>
                    </Box>
                    {dataDetailCustomerGroup?.data?.status === 'draft' &&
                      ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                        <Button
                          size='medium'
                          color='secondary'
                          variant='outlined'
                          disabled={mutation?.isLoading}
                          onClick={handleSubmit(values => onSubmit(values, 'draft'))}
                        >
                          Save As Draft
                        </Button>
                      )}
                  </Box>
                </DialogContent>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    dataDetailCustomerGroup?.data,
    register,
    errors,
    status,
    ability,
    mutation?.isLoading,
    handleSubmit,
    toggleModalUpload,
    toggleModalInfo,
    onSubmit,
    reset,
    router
  ])

  const RenderForm2 = useMemo(() => {
    if (
      !fields?.brandIds &&
      !fields?.categoryIds &&
      !fields?.categoryOutletIds &&
      !fields?.preferenceIds &&
      !fields?.ageFrom &&
      !fields?.ageFrom &&
      !fields?.ageTo &&
      !fields?.ageTo &&
      !fields?.frequencyFrom &&
      !fields?.frequencyFrom &&
      !fields?.frequencyTo &&
      !fields?.frequencyTo &&
      !fields?.gender &&
      !fields?.gender &&
      !fields?.startDate &&
      !fields?.startDate &&
      !fields?.endDate &&
      !fields?.endDate &&
      !fields?.spendingTo &&
      !fields?.spendingTo &&
      !fields?.spendingFrom &&
      !fields?.spendingFrom &&
      !fields?.startLastTransaction === null &&
      !fields?.endLastTransaction === null &&
      uploadOnClick
    ) {
      return null
    } else {
      return (
        <>
          <Card sx={{ mt: 5, display: `${!linkDocument?.data?.data?.id ? 'block' : 'none'}` }}>
            <CardHeader title='Group Generated' />
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  {fields?.ageFrom && fields?.ageTo && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Age'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.ageFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.ageTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.startDate && fields?.endDate && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Periode Transaction'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Start Date'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.startDate}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.endDate}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.startLastTransaction !== null && fields?.endLastTransaction !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={'Last Transaction'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Start Date'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={
                            fields?.startLastTransaction
                              ? moment(fields?.startLastTransaction).format('YYYY-MM-DD')
                              : null
                          }
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={
                            fields?.endLastTransaction ? moment(fields?.endLastTransaction).format('YYYY-MM-DD') : null
                          }
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.gender && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Gender'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                          <RadioGroup
                            aria-labelledby='demo-controlled-radio-buttons-group'
                            name='controlled-radio-buttons-group'
                            row
                            value={fields?.gender}
                          >
                            <FormControlLabel value={'M'} control={<Radio disabled sx={style} />} label='Male' />
                            <FormControlLabel value={'F'} control={<Radio disabled sx={style} />} label='Female' />
                            <FormControlLabel value={'-'} control={<Radio disabled sx={style} />} label='All' />
                          </RadioGroup>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  {fields?.spendingFrom && fields?.spendingTo && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Spending'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          customInput={TextField}
                          thousandSeparator='.'
                          decimalSeparator=','
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.spendingFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          thousandSeparator='.'
                          decimalSeparator=','
                          customInput={TextField}
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.spendingTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.frequencyFrom && fields?.frequencyTo && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Frequency'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.frequencyFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields?.frequencyTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.brandIds && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Brand'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listBrand?.data || []}
                          disabled
                          value={fields?.brandIds}
                          multiple
                          fullWidth
                          getOptionLabel={(options: any) => options.brandName || options.name}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              label='Brand Name'
                              sx={style}
                              placeholder='Choose Brand Name'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.categoryOutletIds && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Category (Outlet)'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listCategoryOutlet?.data?.data || []}
                          disabled
                          value={fields?.categoryOutletIds}
                          multiple
                          getOptionLabel={(options: any) => options.name}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              sx={style}
                              label='Category (Outlet)'
                              placeholder='Choose Category (Outlet)'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.preferenceIds && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Preferences'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listPreferences?.data || []}
                          disabled
                          value={fields?.preferenceIds}
                          multiple
                          getOptionLabel={(options: any) => options.preferenceItem || options.name}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              sx={style}
                              label='Preference'
                              placeholder='Choose Preference'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.categoryIds && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Category (General)'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listCategory?.data || []}
                          disabled
                          value={fields?.categoryIds}
                          multiple
                          getOptionLabel={(options: any) => options.categoryGeneral || options.name}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              sx={style}
                              label='Category (General)'
                              placeholder='Choose Category (General)'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields?.statusVoucher && (fields?.voucherId || fields?.voucherCode) && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disabled
                          disablePortal
                          options={listVoucher}
                          value={listVoucher?.find((v: any) => v.voucherId === fields?.voucherId)}
                          getOptionLabel={(options: any) => options.voucherName || options}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Voucher ID'
                              size='small'
                              fullWidth
                              color='error'
                              label='Voucher ID'
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          disabled
                          options={[]}
                          value={
                            [
                              { value: 'USED', label: 'Used' },
                              { value: 'NOT_USED', label: 'Not Used' }
                            ].find((e: { value: string }) => e?.value === fields?.statusVoucher)?.label
                          }
                          getOptionLabel={(opt: any) => opt.label || opt}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Status'
                              size='small'
                              fullWidth
                              color='error'
                              label='Status'
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              </DialogContent>
            </Grid>
          </Card>
        </>
      )
    }
  }, [
    fields?.brandIds,
    fields?.categoryIds,
    fields?.categoryOutletIds,
    fields?.preferenceIds,
    fields?.ageFrom,
    fields?.ageTo,
    fields?.frequencyFrom,
    fields?.frequencyTo,
    fields?.gender,
    fields?.startDate,
    fields?.endDate,
    fields?.spendingTo,
    fields?.spendingFrom,
    fields?.startLastTransaction,
    fields?.endLastTransaction,
    fields?.statusVoucher,
    fields?.voucherId,
    fields?.voucherCode,
    uploadOnClick,
    linkDocument?.data?.data?.id,
    listBrand?.data,
    listCategoryOutlet?.data?.data,
    listPreferences?.data,
    listCategory?.data,
    listVoucher
  ])

  const RenderForm3 = useMemo(() => {
    if (
      fields2?.ageFrom === null &&
      fields2?.ageTo === null &&
      fields2?.brandIds?.length === 0 &&
      fields2?.categoryIds?.length === 0 &&
      fields2?.categoryOutletIds?.length === 0 &&
      fields2?.frequencyFrom === null &&
      fields2?.frequencyTo === null &&
      fields2?.gender === null &&
      fields2?.startDate === null &&
      fields2?.endDate === null &&
      fields2?.preferenceIds?.length === 0 &&
      fields2?.spendingTo === null &&
      fields2?.spendingFrom === null &&
      fields2?.startLastTransaction === null &&
      fields2?.endLastTransaction === null &&
      uploadOnClick
    ) {
      return null
    } else {
      return (
        <>
          <Card sx={{ mt: 5, display: `${!linkDocument?.data?.data?.id ? 'block' : 'none'}` }}>
            <CardHeader title='Group Generated' />
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  {fields2?.ageFrom !== null && fields2?.ageTo !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Age'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.ageFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.ageTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.startDate !== null && fields2?.endDate !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Periode Transaction'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Start Date'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.startDate}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.endDate}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.startLastTransaction !== null && fields2?.endLastTransaction !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={'Last Transaction'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Start Date'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={
                            fields2?.startLastTransaction
                              ? moment(fields2?.startLastTransaction).format('YYYY-MM-DD')
                              : null
                          }
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          type='date'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          value={fields2?.endLastTransaction(moment(fields2?.endLastTransaction).format('YYYY-MM-DD'))}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.gender !== null && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Gender'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                          <RadioGroup
                            aria-labelledby='demo-controlled-radio-buttons-group'
                            name='controlled-radio-buttons-group'
                            row
                            defaultValue={fields2?.gender}
                          >
                            <FormControlLabel value={'M'} control={<Radio disabled sx={style} />} label='Male' />
                            <FormControlLabel value={'F'} control={<Radio disabled sx={style} />} label='Female' />
                            <FormControlLabel value={'-'} control={<Radio disabled sx={style} />} label='All' />
                          </RadioGroup>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  {fields2?.spendingFrom !== null && fields2?.spendingTo !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Spending'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          customInput={TextField}
                          thousandSeparator='.'
                          decimalSeparator=','
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.spendingFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          thousandSeparator='.'
                          decimalSeparator=','
                          customInput={TextField}
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.spendingTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.frequencyFrom !== null && fields2?.frequencyTo !== null && (
                    <>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Frequency'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='From'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.frequencyFrom}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='To'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={fields2?.frequencyTo}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.brandIds?.length !== 0 && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Brand'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listBrand?.data || []}
                          disabled
                          value={fields2?.brandIds}
                          multiple
                          getOptionLabel={(options: any) => options.brandName || options.name}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              label='Brand Name'
                              sx={style}
                              placeholder='Choose Brand Name'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.categoryOutletIds?.length !== 0 && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Category (Outlet)'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listCategoryOutlet?.data?.data || []}
                          disabled
                          value={fields2?.categoryOutletIds}
                          multiple
                          getOptionLabel={(options: any) => options.name}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              label='Category (Outlet)'
                              sx={style}
                              placeholder='Choose Category (Outlet)'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.preferenceIds?.length !== 0 && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Preferences'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listPreferences?.data || []}
                          disabled
                          value={fields2?.preferenceIds}
                          multiple
                          getOptionLabel={(options: any) => options.preferenceItem || options.name}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              sx={style}
                              label='Preference'
                              placeholder='Choose Preference'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.categoryIds?.length !== 0 && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Category'
                          id='outlined-search'
                          InputLabelProps={{
                            shrink: true
                          }}
                          disabled
                          sx={style}
                          value={'Category (General)'}
                          fullWidth
                          color='error'
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listCategory?.data || []}
                          disabled
                          value={fields2?.categoryIds}
                          multiple
                          getOptionLabel={(options: any) => options.categoryGeneral || options.name}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              sx={style}
                              label='Category (General)'
                              placeholder='Choose Category (General)'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                  {fields2?.statusVoucher && fields2?.voucherId && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disabled
                          disablePortal
                          options={listVoucher}
                          value={listVoucher?.find((v: any) => v.voucherId === fields2?.voucherId)}
                          getOptionLabel={(options: any) => options.voucherName || options}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Voucher ID'
                              size='small'
                              fullWidth
                              color='error'
                              label='Voucher ID'
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          disabled
                          options={[]}
                          value={
                            [
                              { value: 'USED', label: 'Used' },
                              { value: 'NOT_USED', label: 'Not Used' }
                            ].find((e: { value: string }) => e?.value === fields2?.statusVoucher)?.label
                          }
                          getOptionLabel={(opt: any) => opt.label || opt}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Status'
                              size='small'
                              fullWidth
                              color='error'
                              label='Status'
                            />
                          )}
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              </DialogContent>
            </Grid>
          </Card>
        </>
      )
    }
  }, [
    fields2,
    uploadOnClick,
    linkDocument?.data?.data?.id,
    listBrand?.data,
    listCategoryOutlet?.data?.data,
    listPreferences?.data,
    listCategory?.data,
    listVoucher
  ])

  const RenderMainTable = useMemo(() => {
    if (isEmpty(dataDetailCustomerGroup?.data)) {
      return null
    }
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Customer List' />
          <MaterialReactTable
            columns={columns(handleOpenModalDelete)}
            data={data?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
            }}
            manualFiltering
            manualPagination
            manualSorting
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading: isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    handleChangePagination,
    handleChangeSearch,
    ability,
    router,
    globalFilter,
    isFetching,
    isLoading,
    isError,
    pagination,
    handleOpenModalDelete,
    sorting,
    renderToolbar,
    data,
    dataDetailCustomerGroup?.data
  ])

  const RenderMainTable2 = useMemo(() => {
    if (isEmpty(dataDetailCustomerGroup?.data)) {
      return null
    }
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Customer List' />
          <MaterialReactTable
            columns={columns(handleOpenModalDelete)}
            data={dataCustList2 ? dataGeneate?.data : [] || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
            }}
            manualFiltering
            manualPagination
            manualSorting
            muiToolbarAlertBannerProps={
              isErrorGenerate
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataCustList2 ? dataGeneate?.total : 0 ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading: isLoadingGenerate,
              pagination,
              showAlertBanner: isErrorGenerate,
              showProgressBars: isFetchingGenerate,
              sorting
            }}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    globalFilter,
    isErrorGenerate,
    handleOpenModalDelete,
    isFetchingGenerate,
    isLoadingGenerate,
    pagination,
    sorting,
    ability,
    router,
    renderToolbar,
    dataCustList2,
    dataGeneate,
    handleChangeSearch,
    handleChangePagination,
    dataDetailCustomerGroup?.data
  ])

  const RenderMainTableUpload = useMemo(() => {
    if (isEmpty(dataDetailCustomerGroup?.data)) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Customer List' />
          <MaterialReactTable
            columns={columns(handleOpenModalDelete)}
            data={dataUpload?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
            }}
            manualFiltering
            manualPagination
            manualSorting
            muiToolbarAlertBannerProps={
              isErrorUpload
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataUpload?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading: isLoadingUpload,
              pagination,
              showAlertBanner: isErrorUpload,
              showProgressBars: isFetchingUpload,
              sorting
            }}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    handleOpenModalDelete,
    globalFilter,
    handleChangeSearch,
    ability,
    router,
    handleChangePagination,
    isErrorUpload,
    isFetchingUpload,
    isLoadingUpload,
    pagination,
    sorting,
    renderToolbar,
    dataUpload,
    dataDetailCustomerGroup?.data
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        <Grid item xs={12} md={6}>
          <ModalInfo
            openModal={openModalInfo}
            toggle={toggleModalInfo}
            // data={dataDetailCustomerList?.data?.data}
            options={listBrand?.data ?? []}
            optionsPreferences={listPreferences?.data ?? []}
            optionsCategory={listCategory?.data ?? []}
            optionsCategoryOutlet={listCategoryOutlet?.data?.data ?? []}
            setFormData={(val: IPropsGenerateCustomerList) => onSubmitGenerate(val)}
            optionsVoucher={listVoucher}
            setAutomaticInsert={setAutomaticInsert}
            automaticInsert={automaticInsert}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalUpload
            openModal={openModalUpload}
            toggle={toggleModalUpload}
            setLinkDocument={setLinkDocument}
            linkDocument={linkDocument}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalAddCustomer
            openModal={openModalAddCustomer}
            toggle={toggleModalAddCustomer}
            tagId={groupID}
            setFetchingAddCustomer={setFetchingAddCustomer}
            refetchGenerate={refetchGenerate}
            refetchUpload={refetchUpload}
            refetch={refetch}
          />
        </Grid>
        {isGenerate ? RenderForm2 : RenderForm3}
        {linkDocument?.data?.data?.id ? RenderMainTableUpload : isGenerate ? RenderMainTable : RenderMainTable2}
        <Grid item xs={12}>
          <ModalDeleteCustomer openModal={openModalDelete} toggle={toggleModalDelete} onSubmitDelete={onSubmitDelete} />
        </Grid>
      </>
    )
  }, [
    RenderForm1,
    openModalInfo,
    onSubmitDelete,
    openModalDelete,
    automaticInsert,
    toggleModalDelete,
    refetchGenerate,
    refetchUpload,
    refetch,
    groupID,
    toggleModalAddCustomer,
    openModalAddCustomer,
    toggleModalInfo,
    RenderMainTableUpload,
    onSubmitGenerate,
    listBrand,
    listPreferences,
    listCategory,
    listCategoryOutlet,
    RenderForm2,
    RenderForm3,
    RenderMainTable,
    isGenerate,
    RenderMainTable2,
    openModalUpload,
    toggleModalUpload,
    linkDocument,
    listVoucher
  ])
  return RenderMain
}

export default EditCustomerGroup
