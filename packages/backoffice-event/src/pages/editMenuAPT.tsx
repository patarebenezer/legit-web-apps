import { Commons } from '@backoffice/utils'
import {
  Button,
  Card,
  CardContent,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material'
import { isEmpty } from 'lodash'
import MaterialReactTable from 'material-react-table'
import { useCallback, useMemo, useState } from 'react'
import { NumericFormat } from 'react-number-format'
import { ColumnMenuProcessingTime, ModalConfirmAction } from 'src/components'
import { ModalCustomProps } from 'src/components/ModalConfirmAction/ModalConfirmAction'
import { IPropsGetListMenuprocessingTimeData } from 'src/types'

type EditMenuAPTProps = {
  menuTypeOption: string[]
  listMenuProcessingTime: IPropsGetListMenuprocessingTimeData[]
  setListMenuProcessingTime: (val: IPropsGetListMenuprocessingTimeData[]) => void
  recordChangedData: (idx: number) => void
  disableCancel: boolean
  onSubmitMenuProcessingTime: () => void
  onCancelMenuProcessingTime: () => void
}

const EditMenuAPT = (props: EditMenuAPTProps) => {
  const {
    menuTypeOption,
    listMenuProcessingTime,
    setListMenuProcessingTime,
    recordChangedData,
    disableCancel,
    onSubmitMenuProcessingTime,
    onCancelMenuProcessingTime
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
          title: 'Cancel Average Processing Time and/or Menu Type Changes?',
          textInfo: "This will Cancel the menu processing times and/or menu type changes that haven't been submitted.",
          negativeText: 'check again',
          negativeColor: 'primary',
          negativeVariant: 'text',
          negativeAction: () => setIsOpen(false),
          positiveText: 'cancel changes',
          positiveColor: 'primary',
          positiveVariant: 'text',
          positiveAction: () => {
            setIsOpen(false)
            onCancelMenuProcessingTime()
          }
        })
        toggleModal()
      } else {
        setModalInfo({
          title: 'Submit Average Processing Time and/or Menu Type Changes?',
          textInfo:
            'This will change the menu processing times and/or menu types that have been determined for the selected brand and outlet.',
          negativeText: 'check again',
          negativeColor: 'primary',
          negativeVariant: 'text',
          negativeAction: () => setIsOpen(false),
          positiveText: 'submit changes',
          positiveColor: 'primary',
          positiveVariant: 'contained',
          positiveAction: () => {
            setIsOpen(false)
            onSubmitMenuProcessingTime()
          }
        })
        toggleModal()
      }
    },
    [onCancelMenuProcessingTime, onSubmitMenuProcessingTime, toggleModal]
  )

  const menuTypeInput = useCallback(
    (idx: number) => {
      return (
        <FormControl>
          <InputLabel id='menuTypeLabel'>Menu type</InputLabel>
          <Select
            label='Menu type'
            labelId='menuTypeLabel'
            value={listMenuProcessingTime[idx].averageProcessingTimeCategory}
            onChange={event => {
              const temp = listMenuProcessingTime.map(e => e)
              temp[idx].averageProcessingTimeCategory = event.target.value
              setListMenuProcessingTime(temp)
              recordChangedData(idx)
            }}
            fullWidth
          >
            {menuTypeOption.map(e => (
              <MenuItem key={e} value={e}>
                {Commons.toUpperCaseSentence(e)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )
    },
    [listMenuProcessingTime, menuTypeOption, recordChangedData, setListMenuProcessingTime]
  )

  const menuProcessingTimeInput = useCallback(
    (idx: number) => {
      return (
        <NumericFormat
          label='Average processing time'
          fullWidth
          allowNegative={false}
          customInput={TextField}
          thousandSeparator='.'
          decimalSeparator=','
          InputProps={{
            endAdornment: <InputAdornment position='end'>minutes</InputAdornment>
          }}
          value={listMenuProcessingTime[idx].averageProcessingTimeInMinutes}
          onValueChange={val => {
            const temp = listMenuProcessingTime.map(e => e)
            temp[idx].averageProcessingTimeInMinutes = val.floatValue || 0
            setListMenuProcessingTime(temp)
            recordChangedData(idx)
          }}
        />
      )
    },
    [listMenuProcessingTime, recordChangedData, setListMenuProcessingTime]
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
          data={listMenuProcessingTime}
          columns={ColumnMenuProcessingTime(menuTypeInput, menuProcessingTimeInput)}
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
        <CardContent sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
          <Button color='secondary' variant='outlined' disabled={disableCancel} onClick={() => handleAction('cancel')}>
            Cancel Changes
          </Button>
          <Button variant='contained' onClick={() => handleAction('submit')} disabled={isEmpty(listMenuProcessingTime)}>
            Submit
          </Button>
        </CardContent>
        <ModalConfirmAction isOpen={isOpen} onClose={toggleModal} {...modalInfo} />
      </Card>
    ),
    [
      disableCancel,
      globalFilter,
      handleAction,
      isOpen,
      listMenuProcessingTime,
      menuProcessingTimeInput,
      menuTypeInput,
      modalInfo,
      renderTopToolbar,
      toggleModal
    ]
  )

  return renderMain
}

export default EditMenuAPT
