/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Box,
  Typography,
  Stack,
  Grid,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  styled,
  tableCellClasses,
  Paper,
  Button
} from '@mui/material'
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import { useFormContext, useFieldArray } from 'react-hook-form'
import { FormMultiple } from 'src/components'

/* Type Imports */
import { IFormEdit } from 'src/types'

type IProps = {
  index: number
  isMaintainExpiredDate: boolean
}

const InventoriesInvestigate: React.FC<IProps> = props => {
  /* Params */
  const { index, isMaintainExpiredDate } = props

  /* Stores */
  const { watch, control } = useFormContext<IFormEdit>()

  const [itemCode, itemName, uom, unreceived, itemsInvestigate] = watch([
    `items.${index}.itemCode`,
    `items.${index}.itemName`,
    `items.${index}.unitOfMeasure`,
    `items.${index}.unreceived`,
    `items.${index}.itemsInvestigate`
  ])

  const { append, fields, remove } = useFieldArray({ name: `items.${index}.itemsInvestigate`, control })

  /* Render Functions */
  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  return (
    <Stack>
      <Typography variant='body1' fontWeight='600' mb={3}>{`Investigate Item ${index + 1}*`}</Typography>
      <Box sx={{ border: '2px solid rgba(76, 78, 100, 0.22)', borderRadius: '10px', p: 5, mb: 6 }}>
        <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Code</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{itemCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Unreceive</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{unreceived}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Name</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{itemName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>UOM</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{uom || '-'}</Typography>
            </Box>
          </Grid>
        </Grid>
        <TableContainer component={Paper}>
          <Table aria-label='collapsible table'>
            <TableHead>
              <TableRow>
                {itemsInvestigate.filter(el => el.isReasonMo).length > 0 ? (
                  <StyledTableCell>Evidence Picture</StyledTableCell>
                ) : null}
                <StyledTableCell>QTY*</StyledTableCell>
                <StyledTableCell>REASON*</StyledTableCell>
                <StyledTableCell>Exp Date</StyledTableCell>
                <StyledTableCell>NOTES</StyledTableCell>
                {fields.length > 1 && <StyledTableCell></StyledTableCell>}
              </TableRow>
            </TableHead>
            {fields.map((el, idx) => (
              <FormMultiple
                isMaintainExpiredDate={isMaintainExpiredDate}
                indexChild={idx}
                indexParent={index}
                key={el.id}
                removeForm={remove}
                totalFieldsForm={fields.length}
                totalLenghtTvmo={itemsInvestigate.filter(el => el.isReasonMo).length}
              />
            ))}
          </Table>
        </TableContainer>
        <Grid item display='flex' mt={3}>
          <Grid item>
            <Button
              variant='outlined'
              color='secondary'
              startIcon={<Add />}
              fullWidth
              onClick={() => {
                append({ qty: '', reason: null, notes: '', isReasonMo: false, inventories: null })
              }}
            >
              ADD MORE
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Stack>
  )
}

export default InventoriesInvestigate
