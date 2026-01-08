export const getRangeDays = (startDate: Date, endDate: Date) => {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const days: string[] = []

  if (endDate.getTime() - startDate.getTime() >= 7 * 24 * 60 * 60 * 1000) {
    return dayNames
  }

  const currentDate = new Date(startDate)

  while (currentDate <= endDate) {
    const dayName = dayNames[currentDate.getDay()]
    if (!days.includes(dayName)) {
      days.push(dayName)
    }

    currentDate.setDate(currentDate.getDate() + 1)
  }

  return days
}
