import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { get, isEmpty } from 'lodash'
import { IDataDetailPreferences } from 'src/types'

interface IFormInput {
  widgetId: number | null
  preferenceItems: any | null
  categoryGenerals: any | null
  categoryGroups: any | null
  categoryOutlets: any | null
  maximalItem: any | null
  widgetPreferenceId: any | null
}

interface optionTypePreferences {
  preferenceId: number
  category: string
  preferenceItem: string
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  deletedAt: any
}

interface optionTypeMenuCategory {
  id: any
  name: any
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: optionTypePreferences[]
  data?: IDataDetailPreferences
  setFormData: (_val: IFormInput) => void
  optionsCategoryGroup: [key: string] | any
  optionsMenuCategory: optionTypeMenuCategory[]
  optionsHierarkyCategoryGeneral: [key: string] | any
  widgetCategory: string
  setCategoryGroupsList: any
  categoryGroupsList: any
  fetchingSubmitDataUpdate: any
}

export function ModalEditPreferences(props: IProps) {
  const filter = createFilterOptions()
  const [dataOptions] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [dataOptionsPreferences] = useState<any>([])
  const {
    openModal,
    toggle,
    fetchingSubmitDataUpdate,
    options,
    setFormData,
    data,
    widgetCategory,
    optionsCategoryGroup,
    optionsMenuCategory,
    optionsHierarkyCategoryGeneral,
    categoryGroupsList,
    setCategoryGroupsList
  } = props

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      widgetId: null,
      preferenceItems: [],
      categoryGenerals: [],
      maximalItem: null
    }
  })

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

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('preferenceItems', data?.preferenceItems)
      setValue('categoryGenerals', data?.categoryGenerals)
      setValue('categoryGroups', data?.categoryGroups)
      setValue('categoryOutlets', data?.categoryOutlets)
      setValue('maximalItem', data?.maximalItem)
      setValue('widgetPreferenceId', data?.widgetPreferenceId)
      setCategoryGeneralValue(data?.categoryGenerals)
      return
    }
  }, [data, openModal, reset, setValue])

  useEffect(() => {
    if (!isEmpty(optionsMenuCategory)) {
      dataOptions.push({ name: 'Select All', id: 0 })
      for (let key in optionsMenuCategory) {
        dataOptions.push({
          no: key,
          name: optionsMenuCategory[key]?.name,
          id: optionsMenuCategory[key]?.id
        })
      }
    }
  }, [optionsMenuCategory, dataOptions])

  useEffect(() => {
    if (!isEmpty(options)) {
      dataOptionsPreferences.push({ preferenceItem: 'Select All', preferenceId: 0 })
      for (let key in options) {
        dataOptionsPreferences.push({
          no: key,
          preferenceItem: options[key]?.preferenceItem,
          preferenceId: options[key]?.preferenceId
        })
      }
    }
  }, [options, dataOptionsPreferences])

  const onChangePreferences = useCallback(
    (values: any) => {
      let dataPreference = []
      for (let key in values) {
        if (values[key].preferenceItem === 'Select All') {
          dataPreference = []
          for (let key in options) {
            dataPreference.push(options[key].preferenceItem)
          }
          break
        } else {
          dataPreference.push(values[key].preferenceItem)
        }
      }
      setValue('preferenceItems', dataPreference)
    },
    [setValue, options]
  )

  const onChangeGroupCategory = useCallback(
    (values: any) => {
      let dataGroupCategory = []
      for (let key in values) {
        if (values[key] === 'Select All') {
          dataGroupCategory = []
          for (let key in optionsCategoryGroup) {
            dataGroupCategory.push(optionsCategoryGroup[key])
          }
          break
        } else {
          dataGroupCategory.push(values[key])
        }
      }
      setValue('categoryGroups', dataGroupCategory)
      setCategoryGroupsList(dataGroupCategory)
      setValue('categoryGenerals', [])
      setCategoryGeneralValue([])
    },
    [setValue, optionsCategoryGroup, setCategoryGroupsList]
  )

  const onChangeMenuCategory = useCallback(
    (values: any) => {
      let dataCategory = []
      for (let key in values) {
        if (values[key]?.name === 'Select All') {
          dataCategory = []
          for (let key in optionsMenuCategory) {
            dataCategory.push(optionsMenuCategory[key].name)
          }
          break
        } else {
          dataCategory.push(values[key].name)
        }
      }
      setValue('categoryOutlets', dataCategory)
    },
    [setValue, optionsMenuCategory]
  )

  const onChangeCategoryGeneral = useCallback(
    (values: any) => {
      let dataCategory = []
      for (let key in values) {
        if (values[key] === 'Select All') {
          dataCategory = []
          for (let key in optionsHierarkyCategoryGeneral) {
            dataCategory.push(optionsHierarkyCategoryGeneral[key])
          }
          break
        } else {
          dataCategory.push(values[key])
        }
      }
      setValue('categoryGenerals', dataCategory)
      setCategoryGeneralValue(
        dataCategory?.length === optionsHierarkyCategoryGeneral?.length
          ? [{ categoryGeneral: 'Select All', categoryId: 0 }]
          : dataCategory
      )
    },
    [setValue, optionsHierarkyCategoryGeneral]
  )

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.no}>
        {option.name}
      </li>
    )
  }

  const renderOptionsPreference = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.no}>
        {option.preferenceItem}
      </li>
    )
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Preferences
            </Typography>
            <Typography variant='body2'>Edit preferences widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={optionsCategoryGroup || []}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      getOptionLabel={(options: any) => options.preferenceItem || options}
                      sx={{ width: '100%' }}
                      multiple
                      defaultValue={data?.categoryGroups}
                      onChange={(e, values) => onChangeGroupCategory(values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          placeholder='Choose Group Category'
                          size='small'
                          color='error'
                          label='Group Category'
                          error={get(errors, 'categoryGroups.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      multiple
                      fullWidth
                      disabled={data?.categoryGroups?.length === 0 || categoryGroupsList?.length === 0 ? true : false}
                      options={optionsHierarkyCategoryGeneral || []}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      value={categoryGeneralValue}
                      getOptionLabel={(options: any) => options.categoryGeneral || options}
                      onChange={(e, values) => {
                        onChangeCategoryGeneral(values)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          InputLabelProps={{ shrink: true }}
                          className='form-control'
                          sx={style}
                          placeholder='Choose Category General'
                          size='small'
                          color='error'
                          label='Menu Category (General)'
                          error={get(errors, 'categoryGenerals.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      multiple
                      options={dataOptions || []}
                      // filterOptions={(options: any, params: any) => {
                      //   const filtered = filter(options, params)
                      //   return ['Select All', ...filtered]
                      // }}
                      getOptionLabel={(options: any) => options.name || options}
                      sx={{ width: '100%' }}
                      renderOption={renderOptions}
                      defaultValue={data?.categoryOutlets}
                      onChange={(e, values) => onChangeMenuCategory(values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Menu Category (Outlet)'
                          size='small'
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          label='Menu Category (Outlet)'
                          error={get(errors, 'categoryOutlets.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      multiple
                      options={dataOptionsPreferences || []}
                      // filterOptions={(options: any, params: any) => {
                      //   const filtered = filter(options, params)
                      //   return ['Select All', ...filtered]
                      // }}
                      renderOption={renderOptionsPreference}
                      getOptionLabel={(options: any) => options.preferenceItem || options}
                      sx={{ width: '100%' }}
                      defaultValue={data?.preferenceItems}
                      onChange={(e, values) => onChangePreferences(values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Preferences Item'
                          size='small'
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          label='Preferences Item'
                          error={get(errors, 'preferenceItems.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  {widgetCategory !== 'MAIN BANNER' && (
                    <FormControl fullWidth sx={{ mb: 5 }}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Variant Brand Name'
                        {...register('maximalItem', {
                          required: widgetCategory !== 'MAIN BANNER'
                        })}
                        color='error'
                        InputLabelProps={{ shrink: true }}
                        defaultValue={data?.maximalItem}
                        label='Maximal Item'
                        onKeyPress={event => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        error={get(errors, 'maximalItem.message', '') === '' ? false : true}
                      />
                    </FormControl>
                  )}
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button color='primary' disabled={fetchingSubmitDataUpdate} type='submit' variant='contained'>
                  Submit
                </Button>
                <Button onClick={toggle} disabled={fetchingSubmitDataUpdate}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    errors,
    handleSubmit,
    style,
    fetchingSubmitDataUpdate,
    onSubmit,
    openModal,
    dataOptionsPreferences,
    toggle,
    data,
    categoryGroupsList,
    widgetCategory,
    register,
    dataOptions,
    filter,
    onChangePreferences,
    onChangeGroupCategory,
    onChangeCategoryGeneral,
    categoryGeneralValue,
    onChangeMenuCategory,
    optionsCategoryGroup,
    optionsHierarkyCategoryGeneral
  ])

  return renderMain
}

export default ModalEditPreferences
