/* React Imports */
import React, { useState } from 'react'

/* MUI Impots */
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  styled,
  FormControl,
  RadioGroup,
  Radio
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

const ModuleAccordion: React.FC<IProps> = props => {
  const { index, totalModule, currentModule, formModules, disabled = false, onCheckboxChange, onRadioChange } = props

  /* States */
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <StyledAccordion
      disableGutters
      expanded={isExpanded}
      onChange={(_, newValue) => setIsExpanded(newValue)}
      {...(index + 1 === totalModule ? { sx: { borderBottom: '1px solid #E9E9EC !important' } } : {})}
    >
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Typography
          fontWeight='bold'
          {...(currentModule.subModules.some(
            subModule => formModules.find(formModule => formModule.masterModuleId === subModule.id)?.isActive || false
          ) && !isExpanded
            ? {
                sx: {
                  '::after': {
                    content: '""',
                    display: 'inline-block',
                    background: disabled ? 'rgba(76, 78, 100, 0.26)' : '#666CFF',
                    marginLeft: 2,
                    width: 10,
                    height: 10,
                    borderRadius: '50%'
                  }
                }
              }
            : {})}
        >
          {currentModule.name}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        {currentModule.code === 'TV' ? (
          <FormControl>
            <RadioGroup>
              {currentModule.subModules.map(thisModule => {
                const isChecked =
                  formModules.find(formModule => formModule.masterModuleId === thisModule.id)?.isActive || false

                return (
                  <FormControlLabel
                    control={
                      <Radio
                        checked={isChecked}
                        disabled={disabled}
                        onClick={() => {
                          onRadioChange({
                            checked: !isChecked,
                            targetModule: thisModule,
                            moduleSiblings: currentModule.subModules.filter(subModule => subModule.id !== thisModule.id)
                          })
                        }}
                      />
                    }
                    label={thisModule.name}
                  />
                )
              })}
            </RadioGroup>
          </FormControl>
        ) : (
          <FormGroup>
            {currentModule.subModules.map(subModule => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={
                      formModules.find(formModule => formModule.masterModuleId === subModule.id)?.isActive || false
                    }
                    disabled={disabled}
                    onChange={e => onCheckboxChange({ checked: e.target.checked, targetModule: subModule })}
                  />
                }
                label={subModule.name}
              />
            ))}
          </FormGroup>
        )}
      </AccordionDetails>
    </StyledAccordion>
  )
}

export default ModuleAccordion
