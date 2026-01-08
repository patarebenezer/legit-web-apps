/* Third Party Imports */
import 'dayjs/locale/id'
import dayjs from 'dayjs'
import weekday from 'dayjs/plugin/weekday'

dayjs.extend(weekday)

const getPeriod = (date?: string) => {
  /* To set first day of week as monday */
  const localizedDayjs = dayjs(date).locale('id')
  let firstDateOfPeriod = null
  let lastDateOfPeriod = null
  let totalWeeksInPeriod = 4
  const monday = 1 // 0 (Sunday) - 6 (Saturday)
  const firstDateOfMonth = dayjs(date).startOf('month')

  /* Get first day of period */
  if (firstDateOfMonth.day() === monday) {
    firstDateOfPeriod = firstDateOfMonth
  } else {
    let firstMondayOfMonth = localizedDayjs.startOf('month').weekday(7)
    if (localizedDayjs.isBefore(firstMondayOfMonth)) {
      const firstDateOfPreviousMonth = localizedDayjs.subtract(1, 'month').startOf('month')
      if (firstDateOfPreviousMonth.day() === monday) {
        firstMondayOfMonth = firstDateOfPreviousMonth
      } else {
        firstMondayOfMonth = firstDateOfPreviousMonth.weekday(7)
      }
    }
    firstDateOfPeriod = firstMondayOfMonth
  }

  lastDateOfPeriod = firstDateOfPeriod.add(4, 'weeks').subtract(1, 'day')
  const isInSameMonth = firstDateOfPeriod.isSame(lastDateOfPeriod, 'month')
  const isLastDayOfMonth = lastDateOfPeriod.isSame(firstDateOfPeriod.endOf('month'), 'date')
  /* Check if the period has 5 weeks */
  if (isInSameMonth && !isLastDayOfMonth) {
    totalWeeksInPeriod = 5
    lastDateOfPeriod = lastDateOfPeriod.add(1, 'week')
  }

  return {
    firstDateOfPeriod: firstDateOfPeriod.format('YYYY-MM-DD'),
    lastDateOfPeriod: lastDateOfPeriod.format('YYYY-MM-DD'),
    totalWeeksInPeriod
  }
}

export default getPeriod
