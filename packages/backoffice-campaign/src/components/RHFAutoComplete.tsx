import {
  Autocomplete,
  TextField,
  AutocompleteChangeReason,
  FilterOptionsState,
  AutocompleteChangeDetails
} from '@mui/material'

import { Controller, Control, FieldValues, Path } from 'react-hook-form'

interface ControllerProps<TField extends FieldValues> {
  control: Control<TField>
  name: Path<TField>
}

type RHFAutoCompleteProps<TField extends FieldValues> = ControllerProps<TField> & {
  disabled: boolean
  options: any[]
  value: any[]
  filterOptions: ((_options: any[], _state: FilterOptionsState<any>) => any[]) | undefined
  getOptionLabel: ((_option: any) => string) | undefined
  onChange:
    | ((
        _evt: React.SyntheticEvent<Element, Event>,
        _v: any[],
        _reason: AutocompleteChangeReason,
        _details?: AutocompleteChangeDetails<any> | undefined
      ) => void)
    | undefined
  placeholder: string
  label: string
}

const RHFAutoComplete = <TField extends FieldValues>(props: RHFAutoCompleteProps<TField>) => {
  const { name, control, disabled, options, value, filterOptions, getOptionLabel, onChange, placeholder, label } = props

  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: 'this is required' }}
      render={({ fieldState: { error } }) => {
        return (
          <>
            <Autocomplete
              disabled={disabled}
              options={options || []}
              value={value}
              filterOptions={filterOptions}
              getOptionLabel={getOptionLabel}
              onChange={onChange}
              filterSelectedOptions
              multiple
              disablePortal
              fullWidth
              renderInput={params => (
                <TextField
                  {...params}
                  size='small'
                  InputLabelProps={{ shrink: true }}
                  color='error'
                  error={Boolean(error?.message)}
                  helperText={error?.message || ''}
                  placeholder={placeholder}
                  label={label}
                />
              )}
            />
          </>
        )
      }}
    />
  )
}

export default RHFAutoComplete
