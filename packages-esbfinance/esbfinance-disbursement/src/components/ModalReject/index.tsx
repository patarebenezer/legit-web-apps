import { useCallback, useMemo } from 'react'
import { get } from 'lodash'
import { useForm } from 'react-hook-form'
import { FormHelperText, Grid, TextField, Typography } from '@mui/material'
import { IFormValuesHeader } from 'src/types'
import { Modal } from 'src/components'
interface IProps {
  setFormData: (_val: IFormValuesHeader) => void
  toggle?: () => void
  openModal: boolean
  isLoading?: boolean
}

interface IState {
  notes: string
}
export function ModalReject(props: IProps) {
  const { setFormData, toggle, openModal, isLoading } = props

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IState>({
    defaultValues: {}
  })

  const onSubmitData = useCallback(
    (data: any) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <form onSubmit={handleSubmit(onSubmitData)}>
        <Modal
          isLoading={isLoading}
          openModal={openModal}
          title={'Reject Header'}
          toggle={toggle}
          onSubmit={onSubmitData}
          titleButton={'Reject'}
          titleBackButton={'Back'}
          isUpdate
        >
          <Grid container spacing={5}>
            <Grid item xs={12} sx={{ mb: -5 }}>
              <Typography variant='subtitle1'>Please fill this notes</Typography>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Notes'
                {...register('notes', {
                  required: 'This is required'
                })}
                error={get(errors, 'notes.message', '') === '' ? false : true}
              />
              {errors.notes && <FormHelperText sx={{ color: 'error.main' }}>{errors.notes.message}</FormHelperText>}
            </Grid>
          </Grid>
        </Modal>
      </form>
    )
  }, [errors, handleSubmit, onSubmitData, openModal, register, toggle])

  return renderMain
}

export default ModalReject
