import React, { SyntheticEvent, useCallback, useMemo, useState, useContext, useEffect } from 'react'
import {
  Autocomplete,
  Box,
  Button,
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
  useExportFileHistoryGeneral,
  useGetListBrand,
  useGetListCustomerGroup,
  useGetListOutlet,
  useGetListQuestionType,
  useGetListTier,
  useGetDetailCompletionGeneral,
  useGetListTableHistoryGeneral,
  useGetDropdownContentNotification,
  useGetListVoucher,
  useGetListCoins,
  useGetDetailGeneral,
  useUpdateGeneral
} from 'src/hook'
import ReactApexcharts from 'backoffice/src/core/components/react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { useTheme } from '@mui/material/styles'
import { hexToRGBA } from 'backoffice/src/core/utils/hex-to-rgba'
import { useForm } from 'react-hook-form'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IPropsGeneral } from 'src/types'
import { Add, ContentCopy, DeleteOutline, Close, DragIndicator } from '@mui/icons-material'
import { DragDropContext, Draggable, DraggingStyle, Droppable, DropResult, NotDraggingStyle } from 'react-beautiful-dnd'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { FileUploadOutlined } from '@mui/icons-material'
import columns from './columnGeneral'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import useGetDropdownPopUp from 'src/hook/useGetDropdownPopUp'
import { isEmpty, get } from 'lodash'
import { NumericFormat } from 'react-number-format'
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

const toSnakeCase = (str: any) => {
  return str.toUpperCase().replace(/\s+/g, '_')
}
interface Option {
  id: string
  value: string
  checked?: boolean
}

interface FormQuestion {
  id: string
  question: string
  type: any
  isRequired: boolean
  options: Option[]
  likertMin?: number | null
  likertMax?: number | null
}

const typeOptions = [
  { label: 'Voucher', value: 'VOUCHER' },
  // { label: 'Coins', value: 'COINS' },
  { label: 'No Reward', value: 'NO_REWARD' }
]

const triggerOptions = [
  { label: 'Transaction', value: 'TRANSACTION' },
  { label: 'No Trigger', value: 'NO_TRIGGER' }
]

const typeQuestionOptions = [
  { label: 'Short Answer', value: 'SA' },
  { label: 'Long Answer', value: 'LA' },
  { label: 'Multiple Answer', value: 'MA' },
  { label: 'Check Boxes', value: 'CB' },
  { label: 'Likert Scale', value: 'LS' }
]

const generateUniqueId = () => {
  return Math.random().toString(36).substring(2, 9)
}

