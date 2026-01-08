/* Third Party Imports */
import dayjs from 'dayjs'
import { getDates } from 'src/utils'

type IParams = {
  date?: string
  firstDateOfPeriod: string
  totalWeeksInPeriod: number
}

type IReturnType = Array<{
  name: string
  dates: string[]
  isPassed: boolean
}>

const getWeeks = (params: IParams): IReturnType => {
  const { date, firstDateOfPeriod, totalWeeksInPeriod } = params

  const initialDate = dayjs(date)

  return Array.from(new Array(totalWeeksInPeriod)).reduce((total, _, index) => {
    const previousDates = total[total.length - 1]?.dates ?? []
    const previousLastDate = previousDates[previousDates.length - 1]
    const startDate = previousLastDate ? dayjs(previousLastDate).add(1, 'day').format('YYYY-MM-DD') : firstDateOfPeriod
    const dates = getDates(startDate)

    return [
      ...total,
      {
        name: `Week ${index + 1}`,
        dates,
        isPassed: initialDate.isAfter(dates[dates.length - 1])
      }
    ]
  }, [])
}

export default getWeeks
