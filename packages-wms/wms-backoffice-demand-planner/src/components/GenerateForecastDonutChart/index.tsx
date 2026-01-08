/* React Imports */
import React, { useMemo } from 'react'

/* Third Party Imports */
import { numericFormatter } from 'react-number-format'
import ReactApexcharts from 'wms-backoffice/src/core/components/react-apexcharts'

/* Type Imports */
import { ApexOptions } from 'apexcharts'

interface IProps {
  data: Array<{ branchName: string; adjustForecast: number; percentage: number }>
}

const GenerateForecastDonutChart: React.FC<IProps> = props => {
  const { data } = props

  const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 1, thousandSeparator: '.' })

  const options: ApexOptions = useMemo(
    () => ({
      legend: {
        show: true,
        position: 'right',
        width: 400
      },
      dataLabels: {
        enabled: true,
        formatter(val: number) {
          return `${format(val)}%`
        }
      },
      stroke: { width: 0 },
      labels: data.map(el => `${el.branchName}`),
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              height: 380
            },
            legend: {
              position: 'bottom'
            }
          }
        },
        {
          breakpoint: 576,
          options: {
            chart: {
              height: 320
            },
            plotOptions: {
              pie: {
                donut: {
                  labels: {
                    show: true,
                    name: {
                      fontSize: '1.5rem'
                    },
                    value: {
                      fontSize: '1rem'
                    },
                    total: {
                      fontSize: '1.5rem'
                    }
                  }
                }
              }
            }
          }
        }
      ],
      plotOptions: {
        pie: {
          customScale: 1
        }
      }
    }),
    [data]
  )

  const series = useMemo(() => {
    return data?.map(el => el.percentage)
  }, [data])

  return <ReactApexcharts options={options} series={series} type='donut' height={350} />
}

export default GenerateForecastDonutChart
