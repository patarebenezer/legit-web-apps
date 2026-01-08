/* Third Party Imports */
import { numericFormatter } from 'react-number-format'

const formatNumber = (value: number) => {
  return numericFormatter(value.toString(), { decimalScale: 2, decimalSeparator: '.', thousandSeparator: ',' })
}

export default formatNumber
