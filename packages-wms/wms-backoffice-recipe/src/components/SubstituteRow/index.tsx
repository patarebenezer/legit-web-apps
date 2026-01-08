/* eslint-disable unused-imports/no-unused-vars */
import React, { ForwardRefRenderFunction, forwardRef, useImperativeHandle } from 'react'
import { IconButton, TableCell, TableRow, Autocomplete, TextField, Typography } from '@mui/material'
import { DeleteOutlineOutlined, KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material'
import { useFieldArray, Controller } from 'react-hook-form'
import { IOptionsTypeProduct } from 'src/pages/add'
import { get } from 'lodash'

interface IProps {
  nestIndex: number
  control: any
  register: any
  nameUsefield: string
  setValue: any
  getValues: any
  optionsProductMaterial: IOptionsTypeProduct[]
  onSelectedProductMaterial: (masterProductId: number) => void
  onRemoveSelectedProductMaterial: (masterProductId: number) => void
  onChangeMaterial: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onBlurMaterial: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
}

interface Handle {
  appendRow: () => void
}

const SubstituteRow: ForwardRefRenderFunction<Handle, IProps> = (props: IProps, ref: any) => {
  const {
    nestIndex,
    control,
    register,
    setValue,
    getValues,
    optionsProductMaterial,
    onSelectedProductMaterial,
    nameUsefield,
    onRemoveSelectedProductMaterial,
    onChangeMaterial,
    onBlurMaterial
  } = props
  const { fields, append, remove, swap } = useFieldArray({
    control,
    name: nameUsefield
  })

  useImperativeHandle(ref, () => ({
    appendRow() {
      append({
        masterProductId: '',
        qtyUnit: '',
        unitOfMeasure: '',
        scrapFactor: ''
      })
    }
  }))

  return (
    <>
      {fields.map((field: any, index: number) => {
        return (
          <TableRow sx={{ '& > *': { borderBottom: 'unset' } }} key={field.id}>
            <TableCell style={{ display: 'flex', flexDirection: 'row' }}>
              <Typography style={{ alignSelf: 'center', marginRight: 10 }}>{index + 1}</Typography>
              <Controller
                control={control}
                defaultValue={null}
                name={`${nameUsefield}.${index}.product`}
                render={({ field: { onChange, value: fieldValue, ...rest }, formState: { errors } }) => (
                  <Autocomplete
                    {...rest}
                    value={fieldValue}
                    id={`product-code-${index}`}
                    disablePortal
                    options={optionsProductMaterial || []}
                    getOptionLabel={(options: IOptionsTypeProduct) => options.productCode || ''}
                    isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                    sx={{ width: '100%' }}
                    onChange={(_, value: any) => {
                      onChange(value)
                      setValue(`${nameUsefield}.${index}.masterProductId`, value?.masterProductId || '')
                      setValue(`${nameUsefield}.${index}.unitOfMeasure`, value?.recipeUOM || '')

                      if (value?.masterProductId) {
                        if (fieldValue?.masterProductId) {
                          onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                        }
                        onSelectedProductMaterial(value.masterProductId)
                      } else {
                        if (fieldValue?.masterProductId) {
                          onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                        }
                      }
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Material Code'
                        className='form-control'
                        placeholder='Enter Material Code'
                        size='small'
                        error={Boolean(get(errors, `${nameUsefield}.${index}.product`, ''))}
                        onChange={onChangeMaterial}
                        onBlur={onBlurMaterial}
                      />
                    )}
                  />
                )}
              />
            </TableCell>
            <TableCell align='right'>
              <Controller
                control={control}
                defaultValue={null}
                name={`${nameUsefield}.${index}.product`}
                render={({ field: { onChange, value: fieldValue, ...rest }, formState: { errors } }) => (
                  <Autocomplete
                    {...rest}
                    value={fieldValue}
                    disablePortal
                    id={`product-name-${index}`}
                    options={optionsProductMaterial || []}
                    getOptionLabel={(options: IOptionsTypeProduct) => options.productName || ''}
                    isOptionEqualToValue={(option, value) => option.productName === value.productName}
                    sx={{ width: '100%' }}
                    onChange={(_, value: any) => {
                      onChange(value)
                      setValue(`${nameUsefield}.${index}.masterProductId`, value?.masterProductId || '')
                      setValue(`${nameUsefield}.${index}.unitOfMeasure`, value?.recipeUOM || '')

                      if (value?.masterProductId) {
                        if (fieldValue?.masterProductId) {
                          onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                        }
                        onSelectedProductMaterial(value.masterProductId)
                      } else {
                        if (fieldValue?.masterProductId) {
                          onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                        }
                      }
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Material Description'
                        size='small'
                        label='Material Description'
                        error={Boolean(get(errors, `${nameUsefield}.${index}.product`, ''))}
                        onChange={onChangeMaterial}
                        onBlur={onBlurMaterial}
                      />
                    )}
                  />
                )}
              />
            </TableCell>
            <TableCell align='right'>
              <TextField
                size='small'
                label='Quantity'
                className='form-control'
                placeholder='Enter Quantity'
                fullWidth
                {...register(`${nameUsefield}.${index}.qtyUnit`, {
                  validate: {
                    min: (value: any) => Number(value) > 0
                  }
                })}
                type='text'
                inputProps={{ step: 'any' }}
                onKeyPress={event => {
                  if (!/^[0-9|\.]+$/.test(event.key)) {
                    event.preventDefault()
                  }
                }}
              />
            </TableCell>
            <TableCell align='right'>
              <Controller
                control={control}
                name={`${nameUsefield}.${index}.unitOfMeasure`}
                defaultValue=''
                render={({ field }) => (
                  <TextField
                    {...field}
                    size='small'
                    label='UOM'
                    disabled
                    className='form-control'
                    placeholder='Enter UOM'
                    fullWidth
                  />
                )}
              />
            </TableCell>
            <TableCell align='right'>
              <TextField
                size='small'
                label='Scrap Factor'
                className='form-control'
                placeholder='Enter Scrap Factor'
                fullWidth
                {...register(`${nameUsefield}.${index}.scrapFactor`, {
                  validate: { max: (value: string) => Number(value) < 1 }
                })}
                type='text'
                inputProps={{ min: 0, step: 'any' }}
                onKeyPress={event => {
                  if (!/^[0-9|\.]+$/.test(event.key)) {
                    event.preventDefault()
                  }
                }}
              />
            </TableCell>
            <TableCell align='center'>
              {index + 1 < fields.length && (
                <IconButton
                  size='small'
                  onClick={() => {
                    if (index + 1 < fields.length) {
                      swap(index, index + 1)
                    }
                  }}
                >
                  <KeyboardArrowDown />
                </IconButton>
              )}
              {index !== 0 && (
                <IconButton
                  size='small'
                  onClick={() => {
                    if (index - 1 > -1) {
                      swap(index, index - 1)
                    }
                  }}
                >
                  <KeyboardArrowUp />
                </IconButton>
              )}
            </TableCell>
            <TableCell>
              <IconButton
                size='small'
                onClick={() => {
                  const masterProductId =
                    getValues().recipeDetail[nestIndex]?.substitute?.[index]?.product?.masterProductId

                  if (masterProductId) {
                    onRemoveSelectedProductMaterial(masterProductId)
                  }

                  remove(index)
                }}
              >
                <DeleteOutlineOutlined />
              </IconButton>
            </TableCell>
          </TableRow>
        )
      })}
    </>
  )
}

export default forwardRef(SubstituteRow)
