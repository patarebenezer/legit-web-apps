/* Rect Imports */
import React, { FC, useEffect } from 'react'

/* MUI Imports */
import { TableRow, TableCell, Autocomplete, TextField, IconButton, FormHelperText, Typography } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'

/* Third Party Imoprts */
import { useFormContext, Controller } from 'react-hook-form'
import { get } from 'lodash'
import { numericFormatter } from 'react-number-format'

/* Custome Package Imports */
import { useGetListUOM, useGetProductPrice } from 'src/hooks'

/* Types Imports */
import { IListProduct, IListUOM, IFormInput } from 'src/types'

export interface IProps {
  index: number
  options?: IListProduct[]
  onProductSearchChange: (_value: string, _type: string) => void
  onProductSelect: (_value: IListProduct | null, _fieldValue: IListProduct | null) => void
  onDeleteRowClick: () => void
}

const OrderDetails: FC<IProps> = props => {
  /* Params */
  const { index, options, onProductSearchChange, onProductSelect, onDeleteRowClick } = props

  /* Hooks */
  const {
    control,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors }
  } = useFormContext<IFormInput>()

  const [productId, unitPrice, customerId, uomProductId, qtyUnit] = watch([
    `salesOrderProductList.${index}.product.masterProductId`,
    `salesOrderProductList.${index}.unitPrice`,
    'customer.customerId',
    `salesOrderProductList.${index}.unitOfMeasure.productId`,
    `salesOrderProductList.${index}.qtyUnit`
  ])

  /* Queries */
  const dataUOMList = useGetListUOM({ productId })
  const { data: UOMList } = dataUOMList

  const dataProductPrice = useGetProductPrice({ productId: uomProductId, customerId })
  const { data: productPrice, isSuccess: isSuccessFetchProductPrice } = dataProductPrice

  /** Side Effects */
  useEffect(() => {
    if (isSuccessFetchProductPrice) {
      setValue(`salesOrderProductList.${index}.unitPrice`, productPrice?.data)
      clearErrors(`salesOrderProductList.${index}.unitPrice`)
      if (!productPrice?.data.isRegister) {
        setError(`salesOrderProductList.${index}.unitPrice`, { type: 'custom', message: 'Price is not available' })
      }
    }
  }, [clearErrors, index, isSuccessFetchProductPrice, productPrice?.data, setError, setValue])

  /** Vars */
  const total = Number(qtyUnit) * Number(unitPrice?.price)

  return (
    <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
      <TableCell component='th' scope='row'>
        <IconButton size='small' onClick={onDeleteRowClick}>
          <DeleteOutlineOutlined />
        </IconButton>
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          defaultValue={null}
          name={`salesOrderProductList.${index}.product`}
          rules={{ required: true }}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              id={`product-code-${index}`}
              disablePortal
              options={options || []}
              getOptionLabel={(options: IListProduct) => options.productCode || ''}
              isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
              sx={{ width: '100%' }}
              onChange={(_, value: any) => {
                onChange(value)
                setValue(`salesOrderProductList.${index}.masterProductId`, value?.masterProductId || '')
                setValue(`salesOrderProductList.${index}.unitOfMeasure`, null)
                setValue(`salesOrderProductList.${index}.unitPrice`, null)
                setValue(`salesOrderProductList.${index}.qtyUnit`, '')
                clearErrors(`salesOrderProductList.${index}.unitPrice`)
                onProductSelect(value, fieldValue as IListProduct)
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  label='Item Code'
                  className='form-control'
                  placeholder='Enter Item Code'
                  size='small'
                  onChange={e => onProductSearchChange(e.target.value, 'code')}
                  onBlur={() => onProductSearchChange('', 'code')}
                  error={Boolean(get(errors, `salesOrderProductList.${index}.product`, ''))}
                  helperText={get(errors, `salesOrderProductList.${index}.product`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          defaultValue={null}
          name={`salesOrderProductList.${index}.product`}
          rules={{ required: true }}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              id={`product-code-${index}`}
              disablePortal
              options={options || []}
              getOptionLabel={(options: IListProduct) => options.productName || ''}
              isOptionEqualToValue={(option, value) => option.productName === value.productName}
              sx={{ width: '100%' }}
              onChange={(_, value: any) => {
                onChange(value)
                setValue(`salesOrderProductList.${index}.masterProductId`, value?.masterProductId || '')
                setValue(`salesOrderProductList.${index}.unitOfMeasure`, null)
                setValue(`salesOrderProductList.${index}.unitPrice`, null)
                setValue(`salesOrderProductList.${index}.totalPrice`, '')
                setValue(`salesOrderProductList.${index}.qtyUnit`, '')
                clearErrors(`salesOrderProductList.${index}.unitPrice`)
                onProductSelect(value, fieldValue as IListProduct)
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  label='Item Name'
                  className='form-control'
                  placeholder='Enter Item Name'
                  size='small'
                  onChange={e => onProductSearchChange(e.target.value, 'name')}
                  onBlur={() => onProductSearchChange('', 'name')}
                  error={Boolean(get(errors, `salesOrderProductList.${index}.product`, ''))}
                  helperText={get(errors, `salesOrderProductList.${index}.product`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          name={`salesOrderProductList.${index}.qtyUnit`}
          rules={{
            required: true,
            validate: {
              min: (value: string) => Number(value) > 0
            }
          }}
          defaultValue=''
          render={({ field: { onChange, ...rest } }) => (
            <TextField
              {...rest}
              type='text'
              size='small'
              label='Order Qty'
              onChange={e => {
                let value = e.target.value
                onChange(value)
                if (value) value = value.replace(/^0*(?=[0-9])/g, '')
              }}
              error={Boolean(get(errors, `salesOrderProductList.${index}.qtyUnit`))}
              inputProps={{ min: 0 }}
            />
          )}
        />
        {get(errors, `salesOrderProductList.${index}.qtyUnit`, '') &&
          watch(`salesOrderProductList`)[index].qtyUnit === '' && (
            <FormHelperText sx={{ color: 'error.main' }}>This Field Is Required</FormHelperText>
          )}
        {get(errors, `salesOrderProductList.${index}.qtyUnit`, '') &&
          watch(`salesOrderProductList`)[index].qtyUnit !== '' && (
            <FormHelperText sx={{ color: 'error.main' }}>Quantity Must be More than 0</FormHelperText>
          )}
      </TableCell>
      <TableCell>
        <Controller
          control={control}
          name={`salesOrderProductList.${index}.unitOfMeasure`}
          rules={{ required: true }}
          defaultValue={null}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              options={UOMList?.data || []}
              getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
              isOptionEqualToValue={(option, value) => option.unitOfMeasureName === value.unitOfMeasureName}
              onChange={(_, value) => {
                onChange(value)
                setValue(`salesOrderProductList.${index}.unitPrice`, productPrice?.data || null)
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  label='UOM'
                  fullWidth
                  error={Boolean(get(errors, `salesOrderProductList.${index}.unitOfMeasure`, ''))}
                  helperText={get(errors, `salesOrderProductList.${index}.unitOfMeasure`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell>
        <Typography>
          {unitPrice?.price ? (
            `Rp ${numericFormatter(unitPrice?.price.toString(), { decimalScale: 3, thousandSeparator: ',' })}`
          ) : unitPrice?.isRegister && unitPrice?.price === 0 ? (
            `Rp ${numericFormatter(unitPrice?.price.toString(), { decimalScale: 3, thousandSeparator: ',' })}, (free)`
          ) : get(errors, `salesOrderProductList.${index}.unitPrice`, '') ? (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.salesOrderProductList?.[index]?.unitPrice?.message}
            </FormHelperText>
          ) : (
            '-'
          )}
        </Typography>
      </TableCell>
      <TableCell>
        {qtyUnit && unitPrice?.price
          ? `Rp ${numericFormatter(total.toString(), {
              decimalScale: 3,
              thousandSeparator: ','
            })}`
          : '-'}
      </TableCell>
    </TableRow>
  )
}

export default OrderDetails
