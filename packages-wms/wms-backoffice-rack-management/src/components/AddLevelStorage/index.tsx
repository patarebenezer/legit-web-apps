/* React Imports */
import React, { useCallback, useEffect } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, Button, TextField, IconButton, Box, InputAdornment } from '@mui/material'
import { DeleteOutline, AddOutlined } from '@mui/icons-material'

/** Third Party Imports */
import { useFormContext, useFieldArray, Controller } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

/** Types Imports */
import { IForm } from 'src/types'

type TProps = {
  onToggleCancel: () => void
  index: number
  isStorageAdd: boolean
}

const AddLevelStorage: React.FC<TProps> = props => {
  /** Params */
  const { onToggleCancel, index, isStorageAdd } = props

  /** Stores */
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue
  } = useFormContext<IForm>()

  const { prepend } = useFieldArray({
    name: `rackList.${index}.levelList`,
    control
  })

  const {
    append: appendParent,
    remove: removeParent,
    fields: fieldsParent
  } = useFieldArray({
    name: `levelListParent`,
    control
  })

  /** Side Effects */
  useEffect(() => {
    if (isStorageAdd) {
      setValue('levelListParent', [{ capacity: null, levelName: '', rackNumber: '', rackId: '' }])
    }
  }, [isStorageAdd, setValue])

  /** Functions */
  const appendList = useCallback(() => {
    appendParent({
      levelName: '',
      capacity: null,
      rackNumber: '',
      rackId: ''
    })
  }, [appendParent])

  const removeList = useCallback(
    (indexChild: number) => {
      removeParent(indexChild)
    },
    [removeParent]
  )

  const onSubmitHandle = useCallback(
    (data: IForm) => {
      prepend(data.levelListParent)
      onToggleCancel()
    },
    [prepend, onToggleCancel]
  )

  return (
    <Card>
      <CardHeader title='Add Level Storage' />
      <CardContent>
        <Box
          sx={{
            border: '2px solid rgba(76, 78, 100, 0.22)',
            borderRadius: '10px',
            p: 5
          }}
        >
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
            {fieldsParent?.map((el, idx) => (
              <React.Fragment key={el.id}>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name={`levelListParent.${idx}.levelName`}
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
                        fullWidth
                        label='Input Level Name'
                        onChange={onChange}
                        error={Boolean(errors.levelListParent?.[idx]?.levelName)}
                        helperText={errors.levelListParent?.[idx]?.levelName?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={5}>
                  <Controller
                    control={control}
                    name={`levelListParent.${idx}.capacity`}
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
                        className='form-control'
                        customInput={TextField}
                        thousandSeparator=','
                        label='Input Capacity'
                        allowNegative={false}
                        decimalScale={2}
                        onValueChange={({ floatValue }) => {
                          onChange(floatValue)
                        }}
                        error={Boolean(errors.levelListParent?.[idx]?.capacity)}
                        helperText={errors.levelListParent?.[idx]?.capacity?.message}
                        InputProps={{
                          startAdornment: <InputAdornment position='start'>Kg </InputAdornment>
                        }}
                      />
                    )}
                  />
                </Grid>
                {fieldsParent.length > 1 && (
                  <Grid item xs={12} md={1} margin='auto'>
                    <IconButton onClick={() => removeList(idx)}>
                      <DeleteOutline />
                    </IconButton>
                  </Grid>
                )}
              </React.Fragment>
            ))}
          </Grid>
        </Box>
        <Grid item xs={12} md={12}>
          <Button
            fullWidth
            variant='outlined'
            color='secondary'
            startIcon={<AddOutlined />}
            sx={{ my: 3 }}
            onClick={appendList}
          >
            Add More Level
          </Button>
        </Grid>
        <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
          <Grid item>
            <Button size='large' variant='outlined' onClick={onToggleCancel}>
              Cancel
            </Button>
          </Grid>
          <Grid item>
            <Button size='large' variant='contained' onClick={handleSubmit(onSubmitHandle)}>
              Save
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default AddLevelStorage
