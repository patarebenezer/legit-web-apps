/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  IconButton,
  Switch,
  Typography
} from '@mui/material'

/** Third Party Imports */
import { useFormContext } from 'react-hook-form'

/* Icon Imports */
import { Close } from '@mui/icons-material'

/* Type Imports */
import { IProps } from './types'
import { IFormGRFC } from 'src/types'

const FilterDialog: React.FC<IProps> = props => {
  /** Params */
  const { fullWidth = true, maxWidth = 'xs', onClose, onSubmit } = props

  /** Stores */
  const { setValue, watch, handleSubmit } = useFormContext<IFormGRFC>()

  return (
    <Dialog {...props} fullWidth={fullWidth} maxWidth={maxWidth} onClose={onClose}>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider',
          mb: 5
        }}
      >
        <Typography variant='h6'>Filter</Typography>
        <IconButton onClick={e => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <FormGroup>
          <FormControlLabel
            label={'Show All'}
            control={
              <Switch
                checked={watch('filterModal').every(el => el.value)}
                onChange={e => {
                  setValue(
                    `filterModal`,
                    watch('filterModal').map(el => ({ ...el, value: e.target.checked }))
                  )
                }}
              />
            }
          />
          {watch('filterModal')?.map((el, idx) => (
            <FormControlLabel
              value={el.value}
              label={el.label}
              control={
                <Switch checked={el.value} onChange={e => setValue(`filterModal.${idx}.value`, e.target.checked)} />
              }
            />
          ))}
        </FormGroup>
      </DialogContent>
      <DialogActions>
        <Button fullWidth variant='outlined' onClick={handleSubmit(onSubmit)}>
          Show Filtered List
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default FilterDialog
