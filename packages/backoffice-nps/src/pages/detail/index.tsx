import React, { SyntheticEvent, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Divider,
  InputLabel,
  Menu,
  MenuItem,
  RadioGroup,
  Switch,
  Card,
  CardHeader,
  CardContent,
  TextField,
  FormControlLabel,
  Radio,
  FormControl,
  Grid,
  createFilterOptions,
  Typography,
  Tab,
  debounce,
  LinearProgress,
  FormHelperText
} from '@mui/material'
import { useRouter } from 'next/router'
import {
  useExportFileHistory,
  useGetListBrand,
  useGetListCustomerGroup,
  useGetListOutlet,
  useGetListQuestionType,
  useGetListTier,
  useGetDetailCompletion,
  useUpdateNPSV2
} from 'src/hook'
import ReactApexcharts from 'backoffice/src/core/components/react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { useTheme } from '@mui/material/styles'
import { hexToRGBA } from 'backoffice/src/core/utils/hex-to-rgba'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IPropsUpdateNPS } from 'src/types'
import { Add, ContentCopy, DeleteOutline, Close, DragIndicator } from '@mui/icons-material'
import { DragDropContext, Draggable, DraggingStyle, Droppable, DropResult, NotDraggingStyle } from 'react-beautiful-dnd'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { FileUploadOutlined } from '@mui/icons-material'
import { useGetListTableHistory, useGetDetailSurveyV2 } from 'src/hook'
import columns from './column'
import { isEmpty } from 'lodash'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import moment from 'moment'

