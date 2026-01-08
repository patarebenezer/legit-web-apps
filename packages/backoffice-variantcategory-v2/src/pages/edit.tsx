import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  Breadcrumbs
} from '@mui/material'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { useFieldArray, useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { columnVariantEdit } from './column'
import { IFormVariantCategoryEdit, IListVariantsEdit } from 'src/types'
import { useDetailVariantCategory, useGetListVariant, useUpdateVariantCategory } from 'src/hooks'
import ModalInformation from 'src/components/ModalInformation'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import { NumericFormat } from 'react-number-format'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

type IProps = {
  variantCategoryId: number
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/variant-category-v2' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Variant Category
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    View Variant Category
  </Typography>
]

export function AddVariantCategory(props: IProps) {
  const { variantCategoryId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataListVariant = useGetListVariant()
  const mutationDetailVarianCategory = useDetailVariantCategory({ variantCategoryId })
  const { data } = mutationDetailVarianCategory
  const mutationUpdateVarianCategory = useUpdateVariantCategory()
  const [listVariant, setListVariant] = useState<IListVariantsEdit[]>([
    {
      vcvId: '',
      variantId: 0,
      variantName: '',
      variantCode: '',
      price: 0,
      isDefault: false
    }
  ])
  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])
  const [stateSaveBtn, setStateSaveBtn] = useState(true)
  const [isActive, setisActive] = useState<boolean>(false)
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const methods = useForm<IFormVariantCategoryEdit>({
    defaultValues: {
      variantNameCat: '',
      variantCodeCat: '',
      minimalQTY: 0,
      maximalQTY: 0,
      notes: '',
      listVariant: []
    }
  })

  const {
    register,
    unregister,
    handleSubmit,
    reset,
    setValue,
    control,
    getValues,
    watch,
    formState: { errors }
  } = methods

  const {} = useFieldArray({
    name: 'listVariant',
    control,
    rules: {
      required: 'This is required'
    }
  })

  const watchState = watch()

  useEffect(() => {
    if (data) {
      setValue('variantNameCat', data.variantCategory.variantCategoryName)
      setValue('variantCodeCat', data.variantCategory.variantCategoryCode)
      setValue('minimalQTY', data.variantCategory.minQty)
      setValue('maximalQTY', data.variantCategory.maxQty)
      setValue('notes', data.variantCategory.notes)
      if (data.variantCategory.listVariant.length > 0) {
        setValue('listVariant', data.variantCategory.listVariant)
        setListVariant(data.variantCategory.listVariant)
      }
      setisActive(data.variantCategory.isActive)
    }
  }, [data, setValue])

  useEffect(() => {
    listVariant.forEach((item: IListVariantsEdit) => {
      if (item.variantName !== '' && !isEmpty(item.variantCode)) {
        setStateSaveBtn(false)
      } else if (item.variantName !== '' || isEmpty(item.variantCode)) {
        setStateSaveBtn(true)
      }
    })
  }, [listVariant])

  useEffect(() => {
    setValue('listVariant', listVariant)
  }, [listVariant, setValue])

  const onDeleteRowVariant = useCallback(
    (data: any, index: number) => {
      const updatedItems = listVariant.filter((item, i) => i !== index)
      if (updatedItems.length > 0) {
        unregister(`listVariant.${index}.price`)
        setListVariant(updatedItems)
        setValue('listVariant', updatedItems)
        getValues()
      }
    },
    [listVariant, setValue, getValues, unregister]
  )

  const filterListVariant = useCallback(() => {
    return dataListVariant?.data?.data.filter(
      (val: { variantId: number }) => !listVariant.some(item => item?.variantId === val?.variantId)
    )
  }, [dataListVariant?.data?.data, listVariant])

  const inputVariantName = useCallback(
    (_idx: number) => {
      return (
        <>
          <Autocomplete
            id='combo-box-demo'
            options={filterListVariant() || []}
            getOptionLabel={(options: any) => options.variantName}
            isOptionEqualToValue={(option, value) => option.variantId === value.variantId}
            value={listVariant[_idx] || null}
            sx={{ width: '100%' }}
            onChange={(_, values) => {
              const temp = listVariant.map(item => item)
              values &&
                (temp[_idx] = {
                  ...temp[_idx],
                  variantId: values?.variantId,
                  variantName: values?.variantName,
                  variantExternalId: values?.variantExternalId,
                  variantCode: values?.variantExternalId ?? ''
                })
              setListVariant(temp)
            }}
            renderInput={params => (
              <TextField
                {...params}
                required
                className='form-control'
                placeholder='Choose Variant Name'
                size='small'
                label='Variant Name'
                color='error'
                {...register(`listVariant.${_idx}.variantName`, {
                  required: 'This is required'
                })}
                error={get(errors, `listVariant.${_idx}.variantName`, '') === '' ? false : true}
              />
            )}
          />
          {errors?.listVariant && errors?.listVariant[_idx]?.variantName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listVariant && errors?.listVariant[_idx]?.variantName?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, filterListVariant, listVariant, register]
  )

  const inputVariantCode = useCallback(
    (_idx: number) => {
      return (
        <>
          <TextField
            disabled
            size='small'
            label='Variant Code'
            className='form-control'
            placeholder='Enter Variant Code'
            fullWidth
            color='error'
            {...register(`listVariant.${_idx}.variantCode`, {})}
            error={get(errors, `listVariant.${_idx}.variantCode`, '') === '' ? false : true}
            value={listVariant[_idx].variantCode ?? ''}
            onChange={(val: any) => {
              const temp = listVariant.map(item => item)
              temp[_idx].variantCode = val.target.value
              setListVariant(temp)
            }}
          />
          {errors?.listVariant && errors?.listVariant[_idx]?.variantCode && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listVariant && errors?.listVariant[_idx]?.variantCode?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listVariant, register]
  )

  const inputVariantPrice = useCallback(
    (_idx: number) => {
      return (
        <>
          <NumericFormat
            required
            className='form-control'
            placeholder='Enter Variant Price'
            color='primary'
            size='small'
            fullWidth
            allowNegative={false}
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            InputProps={{
              startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
            }}
            {...register(`listVariant.${_idx}.price`, { min: 0 })}
            error={get(errors, `listVariant.${_idx}.v`, '') === '' ? false : true}
            value={listVariant[_idx].price ?? ''}
            onValueChange={(val: any) => {
              const temp = listVariant.map(item => item)
              temp[_idx].price = val.floatValue
              setValue(`listVariant.${_idx}.price`, val.floatValue)
              setListVariant(temp)
            }}
          />
          {(listVariant[_idx]?.price < 0 || listVariant[_idx]?.price == undefined) && (
            <FormHelperText sx={{ color: 'error.main' }}>This is required</FormHelperText>
          )}
        </>
      )
    },
    [errors, listVariant, register, setValue]
  )

  const checkboxDefaultItem = useCallback(
    (_idx: number) => {
      return (
        <>
          <Checkbox
            className='form-control'
            disabled={
              watchState.minimalQTY == 0 || listVariant.some((item, idx) => item.isDefault == true && idx !== _idx)
            }
            checked={listVariant[_idx].isDefault ?? false}
            defaultChecked={listVariant[_idx].isDefault ?? false}
            value={watchState.minimalQTY == 0 ? false : listVariant[_idx].isDefault ?? false}
            {...register(`listVariant.${_idx}.isDefault`, {
              validate: {
                minimalQTY: value =>
                  value == true && watchState.minimalQTY == 0
                    ? 'The default item cannot be selected if the minimum Qty is equal to 0'
                    : true
              }
            })}
            onChange={(val: any) => {
              const temp = listVariant.map(item => item)
              temp[_idx].isDefault = val.target.checked
              setListVariant(temp)
            }}
          />
          {errors?.listVariant && errors?.listVariant[_idx]?.isDefault && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listVariant && errors?.listVariant[_idx]?.isDefault?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors?.listVariant, listVariant, register, watchState.minimalQTY]
  )

  const renderDetailVariant = useMemo(() => {
    return (
      <Card sx={{ marginTop: '2rem' }}>
        <CardHeader
          title='Variant'
          action={
            <Button
              variant='contained'
              onClick={() => {
                setListVariant(prev => [
                  ...prev,
                  {
                    vcvId: '',
                    variantName: '',
                    variantCode: '',
                    isDefault: false,
                    price: 0
                  }
                ])
              }}
            >
              ADD VARIANT
            </Button>
          }
        />
        <Grid container spacing={5}>
          <Grid item xs={12}>
            <MaterialReactTable
              columns={
                columnVariantEdit(
                  onDeleteRowVariant,
                  inputVariantPrice,
                  inputVariantCode,
                  inputVariantName,
                  checkboxDefaultItem
                ) ?? []
              }
              data={listVariant ?? []}
              autoResetPageIndex={false}
              enableRowOrdering
              editingMode='row'
              enableSorting={false}
              enableTopToolbar={false}
              enablePagination={false}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    listVariant.splice(
                      (hoveredRow as MRT_Row<any>).index,
                      0,
                      listVariant.splice(draggingRow.index, 1)[0]
                    )
                    setListVariant([...listVariant])
                  }
                }
              })}
            />
          </Grid>
        </Grid>
      </Card>
    )
  }, [checkboxDefaultItem, inputVariantCode, inputVariantName, inputVariantPrice, listVariant, onDeleteRowVariant])

  const onSubmit = useCallback(
    (val: any) => {
      let tempListVariant: { variantId: number; price: number; isDefault: boolean; vcvId?: string; seqNo: number }[] =
        []

      let validatePrice = false

      validatePrice = listVariant.some(variant => {
        return variant.price < 0 || variant.price == undefined
      })

      if (stateSaveBtn) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Please fill variant row'
          })
        )
      } else if (!stateSaveBtn && !validatePrice) {
        let validateMinQty = false

        listVariant.map((item, index) => {
          if (Boolean(item.isDefault) === true && getValues().minimalQTY == 0) {
            validateMinQty = true
          }
          if (item.vcvId !== '') {
            tempListVariant.push({
              variantId: item.variantId ?? -99,
              price: Number(item.price),
              isDefault: Boolean(item.isDefault),
              vcvId: item.vcvId,
              seqNo: index + 1
            })
          } else {
            tempListVariant.push({
              variantId: item.variantId ?? -99,
              price: Number(item.price),
              isDefault: Boolean(item.isDefault),
              seqNo: index + 1
            })
          }
        })

        if (validateMinQty) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'The default item cannot be selected if the minimum Qty is equal to 0'
            })
          )
        } else if (!validateMinQty) {
          try {
            mutationUpdateVarianCategory.mutate(
              {
                variantCategoryId: Number(variantCategoryId),
                variantCategoryName: val.variantNameCat,
                variantCategoryCode: val.variantCodeCat,
                notes: val.notes,
                minQty: Number(val.minimalQTY),
                maxQty: Number(val.maximalQTY),
                isActive: isActive,
                listVariant: tempListVariant
              },
              {
                onSuccess(data: any) {
                  if (data) {
                    //set notif success and middleware listen this event
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Update Variant Category'
                      })
                    )
                    router.push(`/variant-category-v2`)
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
        }
      }
    },
    [dispatch, getValues, isActive, listVariant, mutationUpdateVarianCategory, router, stateSaveBtn, variantCategoryId]
  )

  const leavePage = useCallback(() => {
    reset({
      variantNameCat: '',
      minimalQTY: 0,
      maximalQTY: 0,
      notes: '',
      listVariant: [
        {
          vcvId: '',
          variantId: 0,
          variantName: '',
          variantCode: '',
          price: 0,
          isDefault: false
        }
      ]
    })
    router.push(`/variant-category-v2`)
  }, [reset, router])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader
            title='View Variant Category'
            action={
              <Button variant='contained' onClick={() => toggleModalInformation()}>
                Information
              </Button>
            }
          />
          <CardContent>
            <Grid container rowSpacing={6} columnSpacing={5}>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Variant Category Name'
                  className='form-control'
                  placeholder='Enter Variant Category Name'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  {...register('variantNameCat', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'variantNameCat.message', '') === '' ? false : true}
                />
                {errors.variantNameCat && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.variantNameCat.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Variant Category Code'
                  className='form-control'
                  placeholder='Enter Variant Category Code'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  {...register('variantCodeCat', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'variantCodeCat.message', '') === '' ? false : true}
                />
                {errors.variantCodeCat && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.variantCodeCat.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Minimal Qty'
                  className='form-control'
                  placeholder='Enter Minimal Qty'
                  InputLabelProps={{ shrink: true }}
                  type='number'
                  fullWidth
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  {...register('minimalQTY', {
                    required: 'This is required',
                    onChange: e => {
                      if (e.target.value < 0) setValue('minimalQTY', 0)
                    },
                    pattern: /^\d+$/
                  })}
                  color='error'
                  error={get(errors, 'minimalQTY.message', '') === '' ? false : true}
                />
                {errors.minimalQTY && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.minimalQTY.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Maximal Qty'
                  className='form-control'
                  placeholder='Maximal Qty'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  type='number'
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  {...register('maximalQTY', {
                    required: 'This is required',
                    onChange: e => {
                      if (e.target.value < 0 || e.target.value == 0) setValue('maximalQTY', '')
                    },
                    min: {
                      value: watch('minimalQTY'),
                      message: 'Maximal Qty cannot be smaller than Minimum Qty'
                    },
                    pattern: /^\d+$/
                  })}
                  color='error'
                  error={get(errors, 'maximalQTY.message', '') === '' ? false : true}
                />
                {errors.maximalQTY && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.maximalQTY.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  label='Notes'
                  className='form-control'
                  placeholder='Type something here'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  {...register('notes', {})}
                  color='error'
                  error={get(errors, 'notes.message', '') === '' ? false : true}
                />
                {errors.notes && <FormHelperText sx={{ color: 'error.main' }}>{errors.notes.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <FormControl>
                  <FormLabel id='demo-row-radio-buttons-group-label'>Status</FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby='demo-row-radio-buttons-group-label'
                    value={isActive}
                    onChange={(e: any) => {
                      e.target.value == 'true' ? setisActive(true) : setisActive(false)
                    }}
                  >
                    <FormControlLabel value={true} control={<Radio />} label='Active' />
                    <FormControlLabel value={false} control={<Radio />} label='Inactive' />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {renderDetailVariant}

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              size='large'
              disabled={mutationUpdateVarianCategory.isLoading}
              type='submit'
              variant='contained'
              onClick={handleSubmit(onSubmit)}
            >
              Save Changes
            </Button>
            <Button
              size='large'
              color='secondary'
              variant='outlined'
              onClick={() => {
                toggleModalKeepEditing()
              }}
              disabled={false}
            >
              Cancel
            </Button>
          </Box>
        </Card>

        <ModalInformation
          openModal={openDialogInformation}
          toggle={toggleModalInformation}
          data={data?.variantCategory}
        />

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    data?.variantCategory,
    errors,
    handleSubmit,
    isActive,
    leavePage,
    mutationUpdateVarianCategory.isLoading,
    onSubmit,
    openDialogInformation,
    openDialogKeepEditing,
    register,
    renderDetailVariant,
    setValue,
    toggleModalInformation,
    toggleModalKeepEditing,
    watch
  ])
  return RenderMain
}

export default AddVariantCategory
