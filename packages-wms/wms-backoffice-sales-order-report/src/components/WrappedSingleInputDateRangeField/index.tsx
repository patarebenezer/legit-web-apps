/* React Imports */
import React, { forwardRef } from 'react'

/* Third Party Imports */
import { SingleInputDateRangeField } from '@mui/x-date-pickers-pro/SingleInputDateRangeField'

/* Type Imports */
import type { Dayjs } from 'dayjs'
import type { SingleInputDateRangeFieldProps } from '@mui/x-date-pickers-pro/SingleInputDateRangeField'

type FieldComponent = (<TDate>(
  _props: SingleInputDateRangeFieldProps<TDate> & React.RefAttributes<HTMLInputElement>
) => JSX.Element) & { fieldType?: string }

const WrappedSingleInputDateRangeField: React.ForwardRefRenderFunction<
  HTMLInputElement,
  SingleInputDateRangeFieldProps<Dayjs>
> = (props, ref) => {
  return <SingleInputDateRangeField {...props} ref={ref} />
}

const Component = forwardRef(WrappedSingleInputDateRangeField) as FieldComponent
Component.fieldType = 'single-input'

export default Component
