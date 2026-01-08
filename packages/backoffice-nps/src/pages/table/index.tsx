import { FC, useMemo, useState, useCallback, useContext } from 'react'
import columns from './column'
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useGetListTable, useExportFile, useGetDetailSurveyV2, useAddNPSV2 } from 'src/hook'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { Box, Button, Card, MenuItem, Tooltip, IconButton, Menu, Divider, debounce } from '@mui/material'
import { IListNPS } from 'src/types'
import * as Utils from '@backoffice/utils'
import * as backoffice from 'backoffice/src/hooks/useStore'
import { ModalDuplicate } from 'src/components'

const typeQuestionOptions = [
  {
    label: 'Short Answer',
    questionTypeCode: 'SAQ',
    questionTypeName: 'Short Answer Question'
  },
  {
    label: 'Long Answer',
    questionTypeCode: 'LAQ',
    questionTypeName: 'Long Answer Question'
  },
  {
    label: 'Multiple Answer',
    questionTypeCode: 'MCQ',
    questionTypeName: 'Multiple Choice Question'
  },
  {
    label: 'Check Boxes',
    questionTypeCode: 'SCQ',
    questionTypeName: 'Single Choice Question'
  },
  {
    label: 'Likert Scale',
    questionTypeCode: 'LSQ',
    questionTypeName: 'Likert Scale Question'
  },
  {
    label: 'NPS Question',
    questionTypeCode: 'NPSQ',
    questionTypeName: 'NPS Question'
  }
]

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutationExport = useExportFile()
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

  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    globalFilter,
    pagination
  })

  //DUPLICATE
  const [npsSelected, setNpsSelected] = useState<any>('')
  const { data: detailNps } = useGetDetailSurveyV2({ surveyId: npsSelected })
  const [isModalDuplicateOpen, setIsOpenModalDuplicate] = useState<boolean>(false)
  const [isLoadingDuplicate, setIsLoadingDuplicate] = useState<boolean>(false)
  const toggleModalDuplicate = useCallback(() => {
    setIsOpenModalDuplicate(prev => (isLoadingDuplicate ? prev : !prev))
  }, [isLoadingDuplicate])
  const onClickDuplicateNps = useCallback(
    (row: IListNPS) => {
      setNpsSelected(row.surveyId)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )
  const mutationAddNPS = useAddNPSV2()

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
              const fileName = `survey_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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

  const onSubmitDuplicateNps = useCallback(
    (dataDetail: any) => {
      setIsLoadingDuplicate(true)
      const formData = dataDetail?.surveyQuestionData?.map((formQuestion: any, index: any) => ({
        questionSeq: index + 1,
        questionText: formQuestion?.surveyQuestionText,
        questionTypeCode: formQuestion?.surveyQuestionTypeCode,
        questionTypeName: typeQuestionOptions?.find(
          (e: any) => e?.questionTypeCode === formQuestion?.surveyQuestionTypeCode
        )?.questionTypeName,
        isRequired: formQuestion.isRequired,
        questionTypeValue:
          formQuestion?.type?.questionTypeCode === 'NPSQ'
            ? Array.from({ length: 10 }, (_, index) => index + 1)
            : JSON.parse(formQuestion?.questionTypeValue)?.[JSON.parse(formQuestion?.questionTypeValue)?.length - 1] &&
              JSON.parse(formQuestion?.questionTypeValue)?.[0]
            ? Array.from(
                {
                  length:
                    JSON.parse(formQuestion?.questionTypeValue)?.[
                      JSON.parse(formQuestion?.questionTypeValue)?.length - 1
                    ] -
                    (JSON.parse(formQuestion?.questionTypeValue)?.[0] || 0) +
                    1
                },
                (_, index) => index + (JSON.parse(formQuestion?.questionTypeValue)?.[0] || 0)
              )
            : [],
        optionalNotes: '',
        questionAnswerData: JSON.parse(formQuestion.questionAnswerData)
          ? JSON.parse(formQuestion.questionAnswerData)?.map((option: any, indexing: any) => ({
              answerSeq: indexing + 1,
              answerValue: option.answerValue,
              answerType: option.answerType
            }))
          : []
      }))
      setIsLoadingDuplicate(false)
      mutationAddNPS.mutate(
        {
          surveyName: `Copy Of ${dataDetail?.surveyName}`,
          status: 'DRAFT',
          startPeriod: dataDetail?.startPeriod,
          endPeriod: dataDetail?.endPeriod,
          surveyBrandData: [],
          surveyOutletData: [],
          memberTier: dataDetail?.surveyTierData,
          customerGroupData: dataDetail?.customerGroupData
            ? dataDetail?.customerGroupData?.map((e: any) => ({
                customerGroupId: e?.customerGroupId,
                customerGroupName: e?.customerGroupName
              }))
            : [],
          excludeCustomerGroupData: dataDetail?.excludeCustomerGroupData
            ? dataDetail?.excludeCustomerGroupData?.map((e: any) => ({
                excludeCustomerGroupId: e?.excludeCustomerGroupId,
                excludeCustomerGroupName: e?.excludeCustomerGroupName
              }))
            : [],
          surveyQuestionData: formData
        },
        {
          onSuccess() {
            toggleModalDuplicate()
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Duplicate NPS'
              })
            )
          }
        }
      )
    },
    [dispatch, mutationAddNPS, refetch, toggleModalDuplicate]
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
          <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
            Excel
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
            CSV
          </MenuItem>
        </Menu>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/nps/add`)
            }}
            variant='contained'
          >
            Add New Survey
          </Button>
        )}
      </Box>
    )
  }, [anchorEl, ability, router, refetch, onExportFile])

  const onClickNPSDetail = useCallback(
    (row: IListNPS) => {
      router.push(`/nps/detail/${row?.surveyId}/${row?.status}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    return (
      <Card sx={{ marginTop: 5 }}>
        <MaterialReactTable
          columns={columns(onClickNPSDetail, onClickDuplicateNps)}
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
          onSubmitDuplicate={() => onSubmitDuplicateNps(detailNps?.data)}
        />
      </Card>
    )
  }, [
    onClickNPSDetail,
    onClickDuplicateNps,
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
    onSubmitDuplicateNps,
    detailNps?.data
  ])

  return RenderMain
}

export default MainPage
