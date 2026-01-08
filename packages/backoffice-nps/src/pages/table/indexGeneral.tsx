import { FC, useMemo, useState, useCallback, useContext } from 'react'
import columns from './columnGeneral'
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useGetListTableGeneral, useExportFileGeneral, useGetDetailGeneral, useAddGeneral } from 'src/hook'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { Box, Button, Card, MenuItem, Tooltip, IconButton, Menu, Divider, debounce } from '@mui/material'
import { IListGeneral } from 'src/types'
import * as Utils from '@backoffice/utils'
import * as backoffice from 'backoffice/src/hooks/useStore'
import { ModalDuplicate } from 'src/components'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutationExport = useExportFileGeneral()
  const dispatch = backoffice.useAppDispatch()
  const ability = useContext(AbilityContext)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetListTableGeneral({
    globalFilter,
    pagination
  })

  //DUPLICATE
  const [surveySelected, setSurveySelected] = useState<any>('')
  const { data: detailSurvey } = useGetDetailGeneral({ surveyId: surveySelected })
  const [isModalDuplicateOpen, setIsOpenModalDuplicate] = useState<boolean>(false)
  const [isLoadingDuplicate, setIsLoadingDuplicate] = useState<boolean>(false)
  const toggleModalDuplicate = useCallback(() => {
    setIsOpenModalDuplicate(prev => (isLoadingDuplicate ? prev : !prev))
  }, [isLoadingDuplicate])
  const onClickDuplicateSurvey = useCallback(
    (row: IListGeneral) => {
      setSurveySelected(row.id)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )
  const mutationAddSurvey = useAddGeneral()

  //STATE
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  //FUNCTIONS
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `general_survey_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
  )

  const onSubmitDuplicateSurvey = useCallback(
    (dataDetail: any) => {
      setIsLoadingDuplicate(true)
      const formData = dataDetail?.questions?.map((formQuestion: any, index: any) => ({
        position: index + 1,
        question: formQuestion?.question,
        type: formQuestion?.type,
        isRequired: formQuestion?.isRequired,
        questionValue: formQuestion?.questionValue
      }))
      setIsLoadingDuplicate(false)
      mutationAddSurvey.mutate(
        {
          name: `Copy Of ${dataDetail?.name}`,
          status: 'DRAFT',
          startPeriod: dataDetail?.startPeriod,
          endPeriod: dataDetail?.endPeriod,
          trigger: dataDetail?.trigger,
          triggerValue: dataDetail?.triggerValue,
          reward: dataDetail?.reward,
          rewardId: dataDetail?.rewardId,
          rewardName: dataDetail?.rewardName,
          isPushNotif: dataDetail?.isPushNotif,
          notifId: dataDetail?.notifId,
          notifName: dataDetail?.notifName,
          isPopUp: dataDetail?.isPopUp,
          popUpId: dataDetail?.popUpId,
          popUpName: dataDetail?.popUpName,
          brands: dataDetail?.brands,
          outlets: dataDetail?.outlets,
          tiers: dataDetail?.tiers,
          groups: dataDetail?.groups,
          excludeGroups: dataDetail?.excludeGroups,
          questions: formData
        },
        {
          onSuccess() {
            toggleModalDuplicate()
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Duplicate Survey'
              })
            )
          }
        }
      )
    },
    [dispatch, mutationAddSurvey, refetch, toggleModalDuplicate]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='secondary'
            startIcon={<FileUploadOutlined />}
            variant='outlined'
            onClick={(e: React.SyntheticEvent) => setAnchorEl(e.currentTarget)}
          >
            Export
          </Button>
        )}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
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
          <MenuItem sx={{ py: 2 }} onClick={() => onExportFile('EXCEL')}>
            Excel
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem sx={{ py: 2 }} onClick={() => onExportFile('CSV')}>
            CSV
          </MenuItem>
        </Menu>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/nps/add-general`)
            }}
            variant='contained'
          >
            Add New Survey
          </Button>
        )}
      </Box>
    )
  }, [ability, router, anchorEl, refetch, onExportFile])

  const onClickNPSDetail = useCallback(
    (row: IListGeneral) => {
      router.push(`/nps/detail-general/${row?.id}/${row?.status}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    return (
      <Card sx={{ marginTop: 5 }}>
        <MaterialReactTable
          columns={columns(onClickNPSDetail, onClickDuplicateSurvey)}
          data={data?.data ?? []} //data is undefined on first render
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { duplicate: ability?.can('MANAGE', router.pathname) }
          }}
          enableRowNumbers
          rowNumberMode='static'
          manualPagination
          manualSorting
          enableStickyHeader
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
            isError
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
          rowCount={data?.total ?? 0}
          state={{
            globalFilter,
            isLoading,
            pagination,
            showAlertBanner: isError,
            showProgressBars: isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
        <ModalDuplicate
          openModal={isModalDuplicateOpen}
          toggle={toggleModalDuplicate}
          isLoading={isLoadingDuplicate}
          onSubmitDuplicate={() => onSubmitDuplicateSurvey(detailSurvey?.data)}
        />
      </Card>
    )
  }, [
    onClickNPSDetail,
    onClickDuplicateSurvey,
    data?.data,
    data?.total,
    ability,
    router.pathname,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDuplicateOpen,
    toggleModalDuplicate,
    isLoadingDuplicate,
    onSubmitDuplicateSurvey,
    detailSurvey?.data
  ])

  return RenderMain
}

export default MainPage
