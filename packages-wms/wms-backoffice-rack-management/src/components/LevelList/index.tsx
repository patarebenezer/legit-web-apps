/** React Imports */
import React from 'react'

/** Mui Imports */
import { TableCell, TableRow, TextField, Typography, Box, IconButton } from '@mui/material'
import { PrintOutlined, DeleteOutline } from '@mui/icons-material'

/** Third Imports */
import { Controller, useFormContext } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { get } from 'lodash'

/** Types Imports */
import { IForm } from 'src/types'

interface IProps {
  key: string
  parentIndex: number
  childIndex: number
  removeParent: (_index: number) => void
  totalData: number
}

const LevelList = (props: IProps) => {
  /** Params */
  const { key, parentIndex, childIndex, removeParent, totalData } = props

  /** Stores */
  const {
    control,
    formState: { errors }
  } = useFormContext<IForm>()

  /* Functions */

  return (
    <React.Fragment>
      <TableRow key={key}>
        <TableCell>
          <Controller
            control={control}
            name={`rackList.${parentIndex}.levelList.${childIndex}.levelName`}
            defaultValue={''}
            rules={{
              required: {
                value: true,
                message: 'This Is Required'
              }
            }}
            render={({ field: { onChange, value, ...rest } }) => (
              <TextField
                {...rest}
                value={value}
                size='small'
                fullWidth
                onChange={onChange}
                error={Boolean(get(errors, `rackList.${parentIndex}.levelList.${childIndex}.levelName`, null))}
              />
            )}
          />
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            name={`rackList.${parentIndex}.levelList.${childIndex}.capacity`}
            defaultValue={null}
            rules={{
              required: {
                value: true,
                message: 'This Is Required'
              }
            }}
            render={({ field: { onChange, ...rest } }) => (
              <NumericFormat
                {...rest}
                fullWidth
                size='small'
                className='form-control'
                customInput={TextField}
                thousandSeparator=','
                allowNegative={false}
                decimalScale={2}
                onValueChange={({ floatValue }) => {
                  onChange(floatValue)
                }}
                error={Boolean(errors.rackList?.[parentIndex]?.levelList?.[childIndex]?.capacity)}
                helperText={errors.rackList?.[parentIndex]?.levelList?.[childIndex]?.capacity?.message}
              />
            )}
          />
        </TableCell>

        <TableCell>
          <Typography>{childIndex + 1}</Typography>
        </TableCell>
        <TableCell>
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3, alignItems: 'center', justifyItems: 'center' }}>
            <IconButton disabled>
              <PrintOutlined />
            </IconButton>
            {totalData > 1 && (
              <IconButton onClick={() => removeParent(childIndex)}>
                <DeleteOutline />
              </IconButton>
            )}
          </Box>
        </TableCell>
      </TableRow>
    </React.Fragment>
  )
}

export default LevelList
