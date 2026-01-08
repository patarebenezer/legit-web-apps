import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  TextField
} from '@mui/material'
import { useCallback, useEffect, useState } from 'react'
import { frequencyOptions, repeatOnOptions } from 'src/constants'
import isEmpty from 'lodash/isEmpty'
import { FREQUENCY, IMasterWarehouseType, IScheduleType } from 'src/types'
import { Close } from '@mui/icons-material'

type ModalEditScheduleProps = {
  isOpen: boolean
  onClose: () => void
  listWarehouse: IMasterWarehouseType[]
  selectedSchedule: IScheduleType & { idx: number }
  onEditSchedule: (data: IScheduleType, idx: number) => void
}

const ModalEditSchedule = (props: ModalEditScheduleProps) => {
  const { isOpen, onClose, listWarehouse, selectedSchedule, onEditSchedule } = props

  const [selectedWarehouse, setSelectedWarehouse] = useState<IMasterWarehouseType[]>([])
  const [selectedFrequency, setSelectedFrequency] = useState<{ id: string; name: string } | null>(null)
  const [selectedRepeatOnDay, setSelectedRepeatOnDay] = useState<number[]>([])
  const [selectedRepeatOnDate, setSelectedRepeatOnDate] = useState<number[]>([])
  const [startTime, setStartTime] = useState<string>('')
  const [endTime, setEndTime] = useState<string>('')

  const disableRepeatOn =
    selectedFrequency?.id === FREQUENCY.DAILY ||
    selectedFrequency?.id === FREQUENCY.ONCE ||
    selectedFrequency?.id === FREQUENCY.ALWAYS_ACTIVE

  const enableSubmit =
    !isEmpty(selectedWarehouse) &&
    !isEmpty(selectedFrequency) &&
    (!isEmpty(selectedRepeatOnDay) || !isEmpty(selectedRepeatOnDate) || disableRepeatOn) &&
    !isEmpty(startTime) &&
    !isEmpty(endTime)

  const setExistingState = useCallback(() => {
    setSelectedWarehouse(selectedSchedule.masterWarehouses)
    setSelectedFrequency(frequencyOptions.find(e => e.id === selectedSchedule.type) ?? null)
    setSelectedRepeatOnDay(selectedSchedule.repeatOnDay)
    setSelectedRepeatOnDate(selectedSchedule.repeatOnDate)
    setStartTime(selectedSchedule.startTime)
    setEndTime(selectedSchedule.endTime)
  }, [
    selectedSchedule.endTime,
    selectedSchedule.masterWarehouses,
    selectedSchedule.repeatOnDate,
    selectedSchedule.repeatOnDay,
    selectedSchedule.startTime,
    selectedSchedule.type
  ])

  const handleChangeFrequency = (
    value: {
      id: string
      name: string
    } | null
  ) => {
    setSelectedFrequency(value)
    if (value?.id === FREQUENCY.DAILY || value?.id === FREQUENCY.ONCE || value?.id === FREQUENCY.ALWAYS_ACTIVE) {
      setSelectedRepeatOnDay([])
      setSelectedRepeatOnDate([])
    }
  }

  const handleClickSubmit = () => {
    onEditSchedule(
      {
        masterWarehouses: selectedWarehouse,
        type: selectedFrequency?.id ?? '',
        repeatOnDay: selectedRepeatOnDay,
        repeatOnDate: selectedRepeatOnDate,
        startTime: startTime,
        endTime: endTime,
        position: selectedSchedule.position
      },
      selectedSchedule.idx
    )
    onClose()
    setExistingState()
  }

  const handleClickBack = () => {
    onClose()
    setExistingState()
  }

  useEffect(() => {
    if (selectedSchedule.idx >= 0) {
      setExistingState()
    }
  }, [selectedSchedule.idx, setExistingState])

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth='md'>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box>Edit Schedule</Box>
        <IconButton onClick={handleClickBack}>
          <Close />
        </IconButton>
      </DialogTitle>
      <Divider sx={{ m: 0 }} />
      <DialogContent>
        <Grid container spacing={6} columns={5}>
          <Grid item xs={5} md={3}>
            <Autocomplete
              id='outlet'
              fullWidth
              multiple
              value={selectedWarehouse}
              options={listWarehouse}
              onChange={(_, value) => setSelectedWarehouse(value)}
              getOptionLabel={option => option.masterWarehouseName}
              isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
              renderInput={params => <TextField {...params} label='Outlet' />}
              renderOption={(props, option) => (
                <li {...props} key={option.masterWarehouseId}>
                  {option.masterWarehouseName}
                </li>
              )}
            />
          </Grid>
          <Grid item xs={5} md={2}>
            <Autocomplete
              id='frequency'
              fullWidth
              value={selectedFrequency}
              options={frequencyOptions}
              onChange={(_, value) => handleChangeFrequency(value)}
              getOptionLabel={option => option.name}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              renderInput={params => <TextField {...params} label='Frequency' />}
            />
          </Grid>
          <Grid item xs={5} md={3}>
            {selectedFrequency?.id === FREQUENCY.MONTHLY ? (
              <Autocomplete
                id='repeatOnDate'
                fullWidth
                multiple
                disabled={disableRepeatOn}
                value={selectedRepeatOnDate}
                options={Array.from({ length: 31 }, (_, index) => 1 + index)}
                onChange={(_, value) => setSelectedRepeatOnDate(value)}
                getOptionLabel={option => option.toString()}
                isOptionEqualToValue={(option, value) => option === value}
                renderInput={params => <TextField {...params} label='Repeat Monthly On' />}
              />
            ) : (
              <Autocomplete
                id='repeatOn'
                fullWidth
                multiple
                disabled={disableRepeatOn}
                value={repeatOnOptions.filter(e => selectedRepeatOnDay.some(i => e.id === i))}
                options={repeatOnOptions}
                onChange={(_, value) => setSelectedRepeatOnDay(value.map(e => e.id))}
                getOptionLabel={option => option.name}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderInput={params => <TextField {...params} label='Repeat On' />}
              />
            )}
          </Grid>
          <Grid item xs={5} sm={2.5} md={1}>
            <TextField
              id='startTime'
              label='Start Time'
              type='time'
              fullWidth
              value={startTime}
              onChange={e => setStartTime(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={5} sm={2.5} md={1}>
            <TextField
              id='endTime'
              label='End Time'
              type='time'
              fullWidth
              value={endTime}
              onChange={e => setEndTime(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <Divider sx={{ m: 0 }} />
      <DialogActions sx={{ justifyContent: 'space-between' }}>
        <Button variant='outlined' onClick={handleClickBack}>
          Back
        </Button>
        <Button variant='contained' disabled={!enableSubmit} onClick={handleClickSubmit}>
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalEditSchedule
