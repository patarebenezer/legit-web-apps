/* Third Party Imports */
import dayjs from 'dayjs'

const getDates = (date?: string) => {
  const initialDate = dayjs(date)

  return Array.from(new Array(7), (_, index) => {
    return initialDate.add(index, 'days').format('YYYY-MM-DD')
  })
}

export default getDates