const disableField = {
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
interface Option {
  id: string
  value: string
  checked?: boolean
}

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

interface FormQuestion {
  id: string
  question: string
  type: any
  isRequired: boolean
  options: Option[]
  likertMin?: number | null
  likertMax?: number | null
}

const initialFormQuestions: FormQuestion[] = [
  {
    id: 'question1',
    question: '',
    type: '',
    options: [],
    isRequired: false
  }
]

interface RadioButtonWithValue {
  id: string
  value: string
  checked: boolean
}

interface CheckboxWithValue {
  id: string
  value: string
  checked: boolean
}

function checkQuestionExist(str: string) {
  return str.includes('question')
}

const formatNumber = (number: any) => {
  if (typeof number === 'number') {
    if (Number.isInteger(number)) {
      return number.toString()
    } else {
      return number.toFixed(2)
    }
  }
  return number
}

const initialRadioButtons: RadioButtonWithValue[] = [{ id: 'option1', value: 'Option 1', checked: false }]

const initialCheckboxes: CheckboxWithValue[] = [{ id: 'option1', value: 'Option 1', checked: false }]

const reorder = (list: FormQuestion[], startIndex: number, endIndex: number): FormQuestion[] => {
  const result = Array.from(list)
  const [removed] = result.splice(startIndex, 1)
  result.splice(endIndex, 0, removed)

  return result
}

const getItemStyle = (
  isDragging: boolean,
  draggableStyle: DraggingStyle | NotDraggingStyle | undefined
): React.CSSProperties => ({
  // some basic styles to make the items look a bit nicer
  userSelect: 'none',
  flexGrow: 1,

  // change background colour if dragging
  background: isDragging ? '#808080' : '#FFF',

  // styles we need to apply on draggables
  ...draggableStyle
})

const getListStyle = (isDraggingOver: boolean): React.CSSProperties => ({
  background: isDraggingOver ? '#FFF' : '#FFF',
  flexGrow: 1
})

const styles = {
  boxes: {
    px: 5,
    py: 3,
    ml: 5,
    mt: 5,
    width: '100%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    border: '1px solid #d1d0d6',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10
  },
  bodyBox: {
    mt: 5,
    ml: 10,
    width: '100%',
    border: '1px solid #E9E9EC'
  }
}

type IProps = {
  surveyId: string
  surveyStatus: string
}

export function DetailNPS(props: IProps) {
  const { surveyId, surveyStatus } = props
  const ability = useContext(AbilityContext)
  const { data: dataDetailSurvey } = useGetDetailSurveyV2({ surveyId })
  const { data: dataDetaiCompletionHistory } = useGetDetailCompletion({ surveyId })
  const { data: listDropdownTypeData } = useGetListQuestionType()
  const router = useRouter()
  const [formQuestions, setFormQuestions] = useState<FormQuestion[]>(initialFormQuestions)
  const { data: listTier } = useGetListTier()
  const filter = createFilterOptions()
  const mutationExport = useExportFileHistory({ surveyId })
  const [statusSurvey, setStatusSurvey] = useState<string>('')
  const { mutate } = useUpdateNPSV2({ surveyId })
  const dispatch = useAppDispatch()
  const [tierValue, setTierValue] = useState<any>([])
  const { data: listBrand } = useGetListBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listOutlets } = useGetListOutlet({
    brandIds: !paramsBrand ? null : [paramsBrand]
  })
  const [groupValue, setGroupValue] = useState<any>([])
  const [excludeGroupValue, setExcludeGroupValue] = useState<any>([])
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [isNPSQSelected, setIsNPSQSelected] = useState<Boolean>(false)
  const toNPSPage = () => router.push(`/nps`)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const theme = useTheme()
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const { data, isError, isFetching, isLoading } = useGetListTableHistory({
    globalFilter,
    pagination,
    surveyId
  })

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `survey_list_history.${type === 'CSV' ? 'csv' : 'xlsx'}`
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

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <>
            <Button
              color='secondary'
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              sx={disableField}
              disabled={mutationExport?.isLoading}
              onClick={(e: React.SyntheticEvent) => setAnchorEl(e.currentTarget)}
            >
              Export
            </Button>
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
          </>
        )}
      </Box>
    )
  }, [ability, anchorEl, mutationExport?.isLoading, onExportFile, router.pathname])

  const [value, setValueTab] = useState<string>('1')

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsUpdateNPS>()

  useEffect(() => {
    if (
      !isEmpty(dataDetailSurvey?.data) &&
      !isEmpty(listCustomerGroup?.data) &&
      !isEmpty(listTier?.data) &&
      !isEmpty(listBrand?.data) &&
      !isEmpty(listOutlets?.data)
    ) {
      setValue('surveyId', dataDetailSurvey?.data?.surveyId)
      setValue('surveyName', dataDetailSurvey?.data?.surveyName)
      setValue('startPeriod', dataDetailSurvey?.data?.startPeriod)
      setValue('endPeriod', dataDetailSurvey?.data?.endPeriod)
      setValue('surveyBrandData', dataDetailSurvey?.data?.surveyBrandData ?? [])
      setParamsBrand(
        dataDetailSurvey?.data?.surveyBrandData
          ?.map((f: any) => listBrand?.data?.find((e: any) => e?.brandId === f?.brandId)?.brandId)
          .filter((brandId: any) => brandId !== undefined)[0] ?? null
      )
      setBrandValue(
        dataDetailSurvey?.data?.surveyBrandData
          ?.map((f: any) => listBrand?.data?.find((e: any) => e?.brandId === f?.brandId)?.brandName)
          .filter((brandName: any) => brandName !== undefined)[0] ?? []
      )
      setValue('surveyOutletData', dataDetailSurvey?.data?.surveyOutletData ?? [])
      setOutletValue(
        dataDetailSurvey?.data?.surveyOutletData
          ?.map((f: any) => listOutlets?.data?.find((e: any) => e?.id === f?.outletId)?.outletName)
          .filter((outletName: any) => outletName !== undefined) ?? []
      )
      setValue('memberTier', dataDetailSurvey?.data?.surveyTierData ?? [])
      setTierValue(
        dataDetailSurvey?.data?.surveyTierData?.length > 0
          ? listTier?.data?.filter(
              (e: any) => dataDetailSurvey?.data?.surveyTierData?.find((f: any) => e?.id === f?.tierId)
            )
          : ['Select All']
      )
      setValue('customerGroupData', dataDetailSurvey?.data?.customerGroupData ?? [])
      setGroupValue(
        dataDetailSurvey?.data?.customerGroupData?.length > 0
          ? listCustomerGroup?.data?.filter(
              (e: any) => dataDetailSurvey?.data?.customerGroupData?.find((f: any) => e?.id === f?.customerGroupId)
            )
          : [{ groupName: 'Select All' }]
      )
      setValue('excludeCustomerGroupData', dataDetailSurvey?.data?.excludeCustomerGroupData)
      setIsNPSQSelected(
        dataDetailSurvey?.data?.surveyQuestionData?.some(
          (formQuestion: any) => formQuestion.surveyQuestionTypeCode === 'NPSQ'
        )
      )
      setExcludeGroupValue(
        dataDetailSurvey?.data?.excludeCustomerGroupData?.length > 0
          ? listCustomerGroup?.data?.filter(
              (x: any) =>
                dataDetailSurvey?.data?.excludeCustomerGroupData?.find((y: any) => x?.id === y?.excludeCustomerGroupId)
            )
          : []
      )
      setValue('surveyQuestionData', dataDetailSurvey?.data?.surveyQuestionData)
      const formData = dataDetailSurvey?.data?.surveyQuestionData?.map((formQuestion: any) => ({
        id: formQuestion?.surveyQuestionId,
        question: formQuestion?.surveyQuestionText,
        type: {
          questionTypeCode: formQuestion?.surveyQuestionTypeCode,
          questionTypeName: listDropdownTypeData?.data?.data?.find(
            (e: any) => e?.questionTypeCode === formQuestion?.surveyQuestionTypeCode
          )?.questionTypeName
        },
        isRequired: formQuestion?.isRequired,
        likertMin: JSON.parse(formQuestion?.questionTypeValue)?.[0] ?? null,
        likertMax:
          JSON.parse(formQuestion?.questionTypeValue)?.[JSON.parse(formQuestion?.questionTypeValue)?.length - 1] ??
          null,
        options: JSON.parse(formQuestion?.questionAnswerData)?.length
          ? JSON.parse(formQuestion?.questionAnswerData)?.map((option: { answerValue: string }, indexing: number) => ({
              value: option.answerValue,
              id: `option${indexing + 1}`,
              checked: false
            }))
          : []
      }))
      setFormQuestions(formData)
      setStatusSurvey(surveyStatus.toUpperCase())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    setValue,
    surveyStatus,
    listCustomerGroup?.data,
    listTier?.data,
    listBrand?.data,
    dataDetailSurvey?.data,
    listDropdownTypeData?.data?.data
  ])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const options: ApexOptions = {
    chart: {
      sparkline: { enabled: true }
    },
    stroke: { lineCap: 'round' },
    colors: [hexToRGBA(theme.palette.primary.main, 1)],
    plotOptions: {
      radialBar: {
        hollow: { size: '55%' },
        dataLabels: {
          name: { show: false },
          value: {
            offsetY: 5,
            fontSize: '1.125rem',
            fontWeight: 500,
            color: '#5A5FE0'
          }
        }
      }
    },
    grid: {
      padding: {
        bottom: -12
      }
    },
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    }
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const optionsCompletion: ApexOptions = {
    chart: {
      sparkline: { enabled: true }
    },
    stroke: { lineCap: 'round' },
    colors: [hexToRGBA(theme.palette.success.main, 1)],
    plotOptions: {
      radialBar: {
        hollow: { size: '55%' },
        dataLabels: {
          name: {
            show: false
          },
          value: {
            offsetY: 5,
            fontSize: '1.125rem',
            fontWeight: 500,
            color: '#5DB921'
          }
        }
      }
    },
    grid: {
      padding: {
        bottom: -12
      }
    },
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    }
  }

  const onChangeTier = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setTierValue(['Select All'])
        setValue('memberTier', [])
      } else {
        setTierValue(values?.map((e: any) => e))
        const memberTier = values?.map((e: any) => ({
          tierId: e?.id,
          tierName: e?.tierName
        }))
        setValue('memberTier', memberTier)
      }
    },
    [setValue]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.groupName === 'Select All')) {
        setGroupValue([{ groupName: 'Select All' }])
        setValue('customerGroupData', [])
      } else {
        setGroupValue(values?.map((e: any) => e))
        const customerGroup = values?.map((e: any) => ({
          customerGroupId: e?.id,
          customerGroupName: e?.groupName
        }))
        setValue('customerGroupData', customerGroup)
      }
    },
    [setValue]
  )

  const onChangeExcludeCustomerGroup = useCallback(
    (values: any) => {
      setExcludeGroupValue(values?.map((e: any) => e))
      const excludeCustomerGroup = values?.map((e: any) => ({
        excludeCustomerGroupId: e?.id,
        excludeCustomerGroupName: e?.groupName
      }))
      setValue('excludeCustomerGroupData', excludeCustomerGroup)
    },
    [setValue]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleFormSubmit = (val: IPropsUpdateNPS) => {
    // Collect form data
    if (statusSurvey === '') {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Choose status'
        })
      )
      return
    }
    if (moment(val?.endPeriod).format('YYYY-MM-DD HH:mm:ss') < moment(val?.startPeriod).format('YYYY-MM-DD HH:mm:ss')) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'End period cannot be less than the start period date'
        })
      )
      return
    }
    const hasNPSQQuestion = formQuestions.some(
      formQuestion => formQuestion?.type && formQuestion?.type?.questionTypeCode === 'NPSQ'
    )
    if (!hasNPSQQuestion) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Question type NPS Question does not exist yet'
        })
      )
      return
    }
    const formData = formQuestions?.map((formQuestion, index) => ({
      questionSeq: index + 1,
      surveyQuestionId: !checkQuestionExist(formQuestion.id) ? formQuestion.id : '',
      questionText: formQuestion.question,
      questionTypeCode: formQuestion?.type?.questionTypeCode,
      questionTypeName: formQuestion?.type?.questionTypeName,
      isRequired: formQuestion?.isRequired,
      questionTypeValue:
        formQuestion?.type?.questionTypeCode === 'NPSQ'
          ? Array.from({ length: 10 }, (_, index) => index + 1)
          : formQuestion.likertMax && formQuestion.likertMin !== undefined
          ? Array.from(
              { length: formQuestion.likertMax - (formQuestion.likertMin || 0) + 1 },
              (_, index) => index + (formQuestion.likertMin || 0)
            )
          : [],
      optionalNotes: '',
      questionAnswerData: formQuestion?.options
        ? formQuestion?.options?.map((option, indexing) => ({
            answerSeq: indexing + 1,
            answerValue: option?.value,
            answerType: formQuestion?.type?.questionTypeCode
          }))
        : []
    }))
    mutate(
      {
        surveyId: surveyId,
        surveyName: val?.surveyName,
        startPeriod: val?.startPeriod ? moment(val?.startPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        endPeriod: val?.endPeriod ? moment(val?.endPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        surveyBrandData: val?.surveyBrandData,
        surveyOutletData: val?.surveyOutletData,
        memberTier: val?.memberTier,
        customerGroupData: val?.customerGroupData,
        excludeCustomerGroupData: val?.excludeCustomerGroupData ? val?.excludeCustomerGroupData : [],
        status:
          statusSurvey === 'ACTIVE'
            ? 'ACTIVE'
            : statusSurvey === 'ACTIVE' && surveyStatus === 'DRAFT'
            ? 'ACTIVE'
            : statusSurvey,
        surveyQuestionData: formData
      },
      {
        onError(err: any) {
          console.log('<<error', err)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err?.response?.data?.message ?? 'Error Submit'
            })
          )
        },
        onSuccess(data) {
          if (data) {
            toNPSPage()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Edit Survey'
              })
            )
          }
        }
      }
    )
  }

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values !== null) {
        const brands = listBrand?.data
          ?.map((e: any) =>
            e?.brandId === values?.brandId
              ? {
                  brandId: e?.brandId,
                  brandName: e?.brandName
                }
              : null
          )
          .filter((item: any) => item !== null)
        setValue('surveyBrandData', brands)
        setBrandValue(values?.brandName)
        setParamsBrand(values?.brandId)
        setValue('surveyOutletData', null)
        setOutletValue(null)
      } else {
        setValue('surveyBrandData', null)
        setBrandValue(null)
        setParamsBrand(null)
        setValue('surveyOutletData', null)
        setOutletValue(null)
      }
    },
    [listBrand?.data, setValue]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values !== null) {
        const outlets = listOutlets?.data
          ?.map((e: any) =>
            e?.id === values?.id
              ? {
                  outletId: e?.id,
                  outletName: e?.outletName,
                  outletCode: e?.outletCode
                }
              : null
          )
          .filter((item: any) => item !== null)
        setValue('surveyOutletData', outlets)
        setOutletValue(values?.outletName)
      } else {
        setValue('surveyOutletData', null)
        setOutletValue(null)
      }
    },
    [listOutlets?.data, setValue]
  )

  const generateUniqueId = () => {
    return Math.random().toString(36).substring(2, 9)
  }

  const handleAddField = useCallback(() => {
    setFormQuestions([
      ...formQuestions,
      { id: `question_${generateUniqueId()}`, question: '', type: '', options: [], isRequired: false }
    ])
  }, [formQuestions])

  const handleDuplicateField = useCallback(
    (data: FormQuestion) => {
      if (data?.type?.questionTypeCode === 'NPSQ') {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `Can only be added once per NPS Survey`
          })
        )
        return
      }
      setFormQuestions([
        ...formQuestions,
        {
          id: `question_${generateUniqueId()}`,
          question: data?.question,
          type: data?.type,
          options: data?.options,
          isRequired: data?.isRequired,
          likertMin: data?.likertMin,
          likertMax: data?.likertMax
        }
      ])
    },
    [dispatch, formQuestions]
  )

  const handleRemoveField = useCallback(
    (index: number) => {
      if (formQuestions?.[index]?.type?.questionTypeCode === 'NPSQ') {
        setIsNPSQSelected(false)
      }
      const data = [...formQuestions]
      data.splice(index, 1)
      setFormQuestions(data)
    },
    [formQuestions]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleQuestionChange = (event: any) => {
    const questionId = event.target.name
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion?.id === questionId) {
        return {
          ...formQuestion,
          question: event.target.value
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleTypeChange = (value: any, questionId: string) => {
    const selectedType = value
    // Check if the selected type is NPSQ
    const isNPSQ = selectedType?.questionTypeCode === 'NPSQ'

    const updatedFormQuestions = formQuestions.map(formQuestion => {
      if (formQuestion.id === questionId) {
        return {
          ...formQuestion,
          type: selectedType,
          isRequired: isNPSQ ? true : false,
          options:
            selectedType?.questionTypeCode === 'MCQ'
              ? initialRadioButtons
              : selectedType?.questionTypeCode === 'SCQ'
              ? initialCheckboxes
              : []
        }
      } else if (isNPSQ && formQuestion.type?.questionTypeCode === 'NPSQ') {
        // Set questionTypeCode to empty string for other NPSQ questions
        return {
          ...formQuestion,
          type: {
            ...formQuestion.type,
            questionTypeCode: ''
          }
        }
      }
      return formQuestion
    })

    setFormQuestions(updatedFormQuestions)
    if (!isNPSQSelected) {
      setIsNPSQSelected(isNPSQ) // Set the flag for NPSQ selection
    }
    const hasNPSQQuestion = updatedFormQuestions.some(
      formQuestion => formQuestion?.type && formQuestion?.type?.questionTypeCode === 'NPSQ'
    )
    if (!hasNPSQQuestion) {
      setIsNPSQSelected(false)
    } else {
      setIsNPSQSelected(true)
    }
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleRequiredChange = (event: boolean, questionId: string) => {
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion?.id === questionId) {
        return {
          ...formQuestion,
          isRequired: event
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleOptionChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, questionId: string) => {
    const { name, value } = event.target
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion?.id === questionId) {
        const updatedOptions = formQuestion?.options.map(option => {
          if (option.id === name) {
            return {
              ...option,
              value: value
            }
          }
          return option
        })
        return {
          ...formQuestion,
          options: updatedOptions
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChangeLikertMin = (questionId: string, min: any) => {
    const parsedMin = min === '' || isNaN(min) ? null : parseInt(min, 10)
    const updatedQuestions = formQuestions?.map(q => (q.id === questionId ? { ...q, likertMin: parsedMin ?? null } : q))
    setFormQuestions(updatedQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChangeLikertMax = (questionId: string, max: any) => {
    const parsedMax = max === '' || isNaN(max) ? null : parseInt(max, 10)
    const updatedQuestions = formQuestions?.map(q => (q.id === questionId ? { ...q, likertMax: parsedMax ?? null } : q))
    setFormQuestions(updatedQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleCheckedButtonChange = (questionId: string, id: string, checked: boolean | undefined) => {
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion?.id === questionId) {
        const updatedOptions = formQuestion?.options.map(option => {
          if (option.id === id) {
            return {
              ...option,
              checked: !checked
            }
          } else {
            return {
              ...option,
              checked: false
            }
          }
          return option
        })
        return {
          ...formQuestion,
          options: updatedOptions
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleAddOption = (questionId: string) => {
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion?.id === questionId) {
        const newOptionId = generateUniqueId()
        const newOption: Option = {
          id: newOptionId,
          value: `Option ${formQuestion?.options?.length + 1}`
        }
        const updatedOptions = [...formQuestion?.options, newOption]
        return {
          ...formQuestion,
          options: updatedOptions
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleRemoveOption = (questionId: string, optionId: string) => {
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion.id === questionId) {
        const updatedOptions = formQuestion?.options.filter(option => option.id !== optionId)
        return {
          ...formQuestion,
          options: updatedOptions
        }
      }
      return formQuestion
    })
    setFormQuestions(updatedFormQuestions)
  }

  const onDragEnd = useCallback(
    (result: DropResult): void => {
      // dropped outside the list
      if (!result.destination) {
        return
      }
      const items: FormQuestion[] = reorder(formQuestions, result.source.index, result.destination.index)
      setFormQuestions(items)
    },
    [formQuestions]
  )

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

  const RenderBoxInfo = useMemo(() => {
    if (!dataDetaiCompletionHistory?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Grid sx={{ mt: 5, mb: '30px' }} spacing={6} container>
          <Grid item xs={6} sm={3}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gridGap: '5px',
                  alignItems: 'center'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    width: '140px',
                    height: '80px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '100%'
                  }}
                >
                  <ReactApexcharts
                    type='radialBar'
                    height={119}
                    options={options}
                    series={[
                      dataDetaiCompletionHistory?.data?.npsScore
                        ? formatNumber(dataDetaiCompletionHistory?.data?.npsScore)
                        : 0
                    ]}
                  />
                </Box>
                <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                  NPS Score
                </Typography>
              </Box>
              <Box
                sx={{
                  mt: '20px',
                  alignItems: 'center'
                }}
              >
                <Typography
                  variant='caption'
                  sx={{
                    fontWeight: 500,
                    fontSize: 12,
                    backgroundColor: '#edeff1',
                    borderRadius: 64,
                    py: 1,
                    px: 2,
                    mt: '20px'
                  }}
                >
                  Last{' '}
                  {`${
                    dataDetaiCompletionHistory?.data?.lastMonth === 0
                      ? dataDetaiCompletionHistory?.data?.lastDay === 0
                        ? ''
                        : dataDetaiCompletionHistory?.data?.lastDay
                      : dataDetaiCompletionHistory?.data?.lastMonth
                  }`}{' '}
                  {`${dataDetaiCompletionHistory?.data?.lastMonth === 0 ? 'Day' : 'Month'}`}
                </Typography>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  width: '180px',
                  height: '85px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '100%'
                }}
              >
                <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                  Total Entries
                </Typography>
                <Typography variant='body1' sx={{ fontWeight: 800, mt: '4px', mb: '27px' }}>
                  {dataDetaiCompletionHistory?.data?.totalEntries
                    ? CoreUtilsNumbro.default.formatCurrency(dataDetaiCompletionHistory?.data?.totalEntries)
                    : 0}
                </Typography>
              </Box>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 20
                }}
              >
                Last{' '}
                {`${
                  dataDetaiCompletionHistory?.data?.lastMonth === 0
                    ? dataDetaiCompletionHistory?.data?.lastDay === 0
                      ? ''
                      : dataDetaiCompletionHistory?.data?.lastDay
                    : dataDetaiCompletionHistory?.data?.lastMonth
                }`}{' '}
                {`${dataDetaiCompletionHistory?.data?.lastMonth === 0 ? 'Day' : 'Month'}`}
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  width: '180px',
                  height: '85px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '100%'
                }}
              >
                <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                  Total Completion
                </Typography>
                <Typography variant='body1' sx={{ fontWeight: 800, mt: '4px', mb: '27px' }}>
                  {dataDetaiCompletionHistory?.data?.totalCompletion
                    ? CoreUtilsNumbro.default.formatCurrency(dataDetaiCompletionHistory?.data?.totalCompletion)
                    : 0}
                </Typography>
              </Box>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 20
                }}
              >
                Last{' '}
                {`${
                  dataDetaiCompletionHistory?.data?.lastMonth === 0
                    ? dataDetaiCompletionHistory?.data?.lastDay === 0
                      ? ''
                      : dataDetaiCompletionHistory?.data?.lastDay
                    : dataDetaiCompletionHistory?.data?.lastMonth
                }`}{' '}
                {`${dataDetaiCompletionHistory?.data?.lastMonth === 0 ? 'Day' : 'Month'}`}
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gridGap: '5px',
                  alignItems: 'center'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    width: '120px',
                    height: '80px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '100%'
                  }}
                >
                  <ReactApexcharts
                    type='radialBar'
                    height={119}
                    options={optionsCompletion}
                    series={[
                      dataDetaiCompletionHistory?.data?.completionRate
                        ? formatNumber(dataDetaiCompletionHistory?.data?.completionRate)
                        : 0
                    ]}
                  />
                </Box>
                <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                  Completion Rate
                </Typography>
              </Box>
              <Box
                sx={{
                  mt: '20px',
                  alignItems: 'center'
                }}
              >
                <Typography
                  variant='caption'
                  sx={{
                    fontWeight: 500,
                    fontSize: 12,
                    backgroundColor: '#edeff1',
                    borderRadius: 64,
                    py: 1,
                    px: 2,
                    mt: '20px'
                  }}
                >
                  Last{' '}
                  {`${
                    dataDetaiCompletionHistory?.data?.lastMonth === 0
                      ? dataDetaiCompletionHistory?.data?.lastDay === 0
                        ? ''
                        : dataDetaiCompletionHistory?.data?.lastDay
                      : dataDetaiCompletionHistory?.data?.lastMonth
                  }`}{' '}
                  {`${dataDetaiCompletionHistory?.data?.lastMonth === 0 ? 'Day' : 'Month'}`}
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </>
    )
  }, [dataDetaiCompletionHistory?.data, options, optionsCompletion])

  const RenderQuestion = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Question List' />
          <CardContent>
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable
                droppableId='droppable'
                isDropDisabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
              >
                {(provided, snapshot): JSX.Element => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={getListStyle(snapshot.isDraggingOver)}
                  >
                    {formQuestions?.map((formQuestion, index) => (
                      <Draggable key={formQuestion?.id} draggableId={formQuestion?.id} index={index}>
                        {(provided, snapshot): JSX.Element => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
                          >
                            <div key={formQuestion?.id}>
                              <Box
                                sx={{
                                  ...styles.boxes
                                }}
                              >
                                <Grid container spacing={2} sx={{ width: '100%' }}>
                                  <Grid item xs={12} sm={0.5}>
                                    <DragIndicator sx={{ mt: 2 }} />
                                  </Grid>
                                  <Grid item xs={12} sm={8}>
                                    <TextField
                                      name={formQuestion?.id}
                                      label='Question Title'
                                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                      sx={disableField}
                                      value={formQuestion?.question}
                                      onChange={handleQuestionChange}
                                      size='small'
                                      fullWidth
                                    />
                                  </Grid>
                                  <Grid item xs={12} sm={3.5}>
                                    <Autocomplete
                                      disablePortal
                                      id='combo-box-demo'
                                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                      options={
                                        typeQuestionOptions?.filter(
                                          (option: any) => !isNPSQSelected || option.questionTypeCode !== 'NPSQ'
                                        ) || []
                                      }
                                      sx={disableField}
                                      onChange={(_e, value) => handleTypeChange(value, formQuestion?.id)}
                                      fullWidth
                                      value={
                                        formQuestion?.type?.questionTypeCode
                                          ? typeQuestionOptions?.find(
                                              (_f: any) => _f?.questionTypeCode === formQuestion?.type?.questionTypeCode
                                            )
                                          : []
                                      }
                                      getOptionLabel={(options: any) => options.label || options}
                                      renderInput={(params: any) => (
                                        <TextField
                                          {...params}
                                          size='small'
                                          required={formQuestion?.question}
                                          className='form-control'
                                          InputLabelProps={{ shrink: true }}
                                          placeholder='Choose Response Type'
                                          label='Response Type'
                                          id='outlined-search'
                                          color='error'
                                        />
                                      )}
                                    />
                                  </Grid>
                                  {formQuestion?.type?.questionTypeCode === 'MCQ' && (
                                    <>
                                      <Grid item xs={12} sm={0.5} />
                                      <Grid item xs={12} sm={11.5}>
                                        {formQuestion?.options?.map(option => (
                                          <div key={option?.id}>
                                            <Box
                                              sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                gap: 3
                                              }}
                                            >
                                              <FormControlLabel
                                                sx={{ mb: 2.5 }}
                                                control={
                                                  <Radio
                                                    checkedIcon={
                                                      <span
                                                        style={{ color: 'rgba(76, 78, 100, 0.54)', fontSize: '24px' }}
                                                      >
                                                        ○
                                                      </span>
                                                    }
                                                    icon={
                                                      <span
                                                        style={{ color: 'rgba(76, 78, 100, 0.54)', fontSize: '24px' }}
                                                      >
                                                        ○
                                                      </span>
                                                    }
                                                    checked={option.checked}
                                                    sx={disableField}
                                                    disabled={
                                                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                                    }
                                                    onChange={() =>
                                                      handleCheckedButtonChange(
                                                        formQuestion?.id,
                                                        option.id,
                                                        option.checked
                                                      )
                                                    }
                                                  />
                                                }
                                                label={
                                                  option.checked ? (
                                                    <TextField
                                                      name={option.id}
                                                      disabled={
                                                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                                      }
                                                      sx={disableField}
                                                      value={option.value}
                                                      size='small'
                                                      onChange={event => handleOptionChange(event, formQuestion?.id)}
                                                      fullWidth
                                                    />
                                                  ) : (
                                                    option.value
                                                  )
                                                }
                                              />
                                              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                                                <Close
                                                  onClick={() => handleRemoveOption(formQuestion?.id, option.id)}
                                                  sx={{ color: 'rgba(76, 78, 100, 0.54)', mt: 3 }}
                                                />
                                              )}
                                            </Box>
                                          </div>
                                        ))}
                                        <Button
                                          type='button'
                                          variant='outlined'
                                          sx={disableField}
                                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                          onClick={() => handleAddOption(formQuestion?.id)}
                                        >
                                          Add Another Option
                                        </Button>
                                      </Grid>
                                    </>
                                  )}
                                  {formQuestion?.type?.questionTypeCode === 'SCQ' && (
                                    <>
                                      <Grid item xs={12} sm={0.5} />
                                      <Grid item xs={12} sm={11.5}>
                                        {formQuestion?.options?.map(option => (
                                          <div key={option.id}>
                                            <Box
                                              sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                gap: 3
                                              }}
                                            >
                                              <FormControlLabel
                                                sx={{ mb: 2.5 }}
                                                control={
                                                  <Checkbox
                                                    checked={option.checked}
                                                    checkedIcon={
                                                      <span
                                                        style={{ color: 'rgba(76, 78, 100, 0.54)', fontSize: '24px' }}
                                                      >
                                                        □
                                                      </span>
                                                    }
                                                    icon={
                                                      <span
                                                        style={{ color: 'rgba(76, 78, 100, 0.54)', fontSize: '24px' }}
                                                      >
                                                        □
                                                      </span>
                                                    }
                                                    sx={disableField}
                                                    disabled={
                                                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                                    }
                                                    onChange={() =>
                                                      handleCheckedButtonChange(
                                                        formQuestion?.id,
                                                        option.id,
                                                        option.checked
                                                      )
                                                    }
                                                  />
                                                }
                                                label={
                                                  option.checked ? (
                                                    <TextField
                                                      name={option.id}
                                                      value={option.value}
                                                      disabled={
                                                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                                      }
                                                      sx={disableField}
                                                      size='small'
                                                      onChange={event => handleOptionChange(event, formQuestion?.id)}
                                                    />
                                                  ) : (
                                                    option.value
                                                  )
                                                }
                                              />
                                              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                                                <Close
                                                  onClick={() => handleRemoveOption(formQuestion?.id, option.id)}
                                                  sx={{ color: 'rgba(76, 78, 100, 0.54)', mt: 3 }}
                                                />
                                              )}
                                            </Box>
                                          </div>
                                        ))}
                                        <Button
                                          type='button'
                                          variant='outlined'
                                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                          sx={disableField}
                                          onClick={() => handleAddOption(formQuestion?.id)}
                                        >
                                          Add Another Option
                                        </Button>
                                      </Grid>
                                    </>
                                  )}
                                  {formQuestion?.type?.questionTypeCode === 'LSQ' && (
                                    <>
                                      <Grid item xs={12} sm={0.5} />
                                      <Grid item xs={12} sm={11.5}>
                                        <Box
                                          sx={{
                                            display: 'flex',
                                            gap: 3,
                                            mt: 2
                                          }}
                                        >
                                          <TextField
                                            sx={[{ width: 45 }, disableField]}
                                            value={formQuestion?.likertMin}
                                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                            onChange={e => handleChangeLikertMin(formQuestion?.id, e.target.value)}
                                            size='small'
                                            required={formQuestion?.type?.questionTypeCode === 'LSQ'}
                                            onKeyPress={event => {
                                              if (!/[0-9]/.test(event.key)) {
                                                event.preventDefault()
                                              }
                                            }}
                                          />
                                          <InputLabel sx={{ mt: 3 }}>To</InputLabel>
                                          <TextField
                                            sx={[{ width: 45 }, disableField]}
                                            value={formQuestion?.likertMax}
                                            size='small'
                                            required={formQuestion?.type?.questionTypeCode === 'LSQ'}
                                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                            onChange={e => handleChangeLikertMax(formQuestion?.id, e.target.value)}
                                            onKeyPress={event => {
                                              if (!/[0-9]/.test(event.key)) {
                                                event.preventDefault()
                                              }
                                            }}
                                          />
                                        </Box>
                                      </Grid>
                                    </>
                                  )}
                                  {formQuestion?.type?.questionTypeCode === 'NPSQ' && (
                                    <>
                                      <Grid item xs={12} sm={0.5} />
                                      <Grid item xs={12} sm={11.5}>
                                        <Box
                                          sx={{
                                            display: 'flex',
                                            gap: 3,
                                            mt: 2
                                          }}
                                        >
                                          <InputLabel sx={{ mt: 3, mx: 1 }}>1</InputLabel>
                                          <InputLabel sx={{ mt: 3, mx: 1 }}>To</InputLabel>
                                          <InputLabel sx={{ mt: 3, mx: 1 }}>10</InputLabel>
                                        </Box>
                                      </Grid>
                                    </>
                                  )}
                                  <Box
                                    sx={{
                                      ...styles.bodyBox
                                    }}
                                  ></Box>
                                  <Grid item xs={12} sm={0.5} />
                                  <Grid item xs={12} sm={10}>
                                    <FormControlLabel
                                      control={
                                        <Switch
                                          className='mt-2 mb-2 me-1 mb-sm-8'
                                          sx={disableField}
                                          onChange={(_, val) => {
                                            handleRequiredChange(val, formQuestion?.id)
                                          }}
                                          disabled={
                                            formQuestion?.type?.questionTypeCode === 'NPSQ' ||
                                            !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                          }
                                          checked={formQuestion?.isRequired}
                                        />
                                      }
                                      label={'Required'}
                                    />
                                  </Grid>
                                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                                    <>
                                      <Grid item xs={12} sm={0.5}>
                                        <DeleteOutline
                                          sx={{ cursor: 'pointer', mt: 4, color: 'rgba(76, 78, 100, 0.54)' }}
                                          onClick={() => handleRemoveField(index)}
                                        />
                                      </Grid>
                                      <Grid item xs={12} sm={0.55}>
                                        <ContentCopy
                                          onClick={() => handleDuplicateField(formQuestion)}
                                          sx={{ cursor: 'pointer', mt: 4, color: 'rgba(76, 78, 100, 0.54)' }}
                                        />
                                      </Grid>
                                    </>
                                  )}
                                </Grid>
                              </Box>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
            <Button
              sx={[{ mt: 5 }]}
              startIcon={<Add />}
              size='medium'
              variant='outlined'
              color='secondary'
              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
              onClick={handleAddField}
            >
              Add Question
            </Button>
          </CardContent>
        </Card>
      </>
    )
  }, [
    ability,
    formQuestions,
    handleAddField,
    handleAddOption,
    handleChangeLikertMax,
    handleChangeLikertMin,
    handleCheckedButtonChange,
    handleDuplicateField,
    handleOptionChange,
    handleQuestionChange,
    handleRemoveField,
    handleRemoveOption,
    handleRequiredChange,
    handleTypeChange,
    isNPSQSelected,
    onDragEnd,
    router.pathname
  ])

  const RenderHistory = useMemo(() => {
    return (
      <>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader title='NPS History' />
          <MaterialReactTable
            columns={columns()}
            enableRowNumbers
            rowNumberMode='static'
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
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
        </Card>
      </>
    )
  }, [
    data?.data,
    data?.total,
    globalFilter,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    pagination,
    renderToolbar
  ])

  const RenderForm = useMemo(() => {
    if (!listBrand?.data || !listCustomerGroup?.data || !listDropdownTypeData?.data?.data || !listTier?.data)
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    return (
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        {RenderBoxInfo}
        <Card sx={{ mt: 5 }}>
          <CardHeader title='View Detail' />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Survey Name'
                  fullWidth
                  placeholder='Enter Survey Name'
                  disabled={surveyStatus !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  {...register('surveyName', {
                    required: 'This is required'
                  })}
                  sx={disableField}
                  InputLabelProps={{ shrink: true }}
                  color='error'
                  error={get(errors, 'surveyName.message', '') === '' ? false : true}
                  helperText={get(errors, 'surveyName.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('startPeriod', {
                    required: 'This is required.'
                  })}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  id='date'
                  sx={disableField}
                  label='Survey Period Start'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='error'
                  error={get(errors, 'startPeriod.message', '') === '' ? false : true}
                  helperText={get(errors, 'startPeriod.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('endPeriod', {
                    required: 'This is required.'
                  })}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  id='date'
                  sx={disableField}
                  label='Survey Period End'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='error'
                  error={get(errors, 'endPeriod.message', '') === '' ? false : true}
                  helperText={get(errors, 'endPeriod.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  options={listBrand?.data || []}
                  onChange={(_, values) => {
                    onChangeBrands(values)
                  }}
                  value={brandValue || []}
                  disabled={surveyStatus !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  getOptionLabel={(options: any) => options.brandName || options}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('brandNames', {
                        required: brandValue?.length === 0 && 'This is required'
                      })}
                      className='form-control'
                      placeholder='Enter Brand'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Brand'
                      color='error'
                      error={get(errors, 'brandNames.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.brandNames && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.brandNames?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={listOutlets?.data || []}
                  disabled={surveyStatus !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  onChange={(_, values) => onChangeOutlets(values)}
                  getOptionLabel={(options: any) => options.outletName || options}
                  value={outletValue}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('outletNames', {
                        required: outletValue?.length === 0 && 'This is required'
                      })}
                      className='form-control'
                      placeholder='Enter Outlet'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Outlet'
                      color='error'
                      error={get(errors, 'outletNames.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.outletNames && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.outletNames?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={listTier?.data || []}
                  sx={disableField}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  onChange={(e, values) => onChangeTier(values)}
                  getOptionLabel={(options: any) => options.tierName || options}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  value={tierValue}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Member Tier'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Member Tier'
                      color='error'
                      error={get(errors, 'memberTiers.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.memberTiers && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.memberTiers?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  sx={disableField}
                  options={listCustomerGroup?.data || []}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  onChange={(e, values) => onChangeCustomerGroup(values)}
                  getOptionLabel={(options: any) => options.groupName || options}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return [{ groupName: 'Select All' }, ...filtered]
                  }}
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.groupName}
                      </li>
                    )
                  }}
                  value={groupValue}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Customer Group'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Customer Group'
                      color='error'
                      error={get(errors, 'customerGroupDatas.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.customerGroupDatas && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.customerGroupDatas?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  multiple
                  disablePortal
                  value={excludeGroupValue}
                  id='combo-box-demo'
                  sx={disableField}
                  options={listCustomerGroup?.data || []}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  onChange={(e, values) => onChangeExcludeCustomerGroup(values)}
                  getOptionLabel={(options: any) => options.groupName}
                  fullWidth
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.groupName}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Exclude Customer Group'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Exclude Customer Group'
                      color='error'
                      error={get(errors, 'excludeCustomerGroupData.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              {surveyStatus !== 'DRAFT' && (
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth required>
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={surveyStatus.toUpperCase()}
                      onChange={(e: any) => {
                        e.target.value === 'ACTIVE' ? setStatusSurvey('ACTIVE') : setStatusSurvey('INACTIVE')
                      }}
                    >
                      <FormControlLabel
                        value='ACTIVE'
                        sx={disableField}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        control={<Radio size='small' />}
                        label='Active'
                      />
                      <FormControlLabel
                        value='INACTIVE'
                        sx={disableField}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        control={<Radio size='small' />}
                        label='Inactive'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </Card>
        <TabContext value={value}>
          <TabList variant='scrollable' sx={{ my: 5 }} onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Questions' iconPosition='start' />
            <Tab value='2' label='History' iconPosition='start' />
          </TabList>
          <TabPanel value='1'>
            <Typography>{RenderQuestion}</Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>{RenderHistory}</Typography>
          </TabPanel>
        </TabContext>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <Card sx={{ mt: '24px' }}>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 3
                }}
              >
                <Button
                  onClick={() => surveyStatus === 'DRAFT' && setStatusSurvey('ACTIVE')}
                  disabled={isLoading}
                  type='submit'
                  variant='contained'
                  color='primary'
                >
                  Submit
                </Button>
                <Button
                  size='medium'
                  disabled={isLoading}
                  color='secondary'
                  variant='outlined'
                  onClick={() => {
                    router.push(`/nps`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              {surveyStatus === 'DRAFT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  onClick={() => setStatusSurvey('DRAFT')}
                  size='medium'
                  type='submit'
                  color='secondary'
                  variant='outlined'
                >
                  Save As Draft
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </form>
    )
  }, [
    listBrand?.data,
    listCustomerGroup?.data,
    listDropdownTypeData?.data?.data,
    listTier?.data,
    handleSubmit,
    handleFormSubmit,
    RenderBoxInfo,
    register,
    errors,
    ability,
    router,
    brandValue,
    listOutlets?.data,
    outletValue,
    tierValue,
    groupValue,
    excludeGroupValue,
    surveyStatus,
    value,
    RenderQuestion,
    RenderHistory,
    isLoading,
    onChangeBrands,
    onChangeOutlets,
    onChangeTier,
    filter,
    onChangeCustomerGroup,
    onChangeExcludeCustomerGroup
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default DetailNPS
