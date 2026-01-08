import React, { useMemo, useState, useEffect, useCallback } from 'react'
import { Box, FormControl, InputAdornment, TextField } from '@mui/material'
import { Close } from '@mui/icons-material'
import moment from 'moment'
import { head, toString } from 'lodash'
import { MRT_Column } from 'material-react-table'
import {
  IListColumnAutoSalesPosDetail,
  IListColumnHrPcTrxDetail,
  IListColumnJournalDetail,
  IListColumnJournalHeader
} from 'src/types'

interface IProps {
  columnId: string
  column:
    | MRT_Column<IListColumnJournalDetail>
    | MRT_Column<IListColumnJournalHeader>
    | MRT_Column<IListColumnHrPcTrxDetail>
    | MRT_Column<IListColumnAutoSalesPosDetail>
  value: (string | undefined)[]
}

export function ColumnFilterDate(props: IProps) {
  const { columnId, column, value } = props

  const [columnFilterDate, setColumnFilterDate] = useState<{ id: string; value: (string | undefined)[] }[]>([
    {
      id: columnId,
      value: value
    }
  ])

  const filterDateColum = useCallback(
    (index: number) => {
      return columnFilterDate?.length &&
        toString(head(columnFilterDate.filter((x: any) => x.id === columnId))?.value).length
        ? toString(head(columnFilterDate.filter((x: any) => x.id === columnId))?.value[index])
        : ''
    },
    [columnFilterDate, columnId]
  )

  const validationColor = useCallback(
    (index: number) => {
      return filterDateColum(index) && filterDateColum(index) !== 'null'
    },
    [filterDateColum]
  )

  useEffect(() => {
    if (
      (filterDateColum(0) === 'null' && filterDateColum(1) === 'null') ||
      (moment(filterDateColum(0), 'YYYY-MM-DD').isValid() && moment(filterDateColum(1), 'YYYY-MM-DD').isValid())
    ) {
      column.setFilterValue([filterDateColum(0), filterDateColum(1)])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterDateColum])

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ marginTop: '3.5px', marginBottom: -10 }}>
        <FormControl sx={{ width: '50%' }}>
          <TextField
            variant='standard'
            id='date'
            type='date'
            size='small'
            sx={{
              '& .MuiInput-underline:after': {
                borderColor: '#b95b8c'
              }
            }}
            value={moment(filterDateColum(0), 'YYYY-MM-DD').isValid() ? filterDateColum(0) : ''}
            inputProps={{
              max: moment(filterDateColum(1), 'YYYY-MM-DD').isValid()
                ? moment(filterDateColum(1)).format('YYYY-MM-DD')
                : ''
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Close
                    onClick={() => {
                      if (filterDateColum(1)) {
                        const filterData = columnFilterDate.map(item => {
                          if (item.id === columnId) {
                            return { ...item, value: ['null', filterDateColum(1)] }
                          }
                          return item
                        })
                        setColumnFilterDate(filterData)
                      } else {
                        const filterData = columnFilterDate.map(item => {
                          if (item.id === columnId) {
                            return { ...item, value: ['null', 'null'] }
                          }
                          return item
                        })
                        setColumnFilterDate(filterData)
                      }
                    }}
                    sx={{
                      color: validationColor(0) ? '#999CA8' : '#B9BAC4',
                      cursor: validationColor(0) ? 'pointer' : 'default'
                    }}
                  />
                </InputAdornment>
              )
            }}
            onChange={e => {
              const filterData = columnFilterDate.map(item => {
                if (item.id === columnId) {
                  return { ...item, value: [e.target.value, filterDateColum(1)] }
                }
                return item
              })
              setColumnFilterDate(filterData)
            }}
          />
        </FormControl>
        <FormControl sx={{ width: '50%' }}>
          <TextField
            variant='standard'
            id='date'
            type='date'
            size='small'
            sx={{
              '& .MuiInput-underline:after': {
                borderColor: '#b95b8c'
              }
            }}
            value={moment(filterDateColum(1), 'YYYY-MM-DD').isValid() ? filterDateColum(1) : ''}
            inputProps={{
              min: moment(filterDateColum(0), 'YYYY-MM-DD').isValid()
                ? moment(filterDateColum(0)).format('YYYY-MM-DD')
                : ''
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Close
                    onClick={() => {
                      if (filterDateColum(0)) {
                        const filterData = columnFilterDate.map(item => {
                          if (item.id === columnId) {
                            return { ...item, value: [filterDateColum(0), 'null'] }
                          }
                          return item
                        })
                        setColumnFilterDate(filterData)
                      } else {
                        const filterData = columnFilterDate.map(item => {
                          if (item.id === columnId) {
                            return { ...item, value: ['null', 'null'] }
                          }
                          return item
                        })
                        setColumnFilterDate(filterData)
                      }
                    }}
                    sx={{
                      color: validationColor(1) ? '#999CA8' : '#B9BAC4',
                      cursor: validationColor(1) ? 'pointer' : 'default'
                    }}
                  />
                </InputAdornment>
              )
            }}
            onChange={e => {
              const filterData = columnFilterDate.map(item => {
                if (item.id === columnId) {
                  return { ...item, value: [filterDateColum(0), e.target.value] }
                }
                return item
              })
              setColumnFilterDate(filterData)
            }}
          />
        </FormControl>
      </Box>
    )
  }, [columnFilterDate, columnId, filterDateColum, validationColor])

  return renderMain
}

export default ColumnFilterDate
