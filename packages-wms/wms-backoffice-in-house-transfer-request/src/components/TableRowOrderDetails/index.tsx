/* eslint-disable unused-imports/no-unused-vars */
import React, { FC } from 'react'
import { TableRow, TableCell, Autocomplete, TextField, IconButton, FormHelperText } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'
import { useFormContext, Controller } from 'react-hook-form'
import { IListProduct } from 'src/types'
import { get } from 'lodash'

export interface IProps {
  index: number
  options?: IListProduct[]
  onProductBlur: () => void
  onProductSearchChange: (value: string, type: string) => void
  onProductSelect: (value: IListProduct | null, fieldValue: IListProduct | null) => void
  onDeleteRowClick: () => void
}

const TableRowOrderDetails: FC<IProps> = props => {
  const { index, options, onProductSearchChange, onProductBlur, onProductSelect, onDeleteRowClick } = props
  const {
    control,
    setValue,
    register,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext()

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
          name={`transferRequestDetail.${index}.product`}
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
              isOptionEqualToValue={(option, value) => option.productId === value.productId}
              sx={{ width: '100%' }}
              onChange={(_, value: any) => {
                onChange(value)
                setValue(`transferRequestDetail.${index}.masterProductId`, value?.masterProductId || '')
                setValue(`transferRequestDetail.${index}.unitOfMeasure`, value?.baseUOM || '')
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
                  onBlur={onProductBlur}
                  error={Boolean(get(errors, `transferRequestDetail.${index}.product`, ''))}
                />
              )}
            />
          )}
        />
        {Boolean(get(errors, `transferRequestDetail.${index}.product`, '')) && (
          <FormHelperText sx={{ color: 'error.main' }}>This Field Is Required</FormHelperText>
        )}
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          defaultValue={null}
          name={`transferRequestDetail.${index}.product`}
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
                setValue(`transferRequestDetail.${index}.masterProductId`, value?.masterProductId || '')
                setValue(`transferRequestDetail.${index}.unitOfMeasure`, value?.baseUOM || '')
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
                  onBlur={onProductBlur}
                  error={Boolean(get(errors, `transferRequestDetail.${index}.product`, ''))}
                />
              )}
            />
          )}
        />
        {Boolean(get(errors, `transferRequestDetail.${index}.product`, '')) && (
          <FormHelperText sx={{ color: 'error.main' }}>This Field Is Required</FormHelperText>
        )}
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <TextField
          label='Transfer Qty'
          className='form-control'
          placeholder='Enter Transfer Qty'
          size='small'
          {...register(`transferRequestDetail.${index}.qtyUnit`, {
            required: true,
            validate: {
              min: (value: string) => Number(value) > 0
            }
          })}
          error={Boolean(get(errors, `transferRequestDetail.${index}.qtyUnit`, ''))}
          onKeyPress={event => {
            if (!/^[0-9|\.]+$/.test(event.key)) {
              event.preventDefault()
            }
          }}
        />
        {get(errors, `transferRequestDetail.${index}.qtyUnit`, '') &&
          watch(`transferRequestDetail`)[index].qtyUnit === '' && (
            <FormHelperText sx={{ color: 'error.main' }}>This Field Is Required</FormHelperText>
          )}
        {get(errors, `transferRequestDetail.${index}.qtyUnit`, '') &&
          watch(`transferRequestDetail`)[index].qtyUnit !== '' && (
            <FormHelperText sx={{ color: 'error.main' }}>Quantity Must be More than 0</FormHelperText>
          )}
      </TableCell>
      <TableCell>{getValues(`transferRequestDetail`)[index].unitOfMeasure}</TableCell>
    </TableRow>
  )
}

export default TableRowOrderDetails
