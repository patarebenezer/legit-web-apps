import { useMemo } from 'react'
import { FormControl, FormHelperText } from '@mui/material'
import { Controller } from 'react-hook-form'

interface IProps {
  name: string
  control: any
  errors?: any
  width?: number
  setValue?: any
}

export function ControlForm(props: IProps) {
  const { name, control, errors, width, setValue } = props
  const renderMain = useMemo(() => {
    return (
      <>
        <FormControl sx={{ width: `${width}px` }} fullWidth>
          <Controller
            name={name}
            control={control}
            defaultValue={''}
            rules={{
              required: 'This is required'
            }}
            render={({ field }) => (
              <>
                <input
                  defaultValue={''}
                  id='files'
                  style={{
                    border: '1px solid #ccc',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    borderRadius: '8px'
                  }}
                  type='file'
                  onChange={e => {
                    field.onChange(e.target.files)
                    setValue
                  }}
                />
              </>
            )}
          />
          {errors && <FormHelperText sx={{ color: 'error.main' }}>{errors.message}</FormHelperText>}
        </FormControl>
      </>
    )
  }, [name, control, errors])

  return renderMain
}

export default ControlForm
