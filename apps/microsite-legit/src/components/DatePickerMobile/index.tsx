import React, { useState } from 'react'
import DatePicker from 'react-mobile-datepicker'
import { isEmpty, toString } from 'lodash'
import dayjs from 'dayjs'
import clsx from 'clsx'
import { IconButton, InputAdornment } from '@mui/material'
import EventIcon from '@mui/icons-material/Event'

const DatePickerMobile = ({ label, required, disabled, value, classCustom, onChange, min, lang, ...props }: any) => {
  const [openDatePicker, setOpenDatePicker] = useState(false)

  const dateConfig = {
    date: {
      format: 'DD',
      caption: 'Tgl',
      step: 1
    },
    month: {
      // format: (value: any) => monthMap[value.getMonth() + 1],
      caption: 'Bln',
      step: 1
    },
    year: {
      format: 'YYYY',
      caption: 'Thn',
      step: 1
    }
  }

  const handleClickDatePicker = () => {
    setOpenDatePicker(true)
  }

  const handleCancelDatePicker = () => {
    setOpenDatePicker(false)
  }

  const handleSelectDatePicker = (value: any) => {
    if (onChange) onChange(value)
    // setLocalValue(value);
    setOpenDatePicker(false)
  }
  console.log('size(value),', toString(value).length)
  return (
    <div className='mx-5 border-b-2 bottom-1'>
      {label && value !== '' ? (
        <div className='mb-2 text-xs md:text-sm'>
          <label style={{ color: 'rgba(12, 1, 1, 0.8)' }}>{label}</label>
          {required && <span> *</span>}
        </div>
      ) : null}
      <div
        className={clsx(
          'w-full h-9  flex items-center bg-white text-black text-left text-sm md:text-base rounded-md focus:outline-none',
          classCustom,
          {
            'cursor-pointer': !disabled,
            'disabled-input-custom': disabled
          }
        )}
        onClick={!disabled ? handleClickDatePicker : undefined}
      >
        <span
          className={clsx('flex-1 text-lg', {
            'text-[#777676]': toString(value).length === 0,
            'text-black': toString(value).length > 10
          })}
        >
          {value === '' ? label : dayjs(value).format('DD/MM/YYYY')}
          {isEmpty(value)}
        </span>
        <InputAdornment position='end'>
          <IconButton edge='end' onClick={!disabled ? handleClickDatePicker : undefined}>
            <EventIcon />
          </IconButton>
        </InputAdornment>
      </div>
      <DatePicker
        theme={'ios'}
        headerFormat={'DD/MM/YYYY'}
        min={min === undefined ? new Date(1900, 0, 1) : min}
        showCaption={true}
        dateConfig={dateConfig}
        confirmText={lang === 'en' ? 'Choice' : 'Pilih'}
        cancelText={lang === 'en' ? 'Back' : 'Kembali'}
        value={value === '' ? new Date() : value}
        isOpen={openDatePicker}
        onSelect={handleSelectDatePicker}
        onCancel={handleCancelDatePicker}
        {...props}
      />
    </div>
  )
}

export default DatePickerMobile
