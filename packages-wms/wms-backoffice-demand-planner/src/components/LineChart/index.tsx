/* React Imports */
import React, { useState, useMemo, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Box, CircularProgress, FormControlLabel, FormGroup, Stack, Switch, Typography } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import ReactApexcharts from 'wms-backoffice/src/core/components/react-apexcharts'
import { numericFormatter } from 'react-number-format'
import { getPeriod, getWeeks } from 'src/utils'
import {
  useGetListActualSales,
  useGetListActualRawMaterialSales,
  useGetListDataForecastResult,
  useGetListDataRawMaterialForecastResult,
  useGetPromotion
} from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'
import type { ApexOptions } from 'apexcharts'
import type {
  IApiGetListActualRawMaterialSalesResponse,
  IApiGetListActualSalesResponse,
  IApiGetMenuForecastResultResponse,
  IApiGetRawMaterialForecastResultResponse
} from 'src/types'

const LineChart: React.FC<IProps> = props => {
  const {
    showLegend = true,
    showActualLines = true,
    showAdjustmentLines = true,
    showForecastLines = true,
    showPromotions,
    filter,
    promotions,
    dataType = 'actual-sales'
  } = props

  /* States */
  const [colors, setColors] = useState<typeof import('@mui/material/colors') | null>(null)
  const [isActualLineVisible, setIsActualLineVisible] = useState(showActualLines)
  const [isAdjustmentLineVisible, setIsAdjustmentLineVisible] = useState(showAdjustmentLines)
  const [isForecastLineVisible, setIsForecastLineVisible] = useState(showForecastLines)
  const [promotionList, setPromotionList] = useState<any[]>([])

  /* Mutations */
  const {
    mutateAsync: getPromotionList,
    isLoading: isFetchingPromotionList,
    reset: resetPromotionList
  } = useGetPromotion()

  /* Queries */
  const { data: actualSales, isLoading: isLoadingActualSales } = useGetListActualSales(filter)
  const { data: actualRawMaterialSales, isLoading: isLoadingActualRawMaterialSales } =
    useGetListActualRawMaterialSales(filter)
  const tempPeriod = getPeriod(filter?.period)
  const { data: menuForecastResult, isLoading: isLoadingAdjustmentSales } = useGetListDataForecastResult({
    startWeekDate: dayjs(tempPeriod.firstDateOfPeriod).startOf('month').format('YYYY-MM-DD'),
    endWeekDate: dayjs(tempPeriod.firstDateOfPeriod).endOf('month').format('YYYY-MM-DD')
  })
  const { data: rawMaterialForecastResult, isLoading: isLoadingAdjustmentRawMaterialSales } =
    useGetListDataRawMaterialForecastResult({
      startWeekDate: dayjs(tempPeriod.firstDateOfPeriod).startOf('month').format('YYYY-MM-DD'),
      endWeekDate: dayjs(tempPeriod.firstDateOfPeriod).endOf('month').format('YYYY-MM-DD')
    })

  /* Variables */
  const isLoading =
    (dataType === 'actual-sales' && (isLoadingActualSales || isLoadingAdjustmentSales)) ||
    (dataType === 'actual-raw-material-sales' &&
      (isLoadingActualRawMaterialSales || isLoadingAdjustmentRawMaterialSales)) ||
    (showPromotions && isFetchingPromotionList)

  const period = useMemo(() => {
    return getPeriod(filter?.period)
  }, [filter?.period])

  const weeks = useMemo(() => {
    return getWeeks(period)
  }, [period])

  const categories = useMemo(() => {
    return weeks.reduce((total, week) => [...total, ...week.dates], [] as string[])
  }, [weeks])

  /* Functions */
  const formatActualSales = useCallback(
    (props: { sales?: IApiGetListActualSalesResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.sales || !props.weekList) return []

      return props.weekList.reduce((total, week) => {
        const values = week.dates.map(date => {
          if (dayjs(date).isAfter(dayjs())) return null
          const targetData = props.sales?.data.find(sales => sales.name === week.name.toLowerCase())
          return targetData ? Math.trunc(targetData.value) : 0
        })
        return [...total, ...values]
      }, [] as (number | null)[])
    },
    []
  )

  const formatActualRawMaterialSales = useCallback(
    (props: { sales?: IApiGetListActualRawMaterialSalesResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.sales || !props.weekList) return []

      return props.weekList.reduce((total, week) => {
        const values = week.dates.map(date => {
          if (dayjs(date).isAfter(dayjs())) return null
          const targetData = props.sales?.data.find(sales => sales.name === week.name.toLowerCase())
          return targetData ? Math.trunc(targetData.value) : 0
        })
        return [...total, ...values]
      }, [] as (number | null)[])
    },
    []
  )

  const formatAdjustedValues = useCallback(
    (props: { adjustmentValues?: IApiGetMenuForecastResultResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.adjustmentValues || !props.weekList) return []

      const result = props.weekList.reduce((total, week) => {
        const values = week.dates.map(() => {
          const targetData = props.adjustmentValues?.data.find(
            value => value.week === week.name.charAt(week.name.length - 1)
          )
          return targetData ? Math.trunc(targetData.adjustedQty) : 0
        })
        return [...total, ...values]
      }, [] as (number | null)[])

      return result
    },
    []
  )

  const formatAdjustedRawMaterialValues = useCallback(
    (props: { adjustmentValues?: IApiGetRawMaterialForecastResultResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.adjustmentValues || !props.weekList) return []

      return props.weekList.reduce((total, week) => {
        const values = week.dates.map(() => {
          const targetData = props.adjustmentValues?.data.find(
            value => value.week === week.name.charAt(week.name.length - 1)
          )
          return targetData ? Math.trunc(targetData.adjustedQty) : 0
        })
        return [...total, ...values]
      }, [] as (number | null)[])
    },
    []
  )

  const formatForecastValues = useCallback(
    (props: { forecastValues?: IApiGetMenuForecastResultResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.forecastValues || !props.weekList) return []

      return props.weekList.reduce((total, week) => {
        const values = week.dates.map(() => {
          const targetData = props.forecastValues?.data.find(
            value => value.week === week.name.charAt(week.name.length - 1)
          )
          return targetData ? Math.trunc(targetData.forecastQty) : 0
        })
        return [...total, ...values]
      }, [] as number[])
    },
    []
  )

  const formatForecastRawMaterialValues = useCallback(
    (props: { forecastValues?: IApiGetRawMaterialForecastResultResponse; weekList: ReturnType<typeof getWeeks> }) => {
      if (!props.forecastValues || !props.weekList) return []

      return props.weekList.reduce((total, week) => {
        const values = week.dates.map(() => {
          const targetData = props.forecastValues?.data.find(
            value => value.week === week.name.charAt(week.name.length - 1)
          )
          return targetData ? Math.trunc(targetData.forecastQty) : 0
        })
        return [...total, ...values]
      }, [] as number[])
    },
    []
  )

  const formatAnnotations = useCallback(
    (selectedPeriod: typeof period, annotations: typeof promotions, colorList: typeof colors) => {
      if (!colorList) return []

      const colorNames = Object.keys(colorList)

      const result =
        annotations?.reduce((total, annotation) => {
          if (annotation.isVisible === false) return total

          const color = colorNames[Math.floor(Math.random() * colorNames.length)] as keyof typeof colorList
          return [
            ...total,
            {
              x: dayjs(annotation.startDate).isBefore(selectedPeriod.firstDateOfPeriod)
                ? selectedPeriod.firstDateOfPeriod
                : annotation.startDate,
              x2: dayjs(annotation.endDate).isAfter(selectedPeriod.lastDateOfPeriod)
                ? selectedPeriod.lastDateOfPeriod
                : (annotation.endDate as string | undefined),
              strokeDashArray: 0,
              fillColor: (colorList[color] as any)[500],
              borderColor: (colorList[color] as any)[500],
              label: {
                text: annotation.name,
                orientation: 'horizontal'
              }
            }
          ]
        }, [] as any[]) ?? []

      const annotationForToday =
        dayjs().isBefore(selectedPeriod.firstDateOfPeriod) || dayjs().isAfter(selectedPeriod.lastDateOfPeriod)
          ? []
          : [
              {
                x: dayjs().format('YYYY-MM-DD'),
                x2: undefined,
                strokeDashArray: 0,
                fillColor: '#4ADE80',
                borderColor: '#4ADE80',
                label: {
                  text: 'Today',
                  orientation: 'horizontal'
                }
              }
            ]

      return result.concat(annotationForToday)
    },
    []
  )

  const options: ApexOptions = useMemo(
    () => ({
      tooltip: {
        y: {
          formatter: value => (value == null ? value : numericFormatter(value.toString(), { thousandSeparator: ',' }))
        }
      },
      colors: [
        isActualLineVisible ? '#4ADE80' : 'transparent',
        isAdjustmentLineVisible ? '#EC4899' : 'transparent',
        isForecastLineVisible ? '#38BDF8' : 'transparent'
      ],
      legend: {
        show: false
      },
      // fill: {
      //   type: 'gradient',
      //   gradient: {
      //     type: 'vertical',
      //     colorStops: [
      //       [
      //         {
      //           offset: 0,
      //           opacity: 0.5,
      //           color: '#4ADE80'
      //         },
      //         {
      //           offset: 100,
      //           opacity: 0.1,
      //           color: '#4ADE80'
      //         }
      //       ]
      //     ]
      //   }
      // },
      chart: {
        id: 'demand-planner-chart',
        type: 'line'
      },
      stroke: {
        curve: 'smooth'
      },
      xaxis: {
        tickPlacement: 'between',
        type: 'category',
        categories,
        ...((actualSales || actualRawMaterialSales) && isActualLineVisible
          ? {
              group: {
                style: {
                  fontSize: '10px',
                  fontWeight: 700
                },
                groups: weeks.map(week => ({ title: week.name, cols: week.dates.length }))
              }
            }
          : {}),
        labels: {
          formatter: val => (val ? dayjs(val).format('D') : '')
        }
      },
      annotations: {
        xaxis:
          actualSales || (actualRawMaterialSales && isActualLineVisible && !isLoading)
            ? formatAnnotations(period, promotions ?? promotionList, colors)
            : []
      }
    }),
    [
      formatAnnotations,
      promotionList,
      isLoading,
      period,
      weeks,
      categories,
      promotions,
      actualSales,
      actualRawMaterialSales,
      colors,
      isActualLineVisible,
      isAdjustmentLineVisible,
      isForecastLineVisible
    ]
  )

  const actualSalesSeries = useMemo(() => {
    return [
      {
        name: 'Actual Lines',
        type: 'area',
        data: isActualLineVisible ? formatActualSales({ sales: actualSales, weekList: weeks }) : []
      },
      {
        name: 'Adjustment Lines',
        type: 'line',
        data: isAdjustmentLineVisible
          ? formatAdjustedValues({ adjustmentValues: menuForecastResult, weekList: weeks })
          : []
      },
      {
        name: 'Forecast Lines',
        type: 'line',
        data: isForecastLineVisible ? formatForecastValues({ forecastValues: menuForecastResult, weekList: weeks }) : []
      }
    ]
  }, [
    formatActualSales,
    formatAdjustedValues,
    formatForecastValues,
    actualSales,
    menuForecastResult,
    weeks,
    isActualLineVisible,
    isAdjustmentLineVisible,
    isForecastLineVisible
  ])

  const actualRawMaterialSalesSeries = useMemo(() => {
    return [
      {
        name: 'Actual Lines',
        type: 'area',
        data: isActualLineVisible
          ? formatActualRawMaterialSales({ sales: actualRawMaterialSales, weekList: weeks })
          : []
      },
      {
        name: 'Adjustment Lines',
        type: 'line',
        data: isAdjustmentLineVisible
          ? formatAdjustedRawMaterialValues({ adjustmentValues: rawMaterialForecastResult, weekList: weeks })
          : []
      },
      {
        name: 'Forecast Lines',
        type: 'line',
        data: isForecastLineVisible
          ? formatForecastRawMaterialValues({ forecastValues: rawMaterialForecastResult, weekList: weeks })
          : []
      }
    ]
  }, [
    formatActualRawMaterialSales,
    formatAdjustedRawMaterialValues,
    formatForecastRawMaterialValues,
    actualRawMaterialSales,
    rawMaterialForecastResult,
    weeks,
    isActualLineVisible,
    isAdjustmentLineVisible,
    isForecastLineVisible
  ])

  /* Effects */
  useEffect(() => {
    ;(async () => {
      const colors = await import('@mui/material/colors')
      setColors(colors)
    })()
  }, [])

  useEffect(() => {
    const isCurrentPeriod = filter?.period
      ? getPeriod(filter.period).firstDateOfPeriod === getPeriod().firstDateOfPeriod
      : false
    if (isCurrentPeriod && showPromotions) {
      ;(async () => {
        try {
          const response = await getPromotionList({
            startPeriod: dayjs(getPeriod().firstDateOfPeriod).startOf('month').format('YYYY-MM-DD'),
            endPeriod: dayjs(getPeriod().firstDateOfPeriod).endOf('month').format('YYYY-MM-DD')
          })
          setPromotionList(
            response.data.map(promotion => ({
              name: promotion.promo_name,
              startDate: promotion.promo_start_date,
              endDate: promotion.promo_end_date,
              isVisible: true
            }))
          )
        } catch (error) {
          // nothing
        }
      })()
    } else {
      setPromotionList([])
      resetPromotionList()
    }
  }, [getPromotionList, resetPromotionList, filter?.period, showPromotions])

  return (
    <Stack direction='row' spacing={5}>
      <Box sx={{ position: 'relative', flex: 1, minHeight: 350 }}>
        <ReactApexcharts
          options={options}
          series={isLoading ? [] : dataType === 'actual-sales' ? actualSalesSeries : actualRawMaterialSalesSeries}
          type='line'
          height='100%'
        />
        {isLoading ? (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              backgroundColor: 'divider',
              opacity: 0.5,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <CircularProgress size={100} color='secondary' />
          </Box>
        ) : null}
      </Box>
      {showLegend ? (
        <Box sx={{ border: '1px solid rgba(76, 78, 100, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
          <Box sx={{ padding: '12px 16px' }}>
            <Typography fontWeight={500}>Show</Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: '#F7F7F9',
              padding: '8px 16px',
              height: '100%',
              maxHeight: '300px',
              overflowY: 'auto'
            }}
          >
            <FormGroup>
              <FormControlLabel
                checked={
                  isActualLineVisible &&
                  isAdjustmentLineVisible &&
                  isForecastLineVisible &&
                  promotionList.every(promotion => promotion.isVisible)
                }
                value='showAll'
                control={
                  <Switch
                    onChange={e => {
                      setIsActualLineVisible(e.target.checked)
                      setIsAdjustmentLineVisible(e.target.checked)
                      setIsForecastLineVisible(e.target.checked)
                      setPromotionList(prev =>
                        prev.map(datum => ({
                          ...datum,
                          isVisible: e.target.checked
                        }))
                      )
                    }}
                  />
                }
                label='Show All'
              />
              <FormControlLabel
                checked={isActualLineVisible}
                value='actualLines'
                control={<Switch />}
                onChange={() => {
                  setIsActualLineVisible(prev => !prev)
                }}
                label={
                  <Typography
                    sx={{
                      '::before': {
                        content: "''",
                        backgroundColor: '#34D399',
                        display: 'inline-block',
                        marginRight: 1,
                        minWidth: 12,
                        minHeight: 12,
                        borderRadius: '50%'
                      }
                    }}
                  >
                    Actual Lines
                  </Typography>
                }
              />
              <FormControlLabel
                checked={isAdjustmentLineVisible}
                value='adjustmentLines'
                control={<Switch />}
                onChange={() => {
                  setIsAdjustmentLineVisible(prev => !prev)
                }}
                label={
                  <Typography
                    sx={{
                      '::before': {
                        content: "''",
                        backgroundColor: '#EC4899',
                        display: 'inline-block',
                        marginRight: 1,
                        minWidth: 12,
                        minHeight: 12,
                        borderRadius: '50%'
                      }
                    }}
                  >
                    Adjustment Lines
                  </Typography>
                }
              />
              <FormControlLabel
                checked={isForecastLineVisible}
                value='forecastLines'
                control={<Switch />}
                onChange={() => {
                  setIsForecastLineVisible(prev => !prev)
                }}
                label={
                  <Typography
                    sx={{
                      '::before': {
                        content: "''",
                        backgroundColor: '#38BDF8',
                        display: 'inline-block',
                        marginRight: 1,
                        minWidth: 12,
                        minHeight: 12,
                        borderRadius: '50%'
                      }
                    }}
                  >
                    Forecast Lines
                  </Typography>
                }
              />
              {promotionList.map((promotion: any, index) => (
                <FormControlLabel
                  key={index.toString()}
                  checked={promotion.isVisible}
                  value={promotion.name}
                  control={
                    <Switch
                      onChange={e => {
                        setPromotionList(prev => {
                          prev[index].isVisible = e.target.checked
                          return [...prev]
                        })
                      }}
                    />
                  }
                  label={promotion.name}
                />
              ))}
            </FormGroup>
          </Box>
        </Box>
      ) : null}
    </Stack>
  )
}

export default LineChart
