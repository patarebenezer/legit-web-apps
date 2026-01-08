// ** React Imports
import { useState, forwardRef, useMemo } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'

// ** Third Party Imports
import format from 'date-fns/format'
import DatePicker from 'react-datepicker'

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

type DateType = Date | null | undefined

export function DateRangePicker() {
  // ** States
  const [endDateRange, setEndDateRange] = useState<DateType>(null)
  const [startDateRange, setStartDateRange] = useState<DateType>(new Date())

  const handleOnChangeRange = (dates: any) => {
    const [start, end] = dates
    setStartDateRange(start)
    setEndDateRange(end)
  }

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = format(props.start, 'MM/dd/yyyy')
    const endDate = props.end !== null ? ` - ${format(props.end, 'MM/dd/yyyy')}` : null

    const value = `${startDate}${endDate !== null ? endDate : ''}`

    return <TextField inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  CustomInput.displayName = 'CustomInput'

  const renderMain = useMemo(() => {
    return (
      <>
        <Box>
          <DatePicker
            selectsRange
            monthsShown={2}
            endDate={endDateRange}
            selected={startDateRange}
            startDate={startDateRange}
            shouldCloseOnSelect={false}
            id='date-range-picker-months'
            onChange={handleOnChangeRange}
            customInput={
              <CustomInput
                label='Multiple Months'
                end={endDateRange as Date | number}
                start={startDateRange as Date | number}
              />
            }
          />
        </Box>
      </>
    )
  }, [CustomInput, endDateRange, startDateRange])

  return renderMain
}