const initialFormQuestions: FormQuestion[] = [
  {
    id: `question_${generateUniqueId()}`,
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
  const { data: dataDetailSurvey, refetch } = useGetDetailGeneral({ surveyId })
  const { data: dataDetaiCompletionHistory } = useGetDetailCompletionGeneral({ surveyId })
  const { data: dataDropdownContentNotification } = useGetDropdownContentNotification()
  const { data: dataDropdownPopUp } = useGetDropdownPopUp()
  const { data: listDropdownTypeData } = useGetListQuestionType()
  const { data: listVoucher } = useGetListVoucher()
  const { data: listCoins } = useGetListCoins()
  const router = useRouter()
  const [formQuestions, setFormQuestions] = useState<FormQuestion[]>(initialFormQuestions)
  const { data: listTier } = useGetListTier()
  const filter = createFilterOptions()
  const mutationExport = useExportFileHistoryGeneral({ surveyId })
  const [statusSurvey, setStatusSurvey] = useState<string>('')
  const [rewards, setRewards] = useState<string>()
  const [triggers, setTriggers] = useState<string>()
  const { mutate } = useUpdateGeneral({ surveyId })
  const dispatch = useAppDispatch()
  const [tierValue, setTierValue] = useState<any>([])
  const { data: listBrand } = useGetListBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listOutlets } = useGetListOutlet({
    brandIds: !paramsBrand ? null : paramsBrand
  })
  const [groupValue, setGroupValue] = useState<any>([])
  const [excludeGroupValue, setExcludeGroupValue] = useState<any>([])
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [isNPSQSelected, setIsNPSQSelected] = useState<Boolean>(false)
  const toNPSPage = () => router.push(`/nps`)
  const [isPushNotification, setIsPushNotification] = useState<boolean>(true)
  const [isPopUpBanner, setIsPopUpBanner] = useState<boolean>(true)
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
  const { data, isError, isFetching, isLoading } = useGetListTableHistoryGeneral({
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
              const fileName = `general_survey_list_history.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    watch,
    formState: { errors }
  } = useForm<IPropsGeneral>()

  const watchState = watch()

  useEffect(() => {
    if (
      !isEmpty(dataDetailSurvey?.data) &&
      !isEmpty(listCustomerGroup?.data) &&
      !isEmpty(listTier?.data) &&
      !isEmpty(listBrand?.data) &&
      !isEmpty(dataDropdownContentNotification?.data) &&
      !isEmpty(listOutlets?.data)
    ) {
      setValue('name', dataDetailSurvey?.data?.name)
      setValue('startPeriod', dataDetailSurvey?.data?.startPeriod)
      setValue('endPeriod', dataDetailSurvey?.data?.endPeriod)
      setValue('trigger', dataDetailSurvey?.data?.trigger)
      setTriggers(dataDetailSurvey?.data?.trigger)
      setValue('triggerValue', dataDetailSurvey?.data?.triggerValue)
      setValue('reward', dataDetailSurvey?.data?.reward)
      setRewards(dataDetailSurvey?.data?.reward)
      setValue('rewardId', dataDetailSurvey?.data?.rewardId)
      setValue('rewardName', dataDetailSurvey?.data?.rewardName)
      setValue('isPushNotif', dataDetailSurvey?.data?.isPushNotif)
      setIsPushNotification(dataDetailSurvey?.data?.isPushNotif)
      setValue('notifId', dataDetailSurvey?.data?.notifId)
      setValue('notifName', dataDetailSurvey?.data?.notifName)
      setValue('isPopUp', dataDetailSurvey?.data?.isPopUp)
      setIsPopUpBanner(dataDetailSurvey?.data?.isPopUp)
      setValue('popUpId', dataDetailSurvey?.data?.popUpId)
      setValue('popUpName', dataDetailSurvey?.data?.popUpName)
      setValue('brands', dataDetailSurvey?.data?.brands ?? [])
      setParamsBrand(
        listBrand?.data
          ?.filter((e: any) => dataDetailSurvey?.data?.brands?.find((f: any) => e?.brandId === f?.brandId)?.brandId)
          .map((brand: any) => brand.brandId)
      )
      setBrandValue(
        isEmpty(dataDetailSurvey?.data?.brands)
          ? ['Select All']
          : listBrand?.data?.filter((e: any) =>
              dataDetailSurvey?.data?.brands?.find((f: any) => e?.brandId === f?.brandId)
            )
      )
      setValue('outlets', dataDetailSurvey?.data?.outlets ?? [])
      setOutletValue(
        isEmpty(dataDetailSurvey?.data?.outlets) ? [{ outletName: 'Select All' }] : dataDetailSurvey?.data?.outlets
      )
      setValue('tiers', dataDetailSurvey?.data?.tiers ?? [])
      setTierValue(
        isEmpty(dataDetailSurvey?.data?.tiers)
          ? ['Select All']
          : listTier?.data?.filter((e: any) => dataDetailSurvey?.data?.tiers?.find((f: any) => e?.id === f?.tierId))
      )
      setValue('groups', dataDetailSurvey?.data?.groups ?? [])
      setGroupValue(
        isEmpty(dataDetailSurvey?.data?.groups)
          ? [{ groupName: 'Select All' }]
          : listCustomerGroup?.data?.filter((e: any) =>
              dataDetailSurvey?.data?.groups?.find((f: any) => e?.id === f?.groupId)
            )
      )
      setValue('excludeGroups', dataDetailSurvey?.data?.excludeGroups)
      setIsNPSQSelected(
        dataDetailSurvey?.data?.questions?.some((formQuestion: any) => formQuestion.surveyQuestionTypeCode === 'NPSQ')
      )
      setExcludeGroupValue(
        isEmpty(dataDetailSurvey?.data?.excludeGroups)
          ? []
          : listCustomerGroup?.data?.filter((x: any) =>
              dataDetailSurvey?.data?.excludeGroups?.find((y: any) => x?.id === y?.excludeGroupId)
            )
      )
      setValue('questions', dataDetailSurvey?.data?.questions)
      const formData = dataDetailSurvey?.data?.questions?.map((formQuestion: any) => ({
        id: formQuestion?.questionId,
        question: formQuestion?.question,
        type: formQuestion?.type,
        isRequired: formQuestion?.isRequired,
        likertMin: formQuestion?.type === 'LS' ? formQuestion?.questionValue?.[0]?.position : null,
        likertMax:
          formQuestion?.type === 'LS'
            ? formQuestion?.questionValue?.[formQuestion?.questionValue?.length - 1]?.position
            : null,
        options:
          formQuestion?.type === 'LS'
            ? []
            : formQuestion?.questionValue?.length
            ? formQuestion?.questionValue?.map((option: { question: string }, indexing: number) => ({
                value: option.question,
                id: `option_${generateUniqueId()}`,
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
        setValue('tiers', [])
      } else {
        setTierValue(values?.map((e: any) => e))
        const tiers = values?.map((e: any) => ({
          tierId: e?.id,
          tierName: e?.tierName
        }))
        setValue('tiers', tiers)
      }
    },
    [setValue]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.groupName === 'Select All')) {
        setGroupValue([{ groupName: 'Select All' }])
        setValue('groups', [])
      } else {
        setGroupValue(values?.map((e: any) => e))
        const customerGroup = values?.map((e: any) => ({
          groupId: e?.id,
          groupName: e?.groupName
        }))
        setValue('groups', customerGroup)
      }
    },
    [setValue]
  )

  const onChangeExcludeCustomerGroup = useCallback(
    (values: any) => {
      setExcludeGroupValue(values?.map((e: any) => e))
      const excludeCustomerGroup = values?.map((e: any) => ({
        excludeGroupId: e?.id,
        excludeGroupName: e?.groupName
      }))
      setValue('excludeGroups', excludeCustomerGroup)
    },
    [setValue]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleFormSubmit = (val: IPropsGeneral) => {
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

    const formData = formQuestions.map((formQuestion, index) => ({
      position: index + 1,
      question: formQuestion.question,
      type: formQuestion?.type,
      isRequired: formQuestion.isRequired,
      questionValue:
        formQuestion?.type === 'LS'
          ? formQuestion.likertMax &&
            formQuestion.likertMin !== undefined &&
            Array.from({ length: formQuestion.likertMax - (formQuestion.likertMin || 0) + 1 }, (_, index) => ({
              position: (index + 1).toString(),
              question: (index + 1).toString()
            }))
          : formQuestion.options
          ? formQuestion.options.map((option, indexing) => ({
              position: indexing + 1,
              question: option.value
            }))
          : []
    }))
    mutate(
      {
        name: val?.name,
        startPeriod: val?.startPeriod ? moment(val?.startPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        endPeriod: val?.endPeriod ? moment(val?.endPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        trigger: toSnakeCase(val?.trigger),
        triggerValue: val?.triggerValue,
        reward: toSnakeCase(val?.reward),
        rewardId: val?.rewardId ?? null,
        rewardName: val?.rewardName ?? null,
        isPushNotif: isPushNotification,
        notifId: val?.notifId ?? null,
        notifName: val?.notifName ?? null,
        isPopUp: isPopUpBanner,
        popUpId: val?.popUpId ?? null,
        popUpName: val?.popUpName ?? null,
        status:
          statusSurvey === 'ACTIVE'
            ? 'ACTIVE'
            : statusSurvey === 'ACTIVE' && surveyStatus === 'DRAFT'
            ? 'ACTIVE'
            : statusSurvey,
        brands: val?.brands,
        outlets: val?.outlets,
        tiers: val?.tiers,
        groups: val?.groups,
        excludeGroups: val?.excludeGroups ? val?.excludeGroups : [],
        questions: formData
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
        onSuccess(data: any) {
          if (data) {
            router.push(`/nps?value=2`)
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Edit General Survey'
              })
            )
          }
        }
      }
    )
  }

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setBrandValue(['Select All'])
        setValue('brands', [])
        setParamsBrand(listBrand?.data?.map((e: any) => e?.brandId))
      } else {
        setBrandValue(values?.map((e: any) => e))
        setValue(
          'brands',
          values?.map((e: any) => ({
            brandId: e?.brandId,
            brandName: e?.brandName
          }))
        )
        setParamsBrand(values?.map((e: any) => e?.brandId))
      }
      setValue('outlets', [])
      setOutletValue([])
    },
    [listBrand?.data, setValue]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.outletName === 'Select All')) {
        setOutletValue([{ outletName: 'Select All', id: 0 }])
        setValue('outlets', [])
      } else {
        setOutletValue(
          values?.length === listOutlets?.data?.length
            ? [{ outletName: 'Select All', id: 0 }]
            : values?.map((e: any) => e)
        )
        setValue(
          'outlets',
          values?.map((e: any) => ({
            outletId: e?.id,
            outletName: e?.outletName,
            outletCode: e?.outletCode
          }))
        )
      }
    },
    [listOutlets?.data, setValue]
  )

  const handleChangeContentNotification = useCallback(
    (values: any) => {
      if (values) {
        setValue('notifId', values.id)
        setValue('notifName', values.contentName)
      }
    },
    [setValue]
  )

  const handleChangePopUp = useCallback(
    (values: any) => {
      if (values) {
        setValue('popUpId', values.contentId)
        setValue('popUpName', values.contentName)
      }
    },
    [setValue]
  )

  const onChangeVoucher = useCallback(
    (values: any) => {
      if (values) {
        setValue('rewardId', values.voucherId ?? null)
        setValue('rewardName', values.voucherName ?? null)
      }
    },
    [setValue]
  )

  const handleAddField = useCallback(() => {
    setFormQuestions([
      ...formQuestions,
      { id: `question_${generateUniqueId()}`, question: '', type: '', options: [], isRequired: false }
    ])
  }, [formQuestions])

  const handleDuplicateField = useCallback(
    (data: FormQuestion) => {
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
    [formQuestions]
  )

  const handleRemoveField = useCallback(
    (index: number) => {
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
    const selectedType = value?.value

    const updatedFormQuestions = formQuestions.map(formQuestion => {
      if (formQuestion.id === questionId) {
        return {
          ...formQuestion,
          type: selectedType,
          options: selectedType === 'MA' ? initialRadioButtons : selectedType === 'CB' ? initialCheckboxes : []
        }
      }
      return formQuestion
    })

    setFormQuestions(updatedFormQuestions)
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
          <Grid item xs={6} sm={4}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  width: '280px',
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
          <Grid item xs={6} sm={4}>
            <Card sx={{ p: '20px', overflow: 'auto' }}>
              <Box
                sx={{
                  width: '280px',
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
          <Grid item xs={6} sm={4}>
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
                    width: '180px',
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
  }, [dataDetaiCompletionHistory?.data, optionsCompletion])

  const RenderHistory = useMemo(() => {
    return (
      <>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader title='Survey General History' />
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
    if (
      !listBrand?.data ||
      !listCustomerGroup?.data ||
      !listDropdownTypeData?.data?.data ||
      !dataDropdownContentNotification?.data ||
      !listTier?.data ||
      isEmpty(dataDetailSurvey?.data)
    )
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
                  disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  {...register('name', {
                    required: 'This is required'
                  })}
                  sx={disableField}
                  InputLabelProps={{ shrink: true }}
                  color='error'
                  error={get(errors, 'name.message', '') === '' ? false : true}
                  helperText={get(errors, 'name.message', undefined)}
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
                  multiple
                  options={listBrand?.data || []}
                  disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  onChange={(_, values) => {
                    onChangeBrands(values)
                  }}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  value={brandValue || []}
                  getOptionLabel={(options: any) => options.brandName || options}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Brand'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Brand'
                      color='error'
                      error={get(errors, 'brands.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.brands && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.brands?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  multiple
                  options={listOutlets?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listOutlets?.data?.length ? [{ outletName: 'Select All' }, ...filtered] : [...filtered]
                  }}
                  disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  onChange={(_, values) => onChangeOutlets(values)}
                  getOptionLabel={(options: any) => options.outletName || options}
                  value={outletValue}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Outlet'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Outlet'
                      color='error'
                      error={get(errors, 'outlets.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.outlets && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.outlets?.message}</>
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
                  onChange={(e, values) => onChangeTier(values)}
                  getOptionLabel={(options: any) => options.tierName || options}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  value={tierValue}
                  sx={disableField}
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
                      error={get(errors, 'tiers.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.tiers && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.tiers?.message}</>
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  options={listCustomerGroup?.data || []}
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
                      error={get(errors, 'groups.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.groups && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.groups?.message}</>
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  options={listCustomerGroup?.data || []}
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
                      error={get(errors, 'excludeGroups.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={triggerOptions || []}
                  fullWidth
                  disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  getOptionLabel={option => option?.label}
                  onChange={(_, e) => {
                    setTriggers(e?.value ?? '')
                  }}
                  value={triggerOptions?.find((_f: any) => _f.value === watchState.trigger) || null}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('trigger', { required: 'This is required.' })}
                      className='form-control'
                      label='Trigger'
                      placeholder='Choose Trigger'
                      size='small'
                      id='outlined-search'
                      color='error'
                      error={get(errors, 'trigger.message', '') === '' ? false : true}
                      helperText={get(errors, 'trigger.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {triggers === 'TRANSACTION' ? (
                <Grid item xs={12} sm={6}>
                  <NumericFormat
                    size='small'
                    label={`Minimum Transaction Amount`}
                    placeholder={`Enter Minimum Transaction Amount`}
                    customInput={TextField}
                    disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={disableField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    value={watchState.triggerValue}
                    {...register('triggerValue', {
                      required: triggers === 'TRANSACTION' && 'This is required.'
                    })}
                    onKeyPress={(event: any) => {
                      if (!/^[0-9]+$/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    onValueChange={val => {
                      const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                      setValue('triggerValue', floatValue)
                    }}
                    error={get(errors, 'triggerValue.message', '') === '' ? false : true}
                    helperText={get(errors, 'triggerValue.message', undefined)}
                  />
                </Grid>
              ) : (
                <Grid item xs={12} sm={6}></Grid>
              )}
              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={typeOptions || []}
                  fullWidth
                  disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  sx={disableField}
                  onChange={(_, e) => {
                    setRewards(e?.value ?? '')
                  }}
                  value={typeOptions?.find((_f: any) => _f.value === rewards) || null}
                  getOptionLabel={option => option?.label}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('reward', { required: 'This is required.' })}
                      className='form-control'
                      label='Reward'
                      placeholder='Choose Reward'
                      size='small'
                      id='outlined-search'
                      color='error'
                      error={get(errors, 'reward.message', '') === '' ? false : true}
                      helperText={get(errors, 'reward.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {rewards === 'VOUCHER' && (
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={
                      listVoucher?.data?.map((e: any) => ({
                        ...e,
                        voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                      })) || []
                    }
                    disabled={statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={disableField}
                    {...register('rewardName', { required: rewards === 'VOUCHER' && 'This is required.' })}
                    onChange={(e, values) => {
                      onChangeVoucher(values)
                    }}
                    defaultValue={listVoucher?.data
                      ?.map((e: any) => ({ ...e, voucherLabel: `${e?.voucherCode} - ${e?.voucherName}` }))
                      ?.find((e: any) => dataDetailSurvey?.data?.rewardId === e?.voucherId)}
                    getOptionLabel={(options: any) => options.voucherLabel}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Voucher ID'
                        placeholder='Choose Voucher ID'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'rewardName.message', '') === '' ? false : true}
                        helperText={get(errors, 'rewardName.message', undefined)}
                      />
                    )}
                  />
                </Grid>
              )}
              {rewards === 'COINS' && (
                <>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listCoins || []}
                      getOptionLabel={(options: any) => options?.name}
                      fullWidth
                      sx={disableField}
                      disabled={
                        statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardId', {
                            required: rewards === 'COINS' && 'This is required.'
                          })}
                          className='form-control'
                          label='Coins Program'
                          placeholder='Choose Coins Program'
                          size='small'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'rewardId.message', '') === '' ? false : true}
                          helperText={get(errors, 'rewardId.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <NumericFormat
                      size='small'
                      label={`Coin Amount`}
                      placeholder={`Enter Coin Amount`}
                      customInput={TextField}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      disabled={
                        statusSurvey !== 'DRAFT' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      sx={disableField}
                      color='error'
                      {...register('rewardValue', {
                        required: rewards === 'COINS' && 'This is required.'
                      })}
                      value={watchState.rewardValue}
                      onKeyPress={(event: any) => {
                        if (!/^[0-9]+$/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      onValueChange={val => {
                        const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                        setValue('rewardValue', floatValue)
                      }}
                      error={get(errors, 'rewardValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'rewardValue.message', undefined)}
                    />
                  </Grid>
                </>
              )}
              <Grid item xs={12}>
                <Typography>Display On</Typography>
                <FormControlLabel
                  sx={{ mb: '1px' }}
                  control={
                    <Switch
                      checked={isPushNotification}
                      sx={disableField}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      onChange={() => setIsPushNotification(!isPushNotification)}
                    />
                  }
                  label='Push Notification'
                />
              </Grid>
              {isPushNotification && (
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dataDropdownContentNotification?.data || []}
                    onChange={(_e, value) => {
                      handleChangeContentNotification(value)
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    fullWidth
                    sx={disableField}
                    defaultValue={
                      dataDropdownContentNotification?.data &&
                      dataDropdownContentNotification?.data[
                        dataDropdownContentNotification?.data?.findIndex(
                          (x: any) => x?.id === dataDetailSurvey?.data?.notifId
                        ) ?? 0
                      ]
                    }
                    getOptionLabel={(options: any) => options.contentName}
                    renderInput={(params: any) => (
                      <TextField
                        {...params}
                        className='form-control'
                        InputLabelProps={{ shrink: true }}
                        placeholder='Choose Push Notification Program'
                        size='small'
                        label='Push Notification Program'
                        id='outlined-search'
                        color='error'
                      />
                    )}
                  />
                </Grid>
              )}
              {/* {isPopUpBanner && (
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dataDropdownPopUp?.data || []}
                    onChange={(_e, value) => {
                      handleChangePopUp(value)
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    fullWidth
                        sx={disableField}
                    defaultValue={
                      dataDropdownPopUp?.data &&
                      dataDropdownPopUp?.data[
                        dataDropdownPopUp?.data?.findIndex(
                          (x: any) => x?.contentId === dataDetailSurvey?.data?.notifId
                        ) ?? 0
                      ]
                    }
                    getOptionLabel={(options: any) => options.contentName}
                    renderInput={(params: any) => (
                      <TextField
                        {...params}
                        required
                        className='form-control'
                        InputLabelProps={{ shrink: true }}
                        placeholder='Choose Pop-up Banner'
                        size='small'
                        label='Pop-up Banner'
                        id='outlined-search'
                        color='error'
                      />
                    )}
                  />
                </Grid>
              )} */}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        control={<Radio size='small' required />}
                        label='Active'
                        sx={disableField}
                      />
                      <FormControlLabel
                        value='INACTIVE'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        control={<Radio size='small' required />}
                        label='Inactive'
                        sx={disableField}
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
            <Typography>
              <>
                <Card>
                  <CardHeader title='Question List' />
                  <CardContent>
                    <DragDropContext onDragEnd={onDragEnd}>
                      <Droppable
                        droppableId='droppable'
                        isDropDisabled={
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                          surveyStatus === 'ACTIVE' ||
                          data?.total > 0
                        }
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
                                              sx={disableField}
                                              disabled={
                                                !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                surveyStatus === 'ACTIVE' ||
                                                data?.total > 0
                                              }
                                              value={formQuestion?.question}
                                              onChange={handleQuestionChange}
                                              required={formQuestion?.id !== ''}
                                              size='small'
                                              fullWidth
                                            />
                                          </Grid>
                                          <Grid item xs={12} sm={3.5}>
                                            <Autocomplete
                                              disablePortal
                                              id='combo-box-demo'
                                              sx={disableField}
                                              disabled={
                                                !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                surveyStatus === 'ACTIVE' ||
                                                data?.total > 0
                                              }
                                              options={typeQuestionOptions || []}
                                              onChange={(_e, value) => handleTypeChange(value, formQuestion.id)}
                                              fullWidth
                                              getOptionLabel={(options: any) => options.label || options}
                                              value={
                                                formQuestion?.type
                                                  ? typeQuestionOptions?.find(
                                                      (_f: any) => _f?.value === formQuestion?.type
                                                    )
                                                  : []
                                              }
                                              renderInput={(params: any) => (
                                                <TextField
                                                  {...params}
                                                  size='small'
                                                  required={formQuestion?.question !== ''}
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
                                          {formQuestion?.type === 'CB' && (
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
                                                            checked={option.checked}
                                                            checkedIcon={
                                                              <span
                                                                style={{
                                                                  color: 'rgba(76, 78, 100, 0.54)',
                                                                  fontSize: '24px'
                                                                }}
                                                              >
                                                                □
                                                              </span>
                                                            }
                                                            icon={
                                                              <span
                                                                style={{
                                                                  color: 'rgba(76, 78, 100, 0.54)',
                                                                  fontSize: '24px'
                                                                }}
                                                              >
                                                                □
                                                              </span>
                                                            }
                                                            disabled={
                                                              !ability?.can(
                                                                'MANAGE',
                                                                '/' + router.pathname.split('/')[1]
                                                              ) ||
                                                              surveyStatus === 'ACTIVE' ||
                                                              data?.total > 0
                                                            }
                                                            sx={disableField}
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
                                                                !ability?.can(
                                                                  'MANAGE',
                                                                  '/' + router.pathname.split('/')[1]
                                                                ) ||
                                                                surveyStatus === 'ACTIVE' ||
                                                                data?.total > 0
                                                              }
                                                              sx={disableField}
                                                              value={option.value}
                                                              size='small'
                                                              onChange={event =>
                                                                handleOptionChange(event, formQuestion?.id)
                                                              }
                                                              fullWidth
                                                            />
                                                          ) : (
                                                            option.value
                                                          )
                                                        }
                                                      />
                                                      {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) &&
                                                        surveyStatus !== 'ACTIVE' && (
                                                          <Close
                                                            onClick={() =>
                                                              handleRemoveOption(formQuestion?.id, option.id)
                                                            }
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
                                                  disabled={
                                                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                    surveyStatus === 'ACTIVE' ||
                                                    data?.total > 0
                                                  }
                                                  onClick={() => handleAddOption(formQuestion?.id)}
                                                >
                                                  Add Another Option
                                                </Button>
                                              </Grid>
                                            </>
                                          )}
                                          {formQuestion?.type === 'MA' && (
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
                                                          <Radio
                                                            checkedIcon={
                                                              <span
                                                                style={{
                                                                  color: 'rgba(76, 78, 100, 0.54)',
                                                                  fontSize: '24px'
                                                                }}
                                                              >
                                                                ○
                                                              </span>
                                                            }
                                                            icon={
                                                              <span
                                                                style={{
                                                                  color: 'rgba(76, 78, 100, 0.54)',
                                                                  fontSize: '24px'
                                                                }}
                                                              >
                                                                ○
                                                              </span>
                                                            }
                                                            checked={option.checked}
                                                            sx={disableField}
                                                            disabled={
                                                              !ability?.can(
                                                                'MANAGE',
                                                                '/' + router.pathname.split('/')[1]
                                                              ) ||
                                                              surveyStatus === 'ACTIVE' ||
                                                              data?.total > 0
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
                                                              sx={disableField}
                                                              disabled={
                                                                !ability?.can(
                                                                  'MANAGE',
                                                                  '/' + router.pathname.split('/')[1]
                                                                ) ||
                                                                surveyStatus === 'ACTIVE' ||
                                                                data?.total > 0
                                                              }
                                                              size='small'
                                                              onChange={event =>
                                                                handleOptionChange(event, formQuestion?.id)
                                                              }
                                                            />
                                                          ) : (
                                                            option.value
                                                          )
                                                        }
                                                      />
                                                      {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) &&
                                                        surveyStatus !== 'ACTIVE' && (
                                                          <Close
                                                            onClick={() =>
                                                              handleRemoveOption(formQuestion?.id, option.id)
                                                            }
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
                                                  disabled={
                                                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                    surveyStatus === 'ACTIVE' ||
                                                    data?.total > 0
                                                  }
                                                  onClick={() => handleAddOption(formQuestion?.id)}
                                                >
                                                  Add Another Option
                                                </Button>
                                              </Grid>
                                            </>
                                          )}
                                          {formQuestion?.type === 'LS' && (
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
                                                    disabled={
                                                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                      surveyStatus === 'ACTIVE' ||
                                                      data?.total > 0
                                                    }
                                                    onChange={e =>
                                                      handleChangeLikertMin(formQuestion?.id, e.target.value)
                                                    }
                                                    size='small'
                                                    required={formQuestion?.type === 'LS'}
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
                                                    disabled={
                                                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                      surveyStatus === 'ACTIVE' ||
                                                      data?.total > 0
                                                    }
                                                    onChange={e =>
                                                      handleChangeLikertMax(formQuestion?.id, e.target.value)
                                                    }
                                                    required={formQuestion?.type === 'LS'}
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
                                                  onChange={(_, val) => {
                                                    handleRequiredChange(val, formQuestion?.id)
                                                  }}
                                                  sx={disableField}
                                                  disabled={
                                                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                                    surveyStatus === 'ACTIVE' ||
                                                    data?.total > 0
                                                  }
                                                  checked={formQuestion?.isRequired}
                                                />
                                              }
                                              label={'Required'}
                                            />
                                          </Grid>
                                          {!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                          surveyStatus === 'ACTIVE' ||
                                          data?.total > 0 ? null : (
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
                      disabled={
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                        surveyStatus === 'ACTIVE' ||
                        data?.total > 0
                      }
                      onClick={handleAddField}
                    >
                      Add Question
                    </Button>
                  </CardContent>
                </Card>
              </>
            </Typography>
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
                    router.push(`/nps?value=2`)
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
    dataDropdownContentNotification?.data,
    listTier?.data,
    dataDetailSurvey?.data,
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
    triggers,
    watchState.triggerValue,
    watchState.rewardValue,
    watchState.trigger,
    rewards,
    listVoucher?.data,
    listCoins,
    isPushNotification,
    statusSurvey,
    surveyStatus,
    value,
    onDragEnd,
    data?.total,
    handleAddField,
    RenderHistory,
    isLoading,
    onChangeBrands,
    filter,
    onChangeOutlets,
    onChangeTier,
    onChangeCustomerGroup,
    onChangeExcludeCustomerGroup,
    setValue,
    onChangeVoucher,
    handleChangeContentNotification,
    formQuestions,
    handleQuestionChange,
    handleTypeChange,
    handleCheckedButtonChange,
    handleOptionChange,
    handleRemoveOption,
    handleAddOption,
    handleChangeLikertMin,
    handleChangeLikertMax,
    handleRequiredChange,
    handleRemoveField,
    handleDuplicateField
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default DetailNPS
