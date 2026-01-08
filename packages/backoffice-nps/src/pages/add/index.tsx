import React, { useCallback, useMemo, useState } from 'react'
import { Autocomplete, FormHelperText, Switch } from '@mui/material'
import {
  Card,
  CardHeader,
  CardContent,
  Box,
  TextField,
  Button,
  FormControlLabel,
  Radio,
  Grid,
  InputLabel,
  createFilterOptions
} from '@mui/material'
import { DragDropContext, Draggable, DraggingStyle, Droppable, DropResult, NotDraggingStyle } from 'react-beautiful-dnd'
import { useRouter } from 'next/router'
import { Add, Close, ContentCopy, DeleteOutline, DragIndicator } from '@mui/icons-material'
import {
  useGetListBrand,
  useGetListOutlet,
  useGetListCustomerGroup,
  useGetListTier,
  useAddNPSV2,
  useGetListQuestionType
} from 'src/hook'
import { IPropsNPS } from 'src/types'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import moment from 'moment'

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

const generateUniqueId = () => {
  return Math.random().toString(36).substring(2, 9)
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

export function AddNPS() {
  const router = useRouter()
  const [formQuestions, setFormQuestions] = useState<FormQuestion[]>(initialFormQuestions)
  const { data: listTier } = useGetListTier()
  const { data: listDropdownTypeData } = useGetListQuestionType()
  const filter = createFilterOptions()
  const [statusSurvey, setStatusSurvey] = useState<string>('')
  const { mutate, isLoading } = useAddNPSV2()
  const dispatch = useAppDispatch()
  const [tierValue, setTierValue] = useState<any>([])
  const { data: listBrand } = useGetListBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const [groupValue, setGroupValue] = useState<any>([])
  const [excludeGroupValue, setExcludeGroupValue] = useState<any>([])
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [brandValue, setBrandValue] = useState<any>([])
  const [isNPSQSelected, setIsNPSQSelected] = useState<Boolean>(false)
  const [outletValue, setOutletValue] = useState<any>([])
  const toNPSPage = () => router.push(`/nps`)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsNPS>()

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
          id: `question${generateUniqueId()}`,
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
  const handleQuestionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const questionId = event.target.name
    const updatedFormQuestions = formQuestions?.map(formQuestion => {
      if (formQuestion.id === questionId) {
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
      formQuestion => formQuestion.type && formQuestion.type.questionTypeCode === 'NPSQ'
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
      if (formQuestion.id === questionId) {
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
      if (formQuestion.id === questionId) {
        const updatedOptions = formQuestion.options.map(option => {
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
      if (formQuestion.id === questionId) {
        const updatedOptions = formQuestion.options.map(option => {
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
      if (formQuestion.id === questionId) {
        const newOptionId = generateUniqueId()
        const newOption: Option = {
          id: newOptionId,
          value: `Option ${formQuestion?.options?.length + 1}`
        }
        const updatedOptions = [...formQuestion.options, newOption]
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
    const updatedFormQuestions = formQuestions.map(formQuestion => {
      if (formQuestion.id === questionId) {
        const updatedOptions = formQuestion.options.filter(option => option.id !== optionId)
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
  const handleFormSubmit = (val: IPropsNPS) => {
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
    const hasNPSQQuestion = formQuestions.some(
      formQuestion => formQuestion.type && formQuestion.type.questionTypeCode === 'NPSQ'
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
      questionSeq: index + 1,
      questionText: formQuestion.question,
      questionTypeCode: formQuestion?.type?.questionTypeCode,
      questionTypeName: formQuestion?.type?.questionTypeName,
      isRequired: formQuestion.isRequired,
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
      questionAnswerData: formQuestion.options
        ? formQuestion.options.map((option, indexing) => ({
            answerSeq: indexing + 1,
            answerValue: option.value,
            answerType: formQuestion?.type?.questionTypeCode
          }))
        : []
    }))
    mutate(
      {
        surveyName: val?.surveyName,
        startPeriod: val?.startPeriod ? moment(val?.startPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        endPeriod: val?.endPeriod ? moment(val?.endPeriod).format('YYYY-MM-DD HH:mm:ss') : null,
        surveyBrandData: val?.surveyBrandData,
        surveyOutletData: val?.surveyOutletData,
        memberTier: val?.memberTier,
        customerGroupData: val?.customerGroupData,
        status: statusSurvey,
        excludeCustomerGroupData: val?.excludeCustomerGroupData ? val?.excludeCustomerGroupData : [],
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
                msg: 'Success Add New Survey'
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
        setParamsBrand([values?.brandId])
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

  const RenderForm = useMemo(() => {
    return (
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <Card>
          <CardHeader title='Add New Survey' />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Survey Name'
                  fullWidth
                  placeholder='Enter Survey Name'
                  {...register('surveyName', {
                    required: 'This is required'
                  })}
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
                  id='date'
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
                  id='date'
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
                      {...register('memberTiers', {
                        required: tierValue?.length === 0 && 'This is required'
                      })}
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
                      {...register('customerGroupDatas', {
                        required: groupValue?.length === 0 && 'This is required'
                      })}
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
                      error={get(errors, 'excludeCustomerGroupData.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              {/* <Grid item xs={12}>
                <Typography variant='body2'>Status</Typography>
                <FormControl fullWidth required>
                  <RadioGroup
                    sx={{ paddingLeft: 3 }}
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                    onChange={(e: any) => {
                      e.target.value === 'active' ? setStatusSurvey('ACTIVE') : setStatusSurvey('INACTIVE')
                    }}
                  >
                    <FormControlLabel value='active' control={<Radio size='small' />} label='Active' />
                    <FormControlLabel value='inactive' control={<Radio size='small' />} label='Inactive' />
                  </RadioGroup>
                </FormControl>
              </Grid> */}
            </Grid>
          </CardContent>
          <CardHeader title='Question List' />
          <CardContent>
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId='droppable'>
                {(provided, snapshot): JSX.Element => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={getListStyle(snapshot.isDraggingOver)}
                  >
                    {formQuestions?.map((formQuestion, index) => (
                      <Draggable key={formQuestion.id} draggableId={formQuestion.id} index={index}>
                        {(provided, snapshot): JSX.Element => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
                          >
                            <div key={formQuestion.id}>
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
                                      name={formQuestion.id}
                                      label='Question Title'
                                      required={formQuestion?.id !== ''}
                                      size='small'
                                      className='form-control'
                                      value={formQuestion.question}
                                      onChange={handleQuestionChange}
                                      fullWidth
                                      color='error'
                                    />
                                  </Grid>
                                  <Grid item xs={12} sm={3.5}>
                                    <Autocomplete
                                      disablePortal
                                      id='combo-box-demo'
                                      options={
                                        typeQuestionOptions?.filter(
                                          (option: any) => !isNPSQSelected || option?.questionTypeCode !== 'NPSQ'
                                        ) || []
                                      }
                                      onChange={(_e, value) => handleTypeChange(value, formQuestion.id)}
                                      fullWidth
                                      getOptionLabel={(options: any) => options?.label || options}
                                      value={
                                        formQuestion?.type?.questionTypeCode
                                          ? typeQuestionOptions?.find(
                                              (_f: any) => _f?.questionTypeCode === formQuestion?.type?.questionTypeCode
                                            )
                                          : []
                                      }
                                      renderInput={(params: any) => (
                                        <TextField
                                          {...params}
                                          required={formQuestion?.question !== ''}
                                          size='small'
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
                                        {formQuestion.options.map(option => (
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
                                                    checked={option.checked}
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
                                                    onChange={() =>
                                                      handleCheckedButtonChange(
                                                        formQuestion.id,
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
                                                      size='small'
                                                      onChange={event => handleOptionChange(event, formQuestion.id)}
                                                      fullWidth
                                                    />
                                                  ) : (
                                                    option.value
                                                  )
                                                }
                                              />
                                              <Close
                                                onClick={() => handleRemoveOption(formQuestion.id, option.id)}
                                                sx={{ color: 'rgba(76, 78, 100, 0.54)', mt: 3 }}
                                              />
                                            </Box>
                                          </div>
                                        ))}
                                        <Button
                                          type='button'
                                          variant='outlined'
                                          onClick={() => handleAddOption(formQuestion.id)}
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
                                        {formQuestion.options.map(option => (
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
                                                    onChange={() =>
                                                      handleCheckedButtonChange(
                                                        formQuestion.id,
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
                                                      size='small'
                                                      value={option.value}
                                                      onChange={event => handleOptionChange(event, formQuestion.id)}
                                                    />
                                                  ) : (
                                                    option.value
                                                  )
                                                }
                                              />
                                              <Close
                                                onClick={() => handleRemoveOption(formQuestion.id, option.id)}
                                                sx={{ color: 'rgba(76, 78, 100, 0.54)', mt: 3 }}
                                              />
                                            </Box>
                                          </div>
                                        ))}
                                        <Button
                                          type='button'
                                          variant='outlined'
                                          onClick={() => handleAddOption(formQuestion.id)}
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
                                            sx={{ width: 45 }}
                                            value={formQuestion.likertMin}
                                            onChange={e => handleChangeLikertMin(formQuestion.id, e.target.value)}
                                            inputProps={{ min: 0, max: 10 }}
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
                                            sx={{ width: 45 }}
                                            value={formQuestion.likertMax}
                                            size='small'
                                            inputProps={{ min: formQuestion.likertMin, max: 10 }}
                                            onChange={e => handleChangeLikertMax(formQuestion.id, e.target.value)}
                                            required={formQuestion?.type?.questionTypeCode === 'LSQ'}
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
                                          onChange={(_, val) => {
                                            handleRequiredChange(val, formQuestion?.id)
                                          }}
                                          disabled={formQuestion?.type?.questionTypeCode === 'NPSQ'}
                                          checked={formQuestion?.isRequired}
                                        />
                                      }
                                      label={'Required'}
                                    />
                                  </Grid>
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
              sx={{ mt: 5 }}
              startIcon={<Add />}
              size='medium'
              variant='outlined'
              color='secondary'
              onClick={handleAddField}
            >
              Add Question
            </Button>
          </CardContent>
        </Card>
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
                onClick={() => setStatusSurvey('ACTIVE')}
                disabled={isLoading}
                type='submit'
                variant='contained'
                color='primary'
              >
                Submit
              </Button>
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={isLoading}
                onClick={() => {
                  router.push(`/nps`)
                }}
              >
                Cancel
              </Button>
            </Box>
            <Button
              onClick={() => setStatusSurvey('DRAFT')}
              size='medium'
              type='submit'
              color='secondary'
              variant='outlined'
            >
              Save As Draft
            </Button>
          </CardContent>
        </Card>
      </form>
    )
  }, [
    brandValue,
    errors,
    excludeGroupValue,
    filter,
    formQuestions,
    groupValue,
    handleAddField,
    handleAddOption,
    handleChangeLikertMax,
    handleChangeLikertMin,
    handleCheckedButtonChange,
    handleDuplicateField,
    handleFormSubmit,
    handleOptionChange,
    handleQuestionChange,
    handleRemoveField,
    handleRemoveOption,
    handleRequiredChange,
    handleSubmit,
    handleTypeChange,
    isLoading,
    isNPSQSelected,
    listBrand?.data,
    listCustomerGroup?.data,
    listOutlets?.data,
    listTier?.data,
    onChangeBrands,
    onChangeCustomerGroup,
    onChangeExcludeCustomerGroup,
    onChangeOutlets,
    onChangeTier,
    onDragEnd,
    outletValue,
    register,
    router,
    tierValue
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddNPS
