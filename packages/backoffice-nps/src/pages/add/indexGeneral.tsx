import React, { useCallback, useMemo, useState } from 'react'
import { Autocomplete, FormHelperText, Switch, Typography } from '@mui/material'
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
  useAddGeneral,
  useGetDropdownContentNotification,
  useGetListVoucher,
  useGetListCoins
} from 'src/hook'
import { IPropsGeneral } from 'src/types'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { NumericFormat } from 'react-number-format'
import useGetDropdownPopUp from 'src/hook/useGetDropdownPopUp'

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

const toSnakeCase = (str: any) => {
  return str.toUpperCase().replace(/\s+/g, '_')
}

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

export function AddGeneralSurvey() {
  const router = useRouter()
  const [formQuestions, setFormQuestions] = useState<FormQuestion[]>(initialFormQuestions)
  const { data: listTier } = useGetListTier()
  const { data: dataDropdownContentNotification } = useGetDropdownContentNotification()
  const { data: dataDropdownPopUp } = useGetDropdownPopUp()
  const { data: listVoucher } = useGetListVoucher()
  const { data: listCoins } = useGetListCoins()
  const filter = createFilterOptions()
  const [statusSurvey, setStatusSurvey] = useState<string>('')
  const [rewards, setRewards] = useState<string>()
  const [triggers, setTriggers] = useState<string>('')
  const { mutate, isLoading } = useAddGeneral()
  const dispatch = useAppDispatch()
  const [tierValue, setTierValue] = useState<any>([])
  const { data: listBrand } = useGetListBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const [groupValue, setGroupValue] = useState<any>([])
  const [excludeGroupValue, setExcludeGroupValue] = useState<any>([])
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const toNPSPage = () => router.push(`/nps`)
  const [isPushNotification, setIsPushNotification] = useState<boolean>(true)
  const [isPopUpBanner, setIsPopUpBanner] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsGeneral>()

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
        status: statusSurvey,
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
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Add New General Survey'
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
                  {...register('name', {
                    required: 'This is required'
                  })}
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
                  multiple
                  options={listBrand?.data || []}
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
                  multiple
                  id='combo-box-demo'
                  options={listOutlets?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listOutlets?.data?.length ? [{ outletName: 'Select All' }, ...filtered] : [...filtered]
                  }}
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
                  getOptionLabel={option => option?.label}
                  onChange={(_, e) => {
                    setTriggers(e?.value ?? '')
                  }}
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
              {triggers === 'TRANSACTION' || triggers === '' ? (
                <Grid item xs={12} sm={6}>
                  <NumericFormat
                    size='small'
                    label={`Minimum Transaction Amount`}
                    placeholder={`Enter Minimum Transaction Amount`}
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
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
                    {...register('rewardName', { required: rewards === 'VOUCHER' && 'This is required.' })}
                    onChange={(e, values) => {
                      onChangeVoucher(values)
                    }}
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
                      color='error'
                      {...register('rewardValue', {
                        required: rewards === 'COINS' && 'This is required.'
                      })}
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
                    <Switch checked={isPushNotification} onChange={() => setIsPushNotification(!isPushNotification)} />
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
                    fullWidth
                    getOptionLabel={(options: any) => options.contentName}
                    renderInput={(params: any) => (
                      <TextField
                        {...params}
                        required={isPushNotification}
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
                    fullWidth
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
                                      options={typeQuestionOptions || []}
                                      onChange={(_e, value) => handleTypeChange(value, formQuestion.id)}
                                      fullWidth
                                      getOptionLabel={(options: any) => options.label || options}
                                      value={
                                        formQuestion?.type
                                          ? typeQuestionOptions?.find((_f: any) => _f?.value === formQuestion?.type)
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
                                  {formQuestion?.type === 'CB' && (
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
                                                    checked={option.checked}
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
                                  {formQuestion?.type === 'MA' && (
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
                                            sx={{ width: 45 }}
                                            value={formQuestion.likertMin}
                                            onChange={e => handleChangeLikertMin(formQuestion?.id, e.target.value)}
                                            required={formQuestion?.type === 'LS'}
                                            inputProps={{ min: 0, max: 10 }}
                                            size='small'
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
                                            onChange={e => handleChangeLikertMax(formQuestion?.id, e.target.value)}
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
                                            handleRequiredChange(val, formQuestion.id)
                                          }}
                                          checked={formQuestion.isRequired}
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
    dataDropdownContentNotification?.data,
    errors,
    excludeGroupValue,
    filter,
    formQuestions,
    groupValue,
    handleAddField,
    handleAddOption,
    handleChangeContentNotification,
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
    isPushNotification,
    listBrand?.data,
    listCoins,
    listCustomerGroup?.data,
    listOutlets?.data,
    listTier?.data,
    listVoucher?.data,
    onChangeBrands,
    onChangeCustomerGroup,
    onChangeExcludeCustomerGroup,
    onChangeOutlets,
    onChangeTier,
    onChangeVoucher,
    onDragEnd,
    outletValue,
    register,
    rewards,
    router,
    setValue,
    tierValue,
    triggers
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddGeneralSurvey
