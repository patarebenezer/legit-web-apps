/* React Imports */
import React, { useState, useMemo } from 'react'

/* MUI Imports */
import { Stack, Chip } from '@mui/material'

/* Icon Imports */
import { ExpandLess, ExpandMore } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const TableChipList: React.FC<IProps> = props => {
  const { data } = props

  /* States */
  const [isExpanded, setIsExpanded] = useState(false)

  /* Functions */
  const handleToggleView = () => setIsExpanded(prev => !prev)

  /* Variables */
  const [formattedData, remainingData] = useMemo(() => {
    if (isExpanded) {
      return [data, 0]
    } else {
      return [data.slice(0, 3), data.length - 3]
    }
  }, [data, isExpanded])

  return (
    <>
      <Stack spacing={1} alignItems='flex-start'>
        {formattedData.map((datum, index) => (
          <Chip key={index.toString()} size='small' label={datum} />
        ))}
        {data.length > 3 ? (
          <Chip
            size='small'
            label={isExpanded ? 'Show less' : `Show ${remainingData} more`}
            onClick={handleToggleView}
            deleteIcon={isExpanded ? <ExpandLess /> : <ExpandMore />}
            onDelete={handleToggleView}
          />
        ) : null}
      </Stack>
    </>
  )
}

export default TableChipList
