import React from 'react'
import { IconButton, Input, debounce } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import { Close } from '@mui/icons-material'

interface IProps {
  id: string
  column: MRT_Column<any>
  placeholder?: string
}

export const FilterFieldNumber = (props: IProps) => {
  const { id, placeholder = `Filter by ${id}`, column } = props
  const debounced = debounce(fn => fn(), 500)
  function onChangeHandler(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, column: MRT_Column<any>) {
    const defaultRegex = '[^0-9]*$'
    const value = e.target.value.replace(defaultRegex, '')
    ;(document.getElementById(id) as HTMLInputElement).value = value
    debounced(() => {
      column.setFilterValue(value)
    })
  }
  return (
    <Input
      id={id}
      onChange={e => {
        onChangeHandler(e, column)
      }}
      type='text'
      placeholder={placeholder}
      endAdornment={
        <IconButton
          sx={{ padding: 1 }}
          onClick={() => {
            ;(document.getElementById(id) as HTMLInputElement)!!.value = ''
            column.setFilterValue(undefined)
          }}
        >
          <Close sx={{ color: 'rgba(76, 78, 100, 0.26)', height: '1.6rem', width: '1.6rem' }} />
        </IconButton>
      }
    />
  )
}

interface IProps {
  id: string
  column: MRT_Column<any>
  placeholder?: string
  regex?: RegExp
}

export const FilterFieldRegex = (props: IProps) => {
  const { id, regex, placeholder = `Filter by ${id}`, column } = props
  const debounced = debounce(fn => fn(), 500)
  function onChangeHandler(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, column: MRT_Column<any>) {
    const defaultRegex = ''
    const value = e.target.value.replace(regex ?? defaultRegex, '')
    ;(document.getElementById(id) as HTMLInputElement).value = value
    debounced(() => {
      column.setFilterValue(value)
    })
  }
  return (
    <Input
      id={id}
      onChange={e => {
        onChangeHandler(e, column)
      }}
      type='text'
      placeholder={placeholder}
      endAdornment={
        <IconButton
          sx={{ padding: 1 }}
          onClick={() => {
            ;(document.getElementById(id) as HTMLInputElement).value = ''
            column.setFilterValue(undefined)
          }}
        >
          <Close sx={{ color: 'rgba(76, 78, 100, 0.26)', height: '1.6rem', width: '1.6rem' }} />
        </IconButton>
      }
    />
  )
}
