/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  IconButton,
  Switch,
  Typography
} from '@mui/material'

/* Icon Imports */
import { Close } from '@mui/icons-material'

/* Third Party Imports */
import { Controller, useFieldArray, useForm } from 'react-hook-form'

/* Type Imports */
import type { IProps } from './types'

const AnalyzeForecastFilterDialog: React.FC<IProps> = props => {
  const { defaultValues, fullWidth = true, maxWidth = 'xs', onClose, onSubmit } = props

  /* Hooks */
  const {
    control,
    watch,
    formState: { isDirty },
    handleSubmit
  } = useForm({
    values: {
      options: defaultValues
    }
  })

  const { fields, replace } = useFieldArray({ control, name: 'options' })

  const options = watch('options')

  return (
    <Dialog {...props} fullWidth={fullWidth} maxWidth={maxWidth} onClose={onClose}>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider',
          mb: 5
        }}
      >
        <Typography variant='h6'>Filter</Typography>
        <IconButton onClick={e => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <FormGroup>
          <FormControlLabel
            label='Show All'
            checked={options?.every(option => option.checked) ?? false}
            control={
              <Switch
                onChange={e => {
                  replace(
                    options?.map(option => ({
                      ...option,
                      checked: e.target.checked
                    })) ?? []
                  )
                }}
              />
            }
          />
          {fields.map((field, index) => (
            <Controller
              key={field.id}
              control={control}
              name={`options.${index}.checked`}
              render={({ field: fieldProps }) => (
                <FormControlLabel {...fieldProps} label={field.label} checked={fieldProps.value} control={<Switch />} />
              )}
            />
          ))}
        </FormGroup>
      </DialogContent>
      <DialogActions>
        <Button
          fullWidth
          disabled={!isDirty}
          variant='outlined'
          onClick={handleSubmit(formValues => onSubmit(formValues.options))}
        >
          Show Filtered List
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AnalyzeForecastFilterDialog
