import React, { FC } from 'react'
import { IconButton, TableRow, TextField, Autocomplete, TableCell, Typography } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'
import { Controller, useFormContext } from 'react-hook-form'
import { get } from 'lodash'
import { useGetUomConvertion } from 'src/hooks'
import { IListDropdownProduct } from '../../types'

interface IProps {
  index: number
  key: string
  onDeleteRow: () => void
  onProductSelect: any
  onProductSearchChange: any
  options: any
}

interface IItemUom {
  productId: number
  unitOfMeasureName: string
  uOMLevel: number
  conversionValue: number
}

const OrderDetails: FC<IProps> = (props: IProps) => {
  const { index, onDeleteRow, onProductSearchChange, onProductSelect, options } = props

  const {
    control,
    formState: { errors },
    watch,
    setValue
  } = useFormContext()

  const [masterProductId, qty, qtyBaseUnitOfMeasure, conversionValue] = watch([
    `productList.${index}.product.masterProductId`,
    `productList.${index}.qty`,
    `productList.${index}.qtyBaseUnitOfMeasure`,
    `productList.${index}.itemUom.conversionValue`
  ])

  const { data: listUom } = useGetUomConvertion(masterProductId)

  return (
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell>{index + 1}</TableCell>
        <TableCell>
          <IconButton
            size='small'
            onClick={() => {
              onDeleteRow()
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </TableCell>
        <TableCell component='th' scope='row' style={{ width: 250 }}>
          <Controller
            control={control}
            defaultValue={null}
            name={`productList.${index}.product`}
            rules={{ required: true }}
            render={({ field: { onChange, value: fieldValue, ...rest } }) => (
              <Autocomplete
                {...rest}
                value={fieldValue}
                id={`product-code-${index}`}
                disablePortal
                options={options || []}
                getOptionLabel={(options: IListDropdownProduct) => options.productCode || ''}
                isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                sx={{ width: '100%' }}
                onChange={(_, value: any) => {
                  onChange(value)
                  setValue(`productList.${index}.itemUom`, null)
                  !value && setValue(`productList.${index}.qty`, '')
                  setValue(`productList.${index}.qtyBaseUnitOfMeasure`, null)
                  setValue(`productList.${index}.masterProductId`, value?.masterProductId || '')
                  setValue(`productList.${index}.unitOfMeasure`, value?.unitOfMeasure || '')

                  onProductSelect(value, fieldValue)
                }}
                renderInput={params => (
                  <TextField
                    {...params}
                    label='Item Code'
                    className='form-control'
                    placeholder='Enter Item Code'
                    size='small'
                    onChange={e => {
                      onProductSearchChange('code', e.target.value)
                    }}
                    onBlur={() => onProductSearchChange('code', '')}
                    error={Boolean(get(errors, `productList.${index}.product`, ''))}
                    helperText={get(errors, `productList.${index}.product`, '') ? 'This is required' : ''}
                  />
                )}
              />
            )}
          />
        </TableCell>
        <TableCell align='left' style={{ width: 250 }}>
          <Controller
            control={control}
            defaultValue={null}
            name={`productList.${index}.product`}
            rules={{ required: true }}
            render={({ field: { onChange, value: fieldValue, ...rest } }) => (
              <Autocomplete
                {...rest}
                value={fieldValue}
                disablePortal
                id={`product-name-${index}`}
                options={options || []}
                getOptionLabel={(options: IListDropdownProduct) => options.productName || ''}
                isOptionEqualToValue={(option, value) => option.productName === value.productName}
                sx={{ width: '100%' }}
                onChange={(_, value: any) => {
                  onChange(value)
                  setValue(`productList.${index}.itemUom`, null)
                  !value && setValue(`productList.${index}.qty`, '')
                  setValue(`productList.${index}.qtyBaseUnitOfMeasure`, null)
                  setValue(`productList.${index}.masterProductId`, value?.masterProductId || '')
                  setValue(`productList.${index}.unitOfMeasure`, value?.unitOfMeasure || '')
                  onProductSelect(value, fieldValue)
                }}
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='Enter Item Name'
                    size='small'
                    label='Item Name'
                    onChange={e => {
                      onProductSearchChange('name', e.target.value)
                    }}
                    onBlur={() => onProductSearchChange('name', '')}
                    error={Boolean(get(errors, `productList.${index}.product`, ''))}
                    helperText={get(errors, `productList.${index}.product`, '') ? 'This is required' : ''}
                  />
                )}
              />
            )}
          />
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            name={`productList.${index}.qty`}
            defaultValue=''
            rules={{ required: true, min: 1 }}
            render={({ field: { onChange, ...rest } }) => (
              <TextField
                {...rest}
                type='text'
                InputLabelProps={{ shrink: true }}
                size='small'
                label='Quantity'
                inputProps={{ min: 1 }}
                className='form-control'
                placeholder='Enter Quantity'
                fullWidth
                onChange={e => {
                  let value = e.target.value
                  if (/^0+(?=[0-9])/.test(value)) {
                    value = value.replace(/^0+(?=[0-9])/, '')
                  }
                  onChange(value)
                  setValue(`productList.${index}.qtyBaseUnitOfMeasure`, Number(value) * conversionValue)
                }}
                onKeyPress={event => {
                  if (!/^[0-9|\.]+$/.test(event.key)) {
                    event.preventDefault()
                  }
                }}
                error={Boolean(get(errors, `productList.${index}.qty`, ''))}
                helperText={get(errors, `productList.${index}.qty`, '') ? 'This is required' : ''}
              />
            )}
          />
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            defaultValue={null}
            name={`productList.${index}.itemUom`}
            rules={{ required: true }}
            render={({ field: { onChange, value: fieldValue, ...rest } }) => (
              <Autocomplete
                {...rest}
                value={fieldValue}
                disablePortal
                id={`product-name-${index}`}
                options={listUom?.data.data || []}
                getOptionLabel={(options: IItemUom) => options.unitOfMeasureName || ''}
                isOptionEqualToValue={(option, value) => option.unitOfMeasureName === value.unitOfMeasureName}
                sx={{ width: '100%' }}
                onChange={(_, value: any) => {
                  onChange(value)
                  if (!value) setValue(`productList.${index}.qtyBaseUnitOfMeasure`, '')
                  if (value) {
                    setValue(`productList.${index}.qtyBaseUnitOfMeasure`, Number(qty) * value.conversionValue)
                  }
                }}
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='Pick UOM'
                    size='small'
                    label='Pick UOM'
                    error={Boolean(get(errors, `productList.${index}.itemUom`, ''))}
                    helperText={get(errors, `productList.${index}.itemUom`, '') ? 'This is required' : ''}
                  />
                )}
              />
            )}
          />
        </TableCell>
        <TableCell>
          <Typography>{qtyBaseUnitOfMeasure ?? '-'}</Typography>
        </TableCell>
        <TableCell>
          <Typography>{watch(`productList.${index}.product.baseUOM`) || '-'}</Typography>
        </TableCell>
      </TableRow>
    </>
  )
}

export default OrderDetails
