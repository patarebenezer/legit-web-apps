/* React Imports */
import React from 'react'

/* MUI Imports */
import { TableRow, TableCell, Autocomplete, TextField, IconButton } from '@mui/material'

/* Icon Imports */
import { DeleteOutlineOutlined } from '@mui/icons-material'

/* Third Party Imports */
import get from 'lodash/get'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { useFormContext, Controller } from 'react-hook-form'
import { useGetListUOM } from 'src/hooks'

/* Type Imports */
import type { IListProduct, IListUOM } from 'src/types'

export interface IProps {
  index: number
  options?: IListProduct[]
  showDeleteButton?: boolean
  onProductSearchChange: (_value: string, _type: string) => void
  onProductSelect: (_value: IListProduct | null, _fieldValue: IListProduct | null) => void
  onDeleteRowClick: () => void
}

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',' })

const EnhancedTableRow: React.FC<IProps> = props => {
  const { index, options, showDeleteButton = true, onProductSearchChange, onProductSelect, onDeleteRowClick } = props

  /* Hooks */
  const {
    control,
    setValue,
    watch,
    formState: { errors }
  } = useFormContext()

  const [
    productId,
    qty,
    baseUnitOfMeasure,
    qtyBaseUnitOfMeasure,
    uomConversionValue,
    isRegistered,
    originMasterWarehouse
  ] = watch([
    `productList.${index}.product.masterProductId`,
    `productList.${index}.qty`,
    `productList.${index}.product.baseUOM`,
    `productList.${index}.qtyBaseUnitOfMeasure`,
    `productList.${index}.uom.conversionValue`,
    `productList.${index}.isRegistered`,
    'originMasterWarehouse'
  ])

  /* Queries */
  const dataUOMList = useGetListUOM({ productId })
  const { data: UOMList } = dataUOMList

  return (
    <TableRow
      sx={{
        '& > *': { borderBottom: 'unset' },
        backgroundColor: isRegistered ? undefined : '#FFDD83'
      }}
    >
      <TableCell align='center'>{index + 1}</TableCell>
      {showDeleteButton && (
        <TableCell align='center' style={{ width: 200 }}>
          <IconButton onClick={onDeleteRowClick}>
            <DeleteOutlineOutlined />
          </IconButton>
        </TableCell>
      )}
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          name={`productList.${index}.product`}
          rules={{ required: true }}
          defaultValue={null}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              options={options || []}
              disabled={!originMasterWarehouse}
              getOptionLabel={(option: IListProduct) => option.productCode || ''}
              isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
              onChange={(_, value) => {
                onChange(value)
                setValue(`productList.${index}.uom`, null)
                setValue(`productList.${index}.isRegistered`, true)
                !value && setValue(`productList.${index}.qty`, '')
                setValue(`productList.${index}.qtyBaseUnitOfMeasure`, null)
                onProductSelect(value, fieldValue)
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  placeholder='Item Code'
                  onChange={e => onProductSearchChange(e.target.value, 'code')}
                  onBlur={() => onProductSearchChange('', 'code')}
                  fullWidth
                  error={Boolean(get(errors, `productList.${index}.product`, null))}
                  helperText={get(errors, `productList.${index}.product`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          name={`productList.${index}.product`}
          rules={{ required: true }}
          defaultValue={null}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              options={options || []}
              disabled={!originMasterWarehouse}
              getOptionLabel={(option: IListProduct) => option.productName || ''}
              isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
              onChange={(_, value) => {
                onChange(value)
                setValue(`productList.${index}.uom`, null)
                setValue(`productList.${index}.isRegistered`, true)
                !value && setValue(`productList.${index}.qty`, '')
                setValue(`productList.${index}.qtyBaseUnitOfMeasure`, null)
                onProductSelect(value, fieldValue)
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  placeholder='Item Name'
                  onChange={e => onProductSearchChange(e.target.value, 'name')}
                  onBlur={() => onProductSearchChange('', 'name')}
                  fullWidth
                  error={Boolean(get(errors, `productList.${index}.product`, null))}
                  helperText={get(errors, `productList.${index}.product`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          name={`productList.${index}.qty`}
          rules={{
            required: true,
            validate: {
              min: (value: string) => Number(value) > 0
            }
          }}
          defaultValue=''
          render={({ field: { onChange, ...rest } }) => (
            <NumericFormat
              {...rest}
              size='small'
              placeholder='0'
              disabled={!originMasterWarehouse}
              customInput={TextField}
              thousandSeparator=','
              decimalSeparator='.'
              decimalScale={3}
              onValueChange={({ floatValue }) => {
                onChange(floatValue ?? '')
                setValue(`productList.${index}.qtyBaseUnitOfMeasure`, (floatValue ?? 0) * uomConversionValue)
              }}
              error={!!(errors.productList as any)?.[index]?.qty}
              helperText={(errors.productList as any)?.[index]?.qty ? 'This is required' : ''}
            />
          )}
        />
      </TableCell>
      <TableCell style={{ width: 250 }}>
        <Controller
          control={control}
          name={`productList.${index}.uom`}
          rules={{ required: true }}
          defaultValue={null}
          render={({ field: { onChange, value: fieldValue, ...rest } }) => (
            <Autocomplete
              {...rest}
              autoHighlight
              value={fieldValue}
              options={UOMList?.data || []}
              disabled={!originMasterWarehouse}
              getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
              isOptionEqualToValue={(option, value) => option.unitOfMeasureName === value.unitOfMeasureName}
              onChange={(_, value) => {
                onChange(value)
                if (!value) setValue(`productList.${index}.qtyBaseUnitOfMeasure`, '')
                if (value) {
                  setValue(`productList.${index}.qtyBaseUnitOfMeasure`, Number(qty) * (value?.conversionValue ?? 0))
                }
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  placeholder='Pick UOM'
                  fullWidth
                  error={Boolean(get(errors, `productList.${index}.uom`, null))}
                  helperText={get(errors, `productList.${index}.uom`, '') ? 'This is required' : ''}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell align='right' style={{ width: 200 }}>
        {format(qtyBaseUnitOfMeasure || 0)}
      </TableCell>
      <TableCell align='right' style={{ width: 200 }}>
        {baseUnitOfMeasure ?? '-'}
      </TableCell>
    </TableRow>
  )
}

export default EnhancedTableRow
