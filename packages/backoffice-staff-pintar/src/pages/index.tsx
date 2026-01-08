import { ArrowDropDown, ArrowDropUp, NavigateNext, Refresh, UploadFile } from '@mui/icons-material'
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  IconButton,
  Link,
  Menu,
  MenuItem,
  Tooltip,
  Typography
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import React, { useCallback, useMemo, useState, useContext } from 'react'
import columnCampaign from './columnCampaign'
import { ListCampaignProps } from 'src/types'
import ModalShowAllBrand from 'src/components/ModalShowAllBrand'
import ModalShowAllOutlet from 'src/components/ModalShowAllOutlet'
import { useRouter } from 'next/router'
import {
  useDownloadDetail,
  useDownloadSummary,
  useDuplicateCampaign,
  useGetListBrandByCampaignId,
  useGetListCampaign,
  useGetListOutletByCampaignId
} from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import ModalDuplicate from 'src/components/ModalDuplicate'
import type { PaginationState, SortingState } from '@tanstack/react-table'
import ModalUploadCampaign from 'src/components/ModalUploadCampaign'
import useUploadFileCampaign from 'src/hooks/useUploadFileCampaign'

const MainPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [openModalShowAllBrand, setOpenModalShowAllBrand] = useState(false)
  const [openModalShowAllOutlet, setOpenModalShowAllOutlet] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [campaignId, setCampaignId] = useState<string>('')
  const [campaignName, setCampaignName] = useState<string>('')
  const [campaignProgram, setCampaignProgram] = useState<string>('')
  const [isModalDuplicateOpen, setIsModalDuplicateOpen] = useState<boolean>(false)
  const toggleModalDuplicate = useCallback(() => {
    setIsModalDuplicateOpen(prev => !prev)
  }, [])
  const [rowSelected, setRowSelected] = useState<string>('')
  const [openModalUpload, setOpenModalUpload] = useState(false)
  const [linkDocument, setLinkDocument] = useState<any>(null)

  const listCampaign = useGetListCampaign({
    search: globalFilter,
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize,
    orderBy: 'desc',
    sortBy: ''
  })
  const { data, isError, isFetching, isLoading, refetch } = listCampaign
  const listBrand = useGetListBrandByCampaignId({ campaignId })
  const listOutlet = useGetListOutletByCampaignId({ campaignId })
  const duplicateMutation = useDuplicateCampaign()
  const downloadSummaryMutation = useDownloadSummary()
  const downloadDetailMutation = useDownloadDetail()
  const mutationUploadFile = useUploadFileCampaign()

  const breadcrumbs = useMemo(
    () => [
      <Link key='1' href='/'>
        <Typography>Home</Typography>
      </Link>,
      <Link key='2' href='/'>
        <Typography>CMS</Typography>
      </Link>,
      <Typography key='3' fontWeight='600'>
        Staff Pintar
      </Typography>
    ],
    []
  )

  const handleDropdownOpen = useCallback((event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }, [])

  const handleDropdownClose = useCallback(() => {
    setAnchorEl(null)
  }, [])

  const handleAddCampaign = useCallback(() => {
    router.push('/staff-pintar/add')
  }, [router])

  const handleDownloadSummary = useCallback(() => {
    handleDropdownClose()
    downloadSummaryMutation.mutate()
  }, [downloadSummaryMutation, handleDropdownClose])

  const handleDownloadDetail = useCallback(() => {
    handleDropdownClose()
    downloadDetailMutation.mutate()
  }, [downloadDetailMutation, handleDropdownClose])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const submitFile = useCallback(() => {
    try {
      mutationUploadFile.mutate(
        {
          idUrl: linkDocument?.data?.data?.id
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              toggleModalUpload()
              refetch()
              setLinkDocument(null)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: data?.data?.message
                })
              )
            }
          },
          onError() {
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Failed Upload File'
            })
          }
        }
      )
    } catch (error) {
      Utils.utilActions.UtilsShowAlert({
        type: 'error',
        msg: 'Failed Upload File'
      })
    }
  }, [mutationUploadFile, linkDocument?.data?.data?.id, toggleModalUpload, refetch, dispatch])

  const renderRightAction = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', gap: 4 }}>
        <Button
          endIcon={Boolean(anchorEl) ? <ArrowDropUp /> : <ArrowDropDown />}
          variant='outlined'
          onClick={handleDropdownOpen}
        >
          Export Data
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleDropdownClose()}
          sx={{ mt: 2 }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={handleDownloadSummary} sx={{ py: 2 }}>
            Campaign Attendance Summary
          </MenuItem>
          <MenuItem onClick={handleDownloadDetail} sx={{ py: 2 }}>
            Campaign Attendance Detail
          </MenuItem>
        </Menu>
        <Button startIcon={<UploadFile />} variant='outlined' onClick={toggleModalUpload}>
          Import
        </Button>
        {canManage && (
          <Button variant='contained' onClick={handleAddCampaign}>
            Add New Campaign
          </Button>
        )}
      </Box>
    )
  }, [
    anchorEl,
    canManage,
    handleAddCampaign,
    handleDownloadDetail,
    handleDownloadSummary,
    handleDropdownClose,
    handleDropdownOpen,
    toggleModalUpload
  ])

  const toggleModalShowAllBrand = useCallback(() => {
    setOpenModalShowAllBrand(!openModalShowAllBrand)
  }, [openModalShowAllBrand])

  const toggleModalShowAllOutlet = useCallback(() => {
    setOpenModalShowAllOutlet(!openModalShowAllOutlet)
  }, [openModalShowAllOutlet])

  const onClickView = useCallback(
    (data: ListCampaignProps) => {
      router.push(`/staff-pintar/edit/${data.id}`)
    },
    [router]
  )

  const onClickShowAllBrand = useCallback(
    (data: ListCampaignProps) => {
      setCampaignId(data.id)
      setCampaignName(data.campaignName)
      setCampaignProgram(data.campaignProgram)
      toggleModalShowAllBrand()
    },
    [toggleModalShowAllBrand]
  )

  const onClickShowAllOutlet = useCallback(
    (data: ListCampaignProps) => {
      setCampaignId(data.id)
      setCampaignName(data.campaignName)
      setCampaignProgram(data.campaignProgram)
      toggleModalShowAllOutlet()
    },
    [toggleModalShowAllOutlet]
  )

  const onClickDuplicateModal = useCallback(
    (row: ListCampaignProps) => {
      setRowSelected(row?.id)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )

  const onClickDuplicate = useCallback(() => {
    duplicateMutation.mutate(
      {
        campaignId: rowSelected
      },
      {
        onSuccess(data) {
          if (data?.status === 200) {
            toggleModalDuplicate()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success duplicate campaign'
              })
            )
            refetch()
          }
        },
        onError(err) {
          console.error('err>>response>>submit', err)
        }
      }
    )
  }, [dispatch, duplicateMutation, refetch, rowSelected, toggleModalDuplicate])

  const [sorting, setSorting] = useState<SortingState>([])
  const renderModals = useMemo(() => {
    return (
      <>
        <ModalShowAllBrand
          openModal={openModalShowAllBrand}
          toggle={toggleModalShowAllBrand}
          data={listBrand.data?.data || []}
          campaignName={campaignName}
          campaignProgram={campaignProgram}
        />
        <ModalShowAllOutlet
          openModal={openModalShowAllOutlet}
          toggle={toggleModalShowAllOutlet}
          data={listOutlet.data?.data || []}
          campaignName={campaignName}
          campaignProgram={campaignProgram}
        />
      </>
    )
  }, [
    campaignName,
    campaignProgram,
    listBrand.data?.data,
    listOutlet.data?.data,
    openModalShowAllBrand,
    openModalShowAllOutlet,
    toggleModalShowAllBrand,
    toggleModalShowAllOutlet
  ])

  const renderMain = useMemo(() => {
    return (
      <Box>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mx: 4 }}>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Tooltip arrow title='Refresh Data'>
                <IconButton onClick={() => refetch()}>
                  <Refresh />
                </IconButton>
              </Tooltip>
              <CardHeader title='Staff Pintar' />
            </Box>
            <Box>{renderRightAction}</Box>
          </Box>
          <MaterialReactTable
            columns={columnCampaign(
              pagination,
              onClickView,
              onClickShowAllBrand,
              onClickShowAllOutlet,
              onClickDuplicateModal,
              canManage
            )}
            data={(data?.data as ListCampaignProps[]) || []}
            manualPagination
            enableStickyHeader
            manualSorting
            enableStickyFooter
            muiTableBodyCellProps={() => ({ sx: { backgroundColor: '#FFF' } })}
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
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total || 0}
            state={{
              pagination,
              globalFilter,
              isLoading: isLoading,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
        {renderModals}
        <ModalDuplicate
          isModalDuplicateOpen={isModalDuplicateOpen}
          toggleModalDuplicate={toggleModalDuplicate}
          onSubmitDuplicate={onClickDuplicate}
        />
        <ModalUploadCampaign
          openModal={openModalUpload}
          toggle={toggleModalUpload}
          setLinkDocument={setLinkDocument}
          linkDocument={linkDocument}
          submitFile={submitFile}
        />
      </Box>
    )
  }, [
    breadcrumbs,
    canManage,
    data?.data,
    data?.total,
    globalFilter,
    isError,
    isFetching,
    isLoading,
    isModalDuplicateOpen,
    linkDocument,
    onClickDuplicate,
    onClickDuplicateModal,
    onClickShowAllBrand,
    onClickShowAllOutlet,
    onClickView,
    openModalUpload,
    pagination,
    refetch,
    renderModals,
    renderRightAction,
    submitFile,
    toggleModalDuplicate,
    toggleModalUpload
  ])

  return renderMain
}

export default MainPage
