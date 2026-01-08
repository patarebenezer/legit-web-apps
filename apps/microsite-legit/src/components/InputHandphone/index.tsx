/* eslint-disable unused-imports/no-unused-vars */
import React from 'react'
import TextField from '@mui/material/TextField'

interface DOMEvent<T extends EventTarget> extends Event {
  readonly target: T
}

interface IProps {
  className?: string
  placeholder: string
  style?: object
  onDesktop?: boolean
  value?: string
  readOnly?: boolean
  visibility?: boolean
  classNameDiv: string
  helperText?: string
  disabled?: boolean
  required?: boolean
  isError?: boolean
  type: string
  onChange: (val: any) => void
  color?: any
}
export function InputHandphone(props: IProps) {
  const {
    className,
    classNameDiv,
    placeholder,
    onDesktop,
    value,
    helperText,
    disabled,
    required,
    isError,
    onChange,
    type,
    color
  } = props

  return (
    <>
      <div className='items-center flex-1' style={{ margin: onDesktop ? '0 22px' : '8px 22px' }}>
        <div className='flex flex-row'>
          <div className={classNameDiv}>+62</div>
          <TextField
            id='standard-basic'
            label={placeholder}
            variant='standard'
            value={value}
            style={{
              width: '80%',
              fontFamily: 'CircularStd'
            }}
            className={className}
            helperText={helperText}
            disabled={disabled}
            required={required}
            error={isError}
            onChange={onChange}
            type={type}
            color={color}
          />
        </div>
      </div>
    </>
  )
}

export default InputHandphone
