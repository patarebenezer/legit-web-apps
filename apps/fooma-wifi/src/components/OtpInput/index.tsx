import React from 'react'
import OtpInput from 'react-otp-input'
import classNames from 'classnames'

interface IProps {
  classCustom: string
  inputAmount?: number
  isSecured?: boolean
  onlyNum: boolean
  auto: boolean
  value: string
  onChange: (val: string) => void
}

export default function InputOtp({
  classCustom,
  inputAmount = 4,
  isSecured,
  onlyNum,
  auto,
  value,
  onChange,
  ...props
}: IProps) {
  return (
    <OtpInput
      {...props}
      containerStyle={classNames({ classCustom }, 'flex justify-between')}
      numInputs={inputAmount}
      shouldAutoFocus={auto}
      inputType='tel'
      value={value}
      onChange={onChange}
      inputStyle={{
        width: '56px',
        height: '56px',
        border: '2px solid #2f3550',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#2f3550',
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: '48px'
      }}
      renderSeparator={<span> </span>}
      renderInput={props => <input {...props} />}
    />
  )
}
