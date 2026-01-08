import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  FormHelperText,
  Grid,
  InputAdornment,
  TextField,
  Checkbox,
  Autocomplete,
  Typography,
  Breadcrumbs
} from '@mui/material'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { useFieldArray, useForm } from 'react-hook-form'
import { get } from 'lodash'
import { useRouter } from 'next/router'
import { columnVariant } from './column'
import { IFormVariantCategory, IListVariants } from 'src/types'
import { useAddVariantCategory, useGetListVariant } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import { NumericFormat } from 'react-number-format'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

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
    Add Variant Category
  </Typography>
]

export function AddVariantCategory() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const dataListVariant = useGetListVariant()
  const mutationAddVarianCategory = useAddVariantCategory()
  const [listVariant, setListVariant] = useState<IListVariants[]>([
    {
      variantName: '',
      variantCode: '',
      defaultItem: false,
      variantPrice: 0
    }
  ])
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const methods = useForm<IFormVariantCategory>({
    defaultValues: {
      variantNameCat: '',
      variantCodeCat: '',
      notes: '',
      listVariant: [
        {
          variantName: '',
          variantCode: '',
          defaultItem: false,
          variantPrice: 0
        }
      ]
    }
  })

  const {
    register,
    unregister,
    handleSubmit,
    reset,
    setValue,
    control,
    watch,
    getValues,
    formState: { errors }
  } = methods

  const watchState = watch()

  const {} = useFieldArray({
    name: 'listVariant',
    control,
    rules: {
      required: 'This is required'
    }
  })

  useEffect(() => {
    setValue('listVariant', listVariant)
  }, [listVariant, setValue])

  const onDeleteRowVariant = useCallback(
    (data: any, index: number) => {
      const updatedItems = listVariant.filter((_, i) => i !== index)

      if (updatedItems.length > 1) {
        unregister(`listVariant.${index}.variantPrice`)
        setListVariant(updatedItems)
        setValue('listVariant', updatedItems)
      } else {
        const temp = {
          variantName: '',
          variantCode: '',
          defaultItem: false,
          variantPrice: 0
        }
        setListVariant([temp])
      }
    },
    [listVariant, setValue, unregister]
  )

  const leavePage = useCallback(() => {
    reset({
      variantNameCat: '',
      variantCodeCat: '',
      minimalQTY: '',
      maximalQTY: '',
      notes: '',
      listVariant: []
    })
    router.push(`/variant-category-v2`)
  }, [reset, router])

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
                  variantExternalId: values?.variantExternalId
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
            value={listVariant[_idx].variantExternalId ?? ''}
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
            {...register(`listVariant.${_idx}.variantPrice`, {
              min: 0
            })}
            error={get(errors, `listVariant.${_idx}.variantPrice`, '') === '' ? false : true}
            value={listVariant[_idx].variantPrice ?? ''}
            onValueChange={(val: any) => {
              const temp = listVariant.map(item => item)
              temp[_idx].variantPrice = val.floatValue
              setValue(`listVariant.${_idx}.variantPrice`, val.floatValue)
              setListVariant(temp)
            }}
          />
          {(listVariant[_idx]?.variantPrice < 0 || listVariant[_idx]?.variantPrice == undefined) && (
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
              watchState.minimalQTY == 0 || listVariant.some((item, idx) => item.defaultItem == true && idx !== _idx)
            }
            value={listVariant[_idx].defaultItem ?? ''}
            {...register(`listVariant.${_idx}.defaultItem`, {
              validate: {
                minimalQTY: value =>
                  value == true && watchState.minimalQTY == 0
                    ? 'The default item cannot be selected if the minimum Qty is equal to 0'
                    : true
              }
            })}
            onChange={(val: any) => {
              const temp = listVariant.map(item => item)
              temp[_idx].defaultItem = val.target.checked
              setListVariant(temp)
            }}
          />
          {errors?.listVariant && errors?.listVariant[_idx]?.defaultItem && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listVariant && errors?.listVariant[_idx]?.defaultItem?.message}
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
                    variantName: '',
                    variantCode: '',
                    defaultItem: false,
                    variantPrice: 0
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
                columnVariant(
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
      let tempListVariant: { variantId: number; variantPrice: number; isDefault: boolean; seqNo: number }[] = []
      let validateMinQty = false
      let validatePrice = false

      validatePrice = listVariant.some(variant => {
        return variant.variantPrice < 0 || variant.variantPrice == undefined
      })

      listVariant.map((item, index) => {
        if (Boolean(item.defaultItem) === true && getValues().minimalQTY == 0) {
          validateMinQty = true
        }

        tempListVariant.push({
          variantId: Number(item.variantId) ?? -99,
          variantPrice: Number(item.variantPrice),
          isDefault: item.defaultItem,
          seqNo: index + 1
        })
      })

      if (validateMinQty) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'The default item cannot be selected if the minimum Qty is equal to 0'
          })
        )
      } else if (!validateMinQty && !validatePrice) {
        try {
          mutationAddVarianCategory.mutate(
            {
              variantCategoryName: val.variantNameCat,
              variantCategoryCode: val.variantCodeCat,
              notes: val.notes,
              minQty: Number(val.minimalQTY),
              maxQty: Number(val.maximalQTY),
              listVariant: tempListVariant
            },
            {
              onSuccess(data) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Variant Category'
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
    },
    [dispatch, getValues, listVariant, mutationAddVarianCategory, router]
  )

  const RenderMain = useMemo(
    () => (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='Add Variant Category' />
          <CardContent>
            <Grid container rowSpacing={6} columnSpacing={5}>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Variant Category Name'
                  className='form-control'
                  placeholder='Enter Variant Category Name'
                  fullWidth
                  {...register('variantNameCat', {
                    required: 'This is required'
                  })}
                  color='error'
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
                      if (!/^\d+$/.test(e.target.value) || e.target.value < 0) setValue('minimalQTY', '')
                    }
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
                  placeholder='Enter Maximal Qty'
                  type='number'
                  fullWidth
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  {...register('maximalQTY', {
                    required: 'This is required',
                    onChange: e => {
                      if (!/^\d+$/.test(e.target.value) || e.target.value < 0 || e.target.value == 0)
                        setValue('maximalQTY', '')
                    },
                    min: {
                      value: watchState.minimalQTY,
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
                  fullWidth
                  {...register('notes', {})}
                  color='error'
                  error={get(errors, 'notes.message', '') === '' ? false : true}
                />
                {errors.notes && <FormHelperText sx={{ color: 'error.main' }}>{errors.notes.message}</FormHelperText>}
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {renderDetailVariant}

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              size='large'
              disabled={mutationAddVarianCategory.isLoading}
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

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    ),
    [
      errors,
      handleSubmit,
      leavePage,
      mutationAddVarianCategory.isLoading,
      onSubmit,
      openDialogKeepEditing,
      register,
      renderDetailVariant,
      setValue,
      toggleModalKeepEditing,
      watchState.minimalQTY
    ]
  )
  return RenderMain
}

export default AddVariantCategory
