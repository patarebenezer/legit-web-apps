/* React Imports */
import React, { useState } from 'react'

/* MUI Impots */
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  styled
} from '@mui/material'

/* Icon Imports */
import { ExpandMore } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const StyledAccordion = styled(Accordion)({
  boxShadow: 'none !important',
  border: 'none !important',
  borderTop: '1px solid #E9E9EC !important',
  '&::before': { content: 'none' }
})

const PersonaAccordion: React.FC<IProps> = props => {
  const {
    index,
    totalPersona,
    currentPersona,
    activeWarehouseIds,
    disabled = false,
    onCheckboxChange,
    onAllCheckboxChange
  } = props

  /* States */
  const [isExpanded, setIsExpanded] = useState(false)

  /* Variables */
  const isAllWarehouseIdOfThisPersonaActive = currentPersona.warehouses.every(warehouse =>
    activeWarehouseIds.includes(warehouse.id)
  )
  const isAnyWarehouseIdOfThisPersonaActive = currentPersona.warehouses.some(warehouse =>
    activeWarehouseIds.includes(warehouse.id)
  )

  return (
    <StyledAccordion
      disableGutters
      expanded={isExpanded}
      onChange={(e, newValue) => {
        // prevent accordion to be toggled when clicking checkbox
        if ((e.target as any).type === 'checkbox') return
        setIsExpanded(newValue)
      }}
      {...(index + 1 === totalPersona ? { sx: { borderBottom: '1px solid #E9E9EC !important' } } : {})}
    >
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <Typography fontWeight='bold'>{currentPersona.persona}</Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={isAllWarehouseIdOfThisPersonaActive}
                indeterminate={isAnyWarehouseIdOfThisPersonaActive && !isAllWarehouseIdOfThisPersonaActive}
                disabled={disabled}
                onChange={e => onAllCheckboxChange(e, currentPersona)}
              />
            }
            label='All'
            labelPlacement='start'
          />
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <FormGroup>
          {currentPersona.warehouses.map((warehouse, index) => (
            <FormControlLabel
              key={index}
              control={
                <Checkbox
                  checked={activeWarehouseIds.includes(warehouse.id)}
                  disabled={disabled}
                  onChange={e => onCheckboxChange(e, warehouse.id)}
                />
              }
              label={warehouse.name}
            />
          ))}
        </FormGroup>
      </AccordionDetails>
    </StyledAccordion>
  )
}

export default PersonaAccordion
