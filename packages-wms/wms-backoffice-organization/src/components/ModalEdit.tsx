import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography
} from '@mui/material'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { IListOrganization } from 'src/types'
type Props = {
  isOpen: boolean
  onClose: () => void
  data?: IListOrganization
  onSaveChanges: (data?: IListOrganization) => void
  isLoading: boolean
}
const ModalEdit = (props: Props) => {
  const { isOpen, onClose, data, onSaveChanges, isLoading } = props

  const [selectedStatus, setSelectedStatus] = useState<boolean>(false)

  const handleCancel = useCallback(() => {
    setSelectedStatus(data?.isActive ?? false)
    onClose()
  }, [data?.isActive, onClose])

  useEffect(() => {
    if (data) {
      setSelectedStatus(data.isActive)
    }
  }, [data])

  const renderModal = useMemo(
    () => (
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>{data?.name}</DialogTitle>
        <DialogContent>
          <Typography>Status</Typography>
          <RadioGroup
            row
            name='isActive'
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value === 'true')}
          >
            <FormControlLabel value={true} control={<Radio />} label='Active' />
            <FormControlLabel value={false} control={<Radio />} label='In-Active' />
          </RadioGroup>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' disabled={isLoading} onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            variant='contained'
            disabled={selectedStatus === data?.isActive || isLoading}
            onClick={() => onSaveChanges(data)}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [data, handleCancel, isLoading, isOpen, onClose, onSaveChanges, selectedStatus]
  )

  return renderModal
}

export default ModalEdit
