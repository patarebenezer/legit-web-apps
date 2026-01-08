/* eslint-disable unused-imports/no-unused-vars */
import React from 'react'
import TextField from '@mui/material/TextField'

interface IProps {
  className?: string
  errorText: string
  placeholder: string
  onDesktop?: boolean
  value?: string
  visibility?: boolean
  helperText?: string
  disabled?: boolean
  required?: boolean
  isError?: boolean
  onChange: (val: any) => void
  type?: string
}
export function InputText(props: IProps) {
  const { className, placeholder, onDesktop, value, helperText, disabled, required, isError, onChange, type } = props

  return (
    <>
      <div className='items-center flex-1' style={{ margin: onDesktop ? '0 22px' : '8px 22px', color: '#777676' }}>
        <TextField
          id='standard-basic'
          label={placeholder}
          variant='standard'
          value={value}
          style={{
            width: '100%',
            fontFamily: 'Circular',
            color: '#777676'
          }}
          className={className}
          helperText={helperText}
          disabled={disabled}
          required={required}
          error={isError}
          onChange={onChange}
          type={type}
        />
      </div>
    </>
  )
}

export default InputText
