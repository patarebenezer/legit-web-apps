/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Button,
  Box,
  styled,
  tableCellClasses,
  Checkbox
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, useFieldArray, Controller } from 'react-hook-form'

/* Type Imports */
import type { IPropsJoReference } from 'src/pages'
interface IProps {
  openModal: boolean
  toggle?: () => void
  isJobPickListStarted: boolean
  jOReferences: IPropsJoReference[]
  onConfirmButtonClick: (_data: { jOReferences: IPropsJoReference[] }) => void
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

export const ModalMultipleJobOrder: React.FC<IProps> = props => {
  const { openModal, toggle, isJobPickListStarted, jOReferences, onConfirmButtonClick } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const {
    control,
    watch,
    reset,
    handleSubmit,
    formState: { isDirty }
  } = useForm<{ jOReferences: IPropsJoReference[] }>({
    values: { jOReferences }
  })

  const { fields, replace } = useFieldArray({ control, name: 'jOReferences' })
  const formJOReferences = watch('jOReferences')

  /* Functions */
  const onAllCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newFormValues = []
    if (e.target.checked) {
      newFormValues = formJOReferences.map(jOReference => ({ ...jOReference, isActive: true }))
    } else {
      newFormValues = formJOReferences.map(jOReference => ({ ...jOReference, isActive: false }))
    }
    replace(newFormValues)
  }

  return (
    <Dialog
      open={openModal}
      onClose={toggle}
      fullWidth
      TransitionProps={{
        onExited: () => {
          reset()
          setIsClosingModal(false)
        }
      }}
    >
      <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6' sx={{ marginTop: '2px' }}>
          Multiple JO
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
        <Box sx={{ width: 250 }}>
          <TableContainer component={Paper}>
            <Table size='small'>
              <TableHead>
                <TableRow>
                  <StyledTableCell align='center'>Action</StyledTableCell>
                  <StyledTableCell align='center'>JO Number</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell align='center'>
                    <Checkbox
                      checked={Boolean(formJOReferences?.every(jOReference => jOReference.isActive))}
                      indeterminate={
                        !formJOReferences?.every(jOReference => jOReference.isActive) &&
                        Boolean(formJOReferences?.some(jOReference => jOReference.isActive))
                      }
                      disabled={isJobPickListStarted}
                      onChange={onAllCheckboxChange}
                    />
                  </TableCell>
                  <TableCell align='center'>
                    <Typography>Select All</Typography>
                  </TableCell>
                </TableRow>
                {fields.map((field, index) => (
                  <TableRow key={field.id}>
                    <TableCell align='center'>
                      <Controller
                        control={control}
                        name={`jOReferences.${index}.isActive`}
                        render={({ field: { value, ...rest } }) => (
                          <Checkbox {...rest} checked={value} disabled={isJobPickListStarted} />
                        )}
                      />
                    </TableCell>
                    <TableCell align='center'>
                      <Typography>{field.jobOrderCode}</Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', alignItem: 'center' }}>
        <LoadingButton
          size='large'
          variant='outlined'
          loading={isClosingModal}
          onClick={() => {
            toggle?.()
            setIsClosingModal(true)
          }}
        >
          Back
        </LoadingButton>
        <Button size='large' variant='contained' disabled={!isDirty} onClick={handleSubmit(onConfirmButtonClick)}>
          Update
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalMultipleJobOrder
