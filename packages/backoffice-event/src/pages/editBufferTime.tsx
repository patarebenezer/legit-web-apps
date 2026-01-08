import { Box, Button, Card, CardContent, InputAdornment, TextField } from '@mui/material'
import { isEmpty } from 'lodash'
import MaterialReactTable from 'material-react-table'
import { useCallback, useMemo, useState } from 'react'
import { NumericFormat } from 'react-number-format'
import { ColumnBufferTime, ModalConfirmAction } from 'src/components'
import { ModalCustomProps } from 'src/components/ModalConfirmAction/ModalConfirmAction'
import { IPropsGetListBufferTimeData } from 'src/types'

type EditBufferTimeProps = {
  listBufferTime: IPropsGetListBufferTimeData[]
  setListBufferTime: (val: IPropsGetListBufferTimeData[]) => void
  recordChangedData: (idx: number, val: number) => void
  disableCancel: boolean
  onCancelBufferTime: () => void
  onSubmitBufferTime: () => void
  onResetBufferTime: () => void
}

const EditBufferTime = (props: EditBufferTimeProps) => {
  const {
    listBufferTime,
    setListBufferTime,
    recordChangedData,
    disableCancel,
    onCancelBufferTime,
    onSubmitBufferTime,
    onResetBufferTime
  } = props

  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [modalInfo, setModalInfo] = useState<ModalCustomProps>({
    title: '',
    textInfo: '',
    negativeText: '',
    negativeColor: 'primary',
    negativeVariant: 'outlined',
    negativeAction: () => {},
    positiveText: '',
    positiveColor: 'primary',
    positiveVariant: 'contained',
    positiveAction: () => {}
  })

  const toggleModal = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen])

  const handleAction = useCallback(
    (type: 'submit' | 'cancel' | 'reset') => {
      if (type === 'cancel') {
        setModalInfo({
          title: 'Cancel Changes?',
          textInfo: "This will cancels the buffer time changes that haven't been submitted",
          negativeText: 'check again',
          negativeColor: 'primary',
          negativeVariant: 'text',
          negativeAction: () => setIsOpen(false),
          positiveText: 'cancel changes',
          positiveColor: 'primary',
          positiveVariant: 'text',
          positiveAction: () => {
            setIsOpen(false)
            onCancelBufferTime()
          }
        })
        toggleModal()
      } else if (type === 'reset') {
        setModalInfo({
          title: 'Set Buffer time to Default?',
          textInfo: 'This will set all buffer time to 0. This cannot be undo.',
          negativeText: 'check again',
          negativeColor: 'primary',
          negativeVariant: 'text',
          negativeAction: () => setIsOpen(false),
          positiveText: 'set to default',
          positiveColor: 'error',
          positiveVariant: 'contained',
          positiveAction: () => {
            setIsOpen(false)
            onResetBufferTime()
          }
        })
        toggleModal()
      } else {
        setModalInfo({
          title: 'Submit Buffer Time Changes?',
          textInfo: 'This will change the buffer times that have been determined for the selected brand and outlet.',
          negativeText: 'check again',
          negativeColor: 'primary',
          negativeVariant: 'text',
          negativeAction: () => setIsOpen(false),
          positiveText: 'submit changes',
          positiveColor: 'primary',
          positiveVariant: 'contained',
          positiveAction: () => {
            setIsOpen(false)
            onSubmitBufferTime()
          }
        })
        toggleModal()
      }
    },
    [onCancelBufferTime, onResetBufferTime, onSubmitBufferTime, toggleModal]
  )

  const bufferTimeInput = useCallback(
    (idx: number) => {
      return (
        <NumericFormat
          label='Buffer time'
          fullWidth
          allowNegative={false}
          customInput={TextField}
          thousandSeparator='.'
          decimalSeparator=','
          InputProps={{
            endAdornment: <InputAdornment position='end'>minutes</InputAdornment>
          }}
          value={listBufferTime[idx].bufferAverageProcessingTimeInMinutes}
          onValueChange={val => {
            const temp = listBufferTime.map(e => e)
            temp[idx].bufferAverageProcessingTimeInMinutes = val.floatValue || 0
            setListBufferTime(temp)
            recordChangedData(idx, val.floatValue || 0)
          }}
        />
      )
    },
    [listBufferTime, recordChangedData, setListBufferTime]
  )

  const renderTopToolbar = useMemo(
    () => (
      <CardContent>
        <TextField
          id='search'
          size='small'
          value={globalFilter}
          onChange={e => setGlobalFilter(e.target.value)}
          placeholder='Search...'
          fullWidth
          sx={{ width: '50%' }}
        />
      </CardContent>
    ),
    [globalFilter]
  )

  const renderMain = useMemo(
    () => (
      <Card>
        <MaterialReactTable
          data={listBufferTime}
          columns={ColumnBufferTime(bufferTimeInput)}
          muiTableBodyRowProps={() => ({
            sx: { backgroundColor: 'transparent' }
          })}
          muiTablePaperProps={() => ({ sx: { boxShadow: 'none' } })}
          muiBottomToolbarProps={() => ({
            sx: { backgroundColor: 'transparent' }
          })}
          enableColumnActions={false}
          autoResetPageIndex={false}
          renderTopToolbar={renderTopToolbar}
          state={{ globalFilter }}
        />
        <CardContent sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button color='secondary' onClick={() => handleAction('reset')}>
            Set to Default
          </Button>
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Button
              color='secondary'
              variant='outlined'
              disabled={disableCancel}
              onClick={() => handleAction('cancel')}
            >
              Cancel Changes
            </Button>
            <Button variant='contained' onClick={() => handleAction('submit')} disabled={isEmpty(listBufferTime)}>
              Submit
            </Button>
          </Box>
        </CardContent>
        <ModalConfirmAction isOpen={isOpen} onClose={toggleModal} {...modalInfo} />
      </Card>
    ),
    [
      bufferTimeInput,
      disableCancel,
      globalFilter,
      handleAction,
      isOpen,
      listBufferTime,
      modalInfo,
      renderTopToolbar,
      toggleModal
    ]
  )

  return renderMain
}

export default EditBufferTime
