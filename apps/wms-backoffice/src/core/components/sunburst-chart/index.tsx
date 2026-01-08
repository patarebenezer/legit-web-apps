// ** Next Import
import dynamic from 'next/dynamic'

// ! To avoid 'Window is not defined' error
const SunburstChart = dynamic(() => import('../SunburstChart'), {
  ssr: false
})

export default SunburstChart
