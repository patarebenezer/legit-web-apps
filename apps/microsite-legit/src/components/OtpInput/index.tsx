/* eslint-disable unused-imports/no-unused-vars */
import React from 'react'
import OtpInput from 'react-otp-input'
import classes from './InputOtp.module.scss'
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
      containerStyle={classNames({ classCustom }, classes.otpContainer)}
      numInputs={inputAmount}
      isInputSecure={isSecured}
      shouldAutoFocus={auto}
      isInputNum={onlyNum}
      value={value}
      onChange={onChange}
    />
  )
}
