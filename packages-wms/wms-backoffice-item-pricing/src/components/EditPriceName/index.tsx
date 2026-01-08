/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Typography, IconButton, TextField } from '@mui/material'
import { EditOutlined, Save, Delete } from '@mui/icons-material'

/* Third Party Imports */
import { useFormContext, Controller } from 'react-hook-form'
import { get } from 'lodash'

/** Types Imports */

import { TForm } from 'src/types'
type TProps = {
  parentIndex: number
}
const EditPriceName: React.FC<TProps> = props => {
  /** Params */
  const { parentIndex } = props

  /** States */
  const [isEditable, setIsEditable] = useState<boolean>(false)

  /** Stores */
  const {
    watch,
    control,
    formState: { errors },
    handleSubmit,
    setValue
  } = useFormContext<TForm>()

  return (
    <>
      {isEditable ? (
        <React.Fragment>
          <Controller
            control={control}
            name={`groupPriceList.${parentIndex}.name`}
            defaultValue={watch(`groupPriceList.${parentIndex}.name`)}
            rules={{ required: { value: true, message: 'This Fields Is Required' } }}
            render={({ field: { onChange, ...rest } }) => (
              <TextField
                {...rest}
                size='small'
                fullWidth
                onChange={onChange}
                error={Boolean(get(errors, `groupPriceList.${parentIndex}.name`, null))}
                helperText={errors?.groupPriceList?.[parentIndex]?.name?.message}
              />
            )}
          />
          <IconButton onClick={handleSubmit(() => setIsEditable(false))}>
            <Save />
          </IconButton>
          <IconButton
            onClick={() => {
              setValue(`groupPriceList.${parentIndex}.name`, '')
            }}
          >
            <Delete />
          </IconButton>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography fontWeight='600'>{watch(`groupPriceList.${parentIndex}.name`)}</Typography>
          <IconButton onClick={() => setIsEditable(true)}>
            <EditOutlined />
          </IconButton>
        </React.Fragment>
      )}
    </>
  )
}

export default EditPriceName
