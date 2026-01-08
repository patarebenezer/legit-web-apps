/* React Imports */
import React, { useEffect, useMemo } from 'react'

/* MUI Imports */
import { TableRow, TableCell, TextField, Autocomplete } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { Controller, useFormContext } from 'react-hook-form'
import { useGetAddRecommendation } from 'src/hooks'
import { numericFormatter, NumericFormat } from 'react-number-format'
import numbro from 'numbro'

/* Type Imports */
import { IProductListOutlet, IProductListOutletRecom, TListDataAddRecomm, TApiListAddRecom } from 'src/types'
import type { NumericFormatProps } from 'react-number-format'

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { thousandSeparator: ',', decimalScale: 3, ...(configs || {}) })

interface IProps {
  selectedItem: IProductListOutlet
  key: string
  indexParent: number
  setTotalPicked: any
  transferReqId: string
  selectedProductInvIds: string[]
}

interface IFormValues {
  totalPicked: number
  productList: Array<
    IProductListOutletRecom & {
      qty: string | number
      isAddItem: boolean
      uomSelected?: TApiListAddRecom | null
      expDateSelected?: TListDataAddRecomm | null
    }
  >
}

const FormProduct: React.FC<IProps> = props => {
  /** Params */
  const { selectedItem, indexParent, key, setTotalPicked, transferReqId, selectedProductInvIds } = props

  /* Stores */
  const {
    getValues,
    formState: { errors },
    watch,
    control,
    setValue
  } = useFormContext<IFormValues>()

  const [productCode, productName, expiredDate, qtyOnHand, isAddItem, unitOfMeasure, uomSelected, qtyInput] = watch([
    `productList.${indexParent}.productCode`,
    `productList.${indexParent}.productName`,
    `productList.${indexParent}.expiredDate`,
    `productList.${indexParent}.qtyOnHand`,
    `productList.${indexParent}.isAddItem`,
    `productList.${indexParent}.unitOfMeasure`,
    `productList.${indexParent}.uomSelected`,
    `productList.${indexParent}.qty`
  ])

  /* Queries */
  const dataListExp = useGetAddRecommendation({
    transferRequestId: transferReqId,
    productId: selectedItem.masterProductId
  })
  const { data: resDataExp, isSuccess: isSuccessListExp } = dataListExp

  /* Side Effects */
  useEffect(() => {
    if (isSuccessListExp) {
      if (!selectedItem.isHasExpiredDate) {
        setValue(`productList.${indexParent}.uomSelected`, resDataExp?.data[0])
        setValue(`productList.${indexParent}.expDateSelected`, resDataExp?.data[0].productInventoryList[0])
      }
    }
  }, [indexParent, isSuccessListExp, resDataExp?.data, selectedItem.isHasExpiredDate, setValue])

  /* Functions */
  const availbaleOptExpDate = useMemo(() => {
    if (isSuccessListExp) {
      return uomSelected?.productInventoryList.filter(
        product => !selectedProductInvIds.includes(product.productInventoryId)
      )
    }
  }, [isSuccessListExp, selectedProductInvIds, uomSelected?.productInventoryList])

  return (
    <TableRow key={key}>
      <TableCell>{productCode}</TableCell>
      <TableCell>{productName}</TableCell>
      <TableCell>
        {isAddItem ? (
          <Controller
            control={control}
            name={`productList.${indexParent}.expDateSelected`}
            defaultValue={null}
            // rules={{ required: isAddItem }}
            render={({ field: { onChange, ...rest } }) => (
              <Autocomplete
                {...rest}
                options={availbaleOptExpDate?.filter(el => el.expiredDate !== '') || []}
                disabled={!Boolean(uomSelected)}
                getOptionLabel={(option: TListDataAddRecomm) =>
                  option.expiredDate ? dayjs(option.expiredDate).format('DD MMM YYYY') : ''
                }
                isOptionEqualToValue={(option, value) => option.productInventoryId === value.productInventoryId}
                onChange={(_, value) => {
                  onChange(value)
                  if (value) {
                    const format = {
                      ...value,
                      isAddItem: true,
                      qty: qtyInput,
                      uomSelected,
                      qtyOnHand: value.qtyOnHand
                    }
                    setValue(`productList.${indexParent}`, format, { shouldValidate: true })
                  }
                }}
                renderInput={params => <TextField {...params} label='Expired Date' placeholder='Enter Expired Date' />}
              />
            )}
          />
        ) : expiredDate ? (
          dayjs(expiredDate).format('DD MMM YYYY')
        ) : (
          '-'
        )}
      </TableCell>
      <TableCell align='center'>{format(qtyOnHand)}</TableCell>
      <TableCell align='center' width={200}>
        <Controller
          control={control}
          name={`productList.${indexParent}.qty` as const}
          defaultValue=''
          rules={{
            max: {
              value: qtyOnHand,
              message: 'This field is not more than QTY SOH'
            }
          }}
          render={({ field: { onChange, ...rest } }) => (
            <NumericFormat
              {...rest}
              fullWidth
              thousandSeparator=','
              allowNegative={false}
              decimalScale={2}
              customInput={TextField}
              size='small'
              error={!!errors?.productList?.[indexParent]?.qty}
              helperText={errors?.productList?.[indexParent]?.qty?.message || ''}
              onValueChange={({ floatValue }) => {
                onChange(floatValue ?? '')
                const totalPicked = getValues('productList').reduce((total, product) => {
                  if (!product.qty) return total
                  return numbro(product.qty || 0)
                    .multiply(product.conversionValue)
                    .add(total)
                    .value()
                }, 0)
                setTotalPicked(totalPicked)
              }}
            />
          )}
        />
      </TableCell>
      <TableCell align='center'>
        {isAddItem ? (
          <Controller
            control={control}
            name={`productList.${indexParent}.uomSelected`}
            defaultValue={null}
            render={({ field: { onChange, ...rest } }) => (
              <Autocomplete
                {...rest}
                options={resDataExp?.data || []}
                getOptionLabel={(option: TApiListAddRecom) => option.unitOfMeasureName || ''}
                isOptionEqualToValue={(option, value) => option.unitOfMeasureName === value.unitOfMeasureName}
                onChange={(_, value) => {
                  onChange(value)
                  setValue(`productList.${indexParent}.expDateSelected`, null)
                }}
                renderInput={params => <TextField {...params} label='UOM' placeholder='Enter UOM Name' />}
              />
            )}
          />
        ) : (
          unitOfMeasure
        )}
      </TableCell>
    </TableRow>
  )
}

export default FormProduct
