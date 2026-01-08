import { Box, Checkbox, FormControlLabel, FormGroup, Grid, TextField, Typography } from '@mui/material'
import { isEmpty } from 'lodash'
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import { IQuestionnaireQuestionType } from 'src/types'

type AttachmentModuleProps = {
  watchValue: IQuestionnaireQuestionType
  register: UseFormRegister<IQuestionnaireQuestionType>
  errors: FieldErrors<IQuestionnaireQuestionType>
  setValue: UseFormSetValue<IQuestionnaireQuestionType>
}

const AttachmentModule = (props: AttachmentModuleProps) => {
  const { watchValue, register, errors, setValue } = props

  return (
    <Box sx={{ mt: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Typography>Attachment</Typography>
      <Grid container spacing={4} columns={7}>
        <Grid item xs={7} md={1}>
          <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <FormGroup row>
              <FormControlLabel
                label='Photo'
                control={
                  <Checkbox
                    checked={watchValue.isAttachPhoto}
                    onChange={e => {
                      if (!e.target.checked) {
                        setValue('photoMinAttachment', undefined)
                        setValue('photoMaxAttachment', undefined)
                      }
                      setValue('isAttachPhoto', e.target.checked)
                    }}
                  />
                }
              />
            </FormGroup>
          </Box>
        </Grid>
        <Grid item xs={7} md={3}>
          <TextField
            id='photoMinAttachment'
            label='Min Attachment'
            type='number'
            fullWidth
            disabled={!watchValue.isAttachPhoto}
            inputProps={{ min: 0, max: watchValue.photoMaxAttachment }}
            {...register('photoMinAttachment', { required: watchValue.isAttachPhoto && 'This is required' })}
            value={watchValue.photoMinAttachment?.toString() ?? ''}
            error={!isEmpty(errors.photoMinAttachment?.message)}
            helperText={errors.photoMinAttachment?.message}
          />
        </Grid>
        <Grid item xs={7} md={3}>
          <TextField
            id='photoMaxAttachment'
            label='Max Attachment'
            type='number'
            fullWidth
            disabled={!watchValue.isAttachPhoto}
            inputProps={{ min: watchValue.photoMinAttachment ?? 0 }}
            {...register('photoMaxAttachment', { required: watchValue.isAttachPhoto && 'This is required' })}
            value={watchValue.photoMaxAttachment?.toString() ?? ''}
            error={!isEmpty(errors.photoMaxAttachment?.message)}
            helperText={errors.photoMaxAttachment?.message}
          />
        </Grid>
      </Grid>

      <Grid container spacing={4} columns={7}>
        <Grid item xs={7} md={1}>
          <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <FormGroup row>
              <FormControlLabel
                label='Video'
                control={
                  <Checkbox
                    checked={watchValue.isAttachVideo}
                    onChange={e => {
                      if (!e.target.checked) {
                        setValue('videoMinAttachment', undefined)
                      }
                      setValue('isAttachVideo', e.target.checked)
                    }}
                  />
                }
              />
            </FormGroup>
          </Box>
        </Grid>
        <Grid item xs={7} md={3}>
          <TextField
            id='videoMinAttachment'
            label='Min Attachment'
            type='number'
            fullWidth
            disabled={!watchValue.isAttachVideo}
            inputProps={{ min: 0 }}
            {...register('videoMinAttachment', { required: watchValue.isAttachVideo && 'This is required' })}
            value={watchValue.videoMinAttachment?.toString() ?? ''}
            error={!isEmpty(errors.videoMinAttachment?.message)}
            helperText={errors.videoMinAttachment?.message}
          />
        </Grid>
      </Grid>

      <Grid container spacing={4} columns={7}>
        <Grid item xs={7} md={1}>
          <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <FormGroup row>
              <FormControlLabel
                label='Document'
                control={
                  <Checkbox
                    checked={watchValue.isAttachDocument}
                    onChange={e => {
                      if (!e.target.checked) {
                        setValue('documentMinAttachment', undefined)
                        setValue('documentMaxAttachment', undefined)
                      }
                      setValue('isAttachDocument', e.target.checked)
                    }}
                  />
                }
              />
            </FormGroup>
          </Box>
        </Grid>
        <Grid item xs={7} md={3}>
          <TextField
            id='documentMinAttachment'
            label='Min Attachment'
            type='number'
            fullWidth
            disabled={!watchValue.isAttachDocument}
            inputProps={{ min: 0, max: watchValue.documentMaxAttachment }}
            {...register('documentMinAttachment', { required: watchValue.isAttachDocument && 'This is required' })}
            value={watchValue.documentMinAttachment?.toString() ?? ''}
            error={!isEmpty(errors.documentMinAttachment?.message)}
            helperText={errors.documentMinAttachment?.message}
          />
        </Grid>
        <Grid item xs={7} md={3}>
          <TextField
            id='documentMaxAttachment'
            label='Max Attachment'
            type='number'
            fullWidth
            disabled={!watchValue.isAttachDocument}
            inputProps={{ min: watchValue.documentMinAttachment ?? 0 }}
            {...register('documentMaxAttachment', { required: watchValue.isAttachDocument && 'This is required' })}
            value={watchValue.documentMaxAttachment?.toString() ?? ''}
            error={!isEmpty(errors.documentMaxAttachment?.message)}
            helperText={errors.documentMaxAttachment?.message}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

export default AttachmentModule
