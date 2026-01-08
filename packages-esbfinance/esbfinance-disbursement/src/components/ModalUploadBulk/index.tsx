import { useCallback, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { FormHelperText, Grid, FormControl, Typography } from '@mui/material'
import { Modal } from 'src/components'
import { Controller } from 'react-hook-form'

interface IProps {
  setFormData: (_val: any) => void
  actionBack?: (_val: any) => void
  toggle?: () => void
  isLoading: boolean
  openModal: boolean
}

interface IState {
  file: string
}
export function ModalUploadBulk(props: IProps) {
  const { setFormData, toggle, openModal, isLoading } = props

  const {
    control,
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
          title={'Upload Bulk'}
          toggle={toggle}
          onSubmit={onSubmitData}
          titleButton={'Upload'}
          titleBackButton={'Back'}
          isUpdate
        >
          <Grid container spacing={5}>
            <Grid item xs={12} sx={{ mb: -5 }}>
              <Typography variant='subtitle1'>Bulk Detail</Typography>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name={'file'}
                  control={control}
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <>
                      <input
                        id='files'
                        style={{
                          border: '1px solid #ccc',
                          padding: '8px 12px',
                          cursor: 'pointer',
                          borderRadius: '8px'
                        }}
                        type='file'
                        onChange={e => {
                          field.onChange(e.target.files)
                        }}
                      />
                    </>
                  )}
                />
                {errors.file && <FormHelperText sx={{ color: 'error.main' }}>{errors.file.message}</FormHelperText>}
              </FormControl>
            </Grid>
          </Grid>
        </Modal>
      </form>
    )
  }, [control, errors.file, handleSubmit, onSubmitData, openModal, toggle])

  return renderMain
}

export default ModalUploadBulk
