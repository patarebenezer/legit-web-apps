/* React Imports */
import React from 'react'

/* MUI Imports */
import { Typography, TableBody, TableCell, TextField, Autocomplete, IconButton } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'

/* Custom Package Imports */
import { useGetListReason } from 'src/hooks'

/* Third Party Imports */
import { useFormContext, Controller, useFieldArray } from 'react-hook-form'
import { get } from 'lodash'
import { NumericFormat } from 'react-number-format'
import dayjs from 'dayjs'
import { Webcam } from 'src/components'
import { srcToFile } from 'src/utils'

/* Type Imports */
import { IFormEdit } from 'src/types'

type IProps = {
  indexParent: number
  indexChild: number
  key: string
  totalLenghtTvmo: number
  totalFieldsForm: number
  removeForm: (idx: number) => void
  isMaintainExpiredDate: boolean
}

const FormMultiple: React.FC<IProps> = props => {
  /* Params */
  const { indexParent, key, indexChild, totalLenghtTvmo, removeForm, totalFieldsForm, isMaintainExpiredDate } = props

  /* Queries */
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  /* Stores */
  const {
    watch,
    control,
    setValue,
    formState: { errors }
  } = useFormContext<IFormEdit>()

  const {
    fields: fieldsDoc,
    append: appendDoc,
    remove: removeDoc
  } = useFieldArray({
    control,
    name: `items.${indexParent}.itemsInvestigate.${indexChild}.documents`,
    rules: { required: watch(`items.${indexParent}.itemsInvestigate.${indexChild}.reason`)?.module === 'TVMO' }
  })

  const [inventoriesExpDate] = watch([`items.${indexParent}.inventoriesExpDate`])

  /** Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `TransferInvestigate_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    appendDoc({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
  }

  /* Render Functions */
  return (
    <TableBody key={key}>
      {totalLenghtTvmo > 0 ? (
        <TableCell width={200}>
          {watch(`items.${indexParent}.itemsInvestigate.${indexChild}.reason`)?.module === 'TVMO' ? (
            <>
              <Webcam
                imageSrcs={fieldsDoc.length ? fieldsDoc.map(field => field.src) : []}
                onCapture={handlePhotoCapture}
                onDelete={idxx => removeDoc(idxx)}
                multiple={false}
              />
              {errors.items?.[indexParent]?.itemsInvestigate?.[indexChild]?.documents ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </>
          ) : (
            <>-</>
          )}
        </TableCell>
      ) : null}

      <TableCell style={{ width: 225 }}>
        <Controller
          control={control}
          name={`items.${indexParent}.itemsInvestigate.${indexChild}.qty`}
          rules={{
            required: true,
            validate: {
              min: (value: string) => Number(value) > 0
            }
          }}
          render={({ field: { onChange, ...rest } }) => (
            <NumericFormat
              {...rest}
              fullWidth
              size='small'
              className='form-control'
              label='Qty'
              customInput={TextField}
              thousandSeparator=','
              allowNegative={false}
              decimalScale={4}
              onValueChange={({ floatValue }) => {
                onChange(floatValue)
              }}
              error={Boolean(get(errors, `items.${indexParent}.itemsInvestigate.${indexChild}.qty`, null))}
            />
          )}
        />
      </TableCell>
      <TableCell>
        <Controller
          control={control}
          name={`items.${indexParent}.itemsInvestigate.${indexChild}.reason`}
          rules={{
            required: true
          }}
          defaultValue={null}
          render={({ field: { onChange, ...rest } }) => (
            <Autocomplete
              {...rest}
              options={reasonList?.reasons || []}
              getOptionLabel={option => (option ? `${option.code} ${option.name}` : '')}
              isOptionEqualToValue={(option, value) => option.code === value.code}
              onChange={(_, value) => {
                onChange(value)
                if (value?.module === 'TVMO') {
                  setValue(`items.${indexParent}.itemsInvestigate.${indexChild}.isReasonMo`, true)
                }
              }}
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  label='Reason'
                  fullWidth
                  error={Boolean(get(errors, `items.${indexParent}.itemsInvestigate.${indexChild}.reason`, null))}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell>
        <Controller
          control={control}
          name={`items.${indexParent}.itemsInvestigate.${indexChild}.inventories`}
          rules={{
            required:
              inventoriesExpDate.filter((el: any) => el.expiredDate !== null).length > 0 && isMaintainExpiredDate
          }}
          defaultValue={null}
          render={({ field: { onChange, ...rest } }) => (
            <Autocomplete
              {...rest}
              options={inventoriesExpDate.filter((el: any) => el.expiredDate !== null) || []}
              getOptionLabel={option => (option ? `${dayjs(option.expiredDate).format('DD MMM YYYY')} ` : '')}
              isOptionEqualToValue={(option, value) => option.transferInInventoryId === value.transferInInventoryId}
              onChange={(_, value) => {
                onChange(value)
              }}
              disabled={
                inventoriesExpDate.filter((el: any) => el.expiredDate !== null).length === 0 || !isMaintainExpiredDate
              }
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  label='Exp Date'
                  fullWidth
                  error={Boolean(get(errors, `items.${indexParent}.itemsInvestigate.${indexChild}.inventories`, null))}
                />
              )}
            />
          )}
        />
      </TableCell>
      <TableCell>
        <Controller
          control={control}
          name={`items.${indexParent}.itemsInvestigate.${indexChild}.notes`}
          defaultValue=''
          render={({ field: { onChange, ...rest } }) => (
            <TextField
              {...rest}
              size='small'
              label='Notes'
              fullWidth
              onChange={onChange}
              error={Boolean(get(errors, `items.${indexParent}.itemsInvestigate.${indexChild}.notes`, null))}
            />
          )}
        />
      </TableCell>
      {totalFieldsForm > 1 && (
        <TableCell>
          <IconButton
            size='small'
            sx={{ ml: 3 }}
            color='error'
            onClick={() => {
              removeForm(indexChild)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </TableCell>
      )}
    </TableBody>
  )
}

export default FormMultiple
