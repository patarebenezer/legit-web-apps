const GetDays = (startDate: string, endDate: string) => {
  if (startDate && endDate && startDate <= endDate) {
    const date1 = new Date(startDate)
    const date2 = new Date(endDate)
    const oneDay = 1000 * 60 * 60 * 24
    const totalDays = Math.round(Math.abs(date2.valueOf() - date1.valueOf()) / oneDay) + 1
    let initialDay = date1.getDay()
    let n = 0
    const arr = []
    if (totalDays >= 7) {
      n = initialDay + 7
    } else if (totalDays < 7) {
      n = initialDay + totalDays
    }
    for (let i = initialDay; i < n; i++) {
      let x = i
      if (i >= 7) {
        x = i - 7
      }
      arr.push(x)
    }
    arr.sort((a, b) => a - b)
    return arr.map(val => {
      let day = {
        id: '',
        name: ''
      }
      switch (val) {
        case 0:
          day = { id: 'SUNDAY', name: 'Sunday' }
          break
        case 1:
          day = { id: 'MONDAY', name: 'Monday' }
          break
        case 2:
          day = { id: 'TUESDAY', name: 'Tuesday' }
          break
        case 3:
          day = { id: 'WEDNESDAY', name: 'Wednesday' }
          break
        case 4:
          day = { id: 'THURSDAY', name: 'Thursday' }
          break
        case 5:
          day = { id: 'FRIDAY', name: 'Friday' }
          break
        case 6:
          day = { id: 'SATURDAY', name: 'Saturday' }
          break
        default:
      }
      return day
    })
  } else {
    return []
  }
}

export default GetDays
