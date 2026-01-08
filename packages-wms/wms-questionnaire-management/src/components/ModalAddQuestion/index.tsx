import { Close } from '@mui/icons-material'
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
import { isEmpty } from 'lodash'
import { useFieldArray, useForm } from 'react-hook-form'
import {
  defaultGreenYellowRed,
  defaultMultipleChoice,
  defaultMultipleChoiceWithScore,
  defaultRangeFlag,
  defaultYesNo,
  listQuestionType
} from 'src/constants'
import { QUESTION_TYPE, IQuestionnaireAnswerType, IQuestionnaireQuestionType } from 'src/types'
import QuestionModule from '../Question'
import { useEffect, useCallback } from 'react'
import AttachmentModule from '../Attachment'

type ModalAddQuestionProps = {
  isOpen: boolean
  onClose: () => void
  setIsFinalSubmit: (val: boolean) => void
  setQuestion: (val: IQuestionnaireQuestionType) => void
}

const ModalAddQuestion = (props: ModalAddQuestionProps) => {
  const { isOpen, onClose, setIsFinalSubmit, setQuestion } = props

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    control,
    reset,
    setError
  } = useForm<IQuestionnaireQuestionType>({
    defaultValues: {
      title: '',
      answerSetting: [],
      isAttachPhoto: false,
      isAttachVideo: false,
      isAttachDocument: false
    }
  })

  const watchValue = watch()

  useFieldArray({ control, name: 'answerSetting' })

  const handleClickBack = () => {
    reset({ title: '', answerSetting: [], isAttachPhoto: false, isAttachVideo: false, isAttachDocument: false })
    onClose()
  }

  const checkIsErrorRange = (data: IQuestionnaireAnswerType[]) => {
    const isError = data.some((e, i) => {
      const errorOverride = Number(data[i + 1]?.answerMin) - Number(e.answerMax) < 1
      const errorVoid = Number(data[i + 1]?.answerMin) - Number(e.answerMax) > 1
      const errorMin = Number(e.answerMax) - Number(e.answerMin) < 2
      const errorMax = Number(e.answerMax) - Number(e.answerMin) > 99
      const errorInvalid = Number(e.answerMin) > Number(e.answerMax)

      if (errorInvalid) {
        setError(`answerSetting.${i}.answerMin`, { type: 'required', message: 'Exceed Max value' })
        setError(`answerSetting.${i}.answerMax`, { type: 'required', message: 'Exceed Min Value' })
      } else if (errorMin) {
        setError(`answerSetting.${i}.answerMin`, { type: 'required', message: 'Minimum range is 3' })
        setError(`answerSetting.${i}.answerMax`, { type: 'required', message: 'Minimum range is 3' })
      } else if (errorMax) {
        setError(`answerSetting.${i}.answerMin`, { type: 'required', message: 'Maximum range is 100' })
        setError(`answerSetting.${i}.answerMax`, { type: 'required', message: 'Maximum range is 100' })
      } else if (errorOverride) {
        setError(`answerSetting.${i}.answerMax`, { type: 'required', message: 'Override value' })
        setError(`answerSetting.${i + 1}.answerMin`, { type: 'required', message: 'Override value' })
      } else if (errorVoid) {
        setError(`answerSetting.${i}.answerMax`, { type: 'required', message: 'No continuous value' })
        setError(`answerSetting.${i + 1}.answerMin`, { type: 'required', message: 'No continuous value' })
      }

      return errorOverride || errorVoid || errorMin || errorMax || errorInvalid
    })

    return isError
  }

  const checkSelectedType = useCallback(
    (type: string) => {
      switch (type) {
        case QUESTION_TYPE.MULTIPLE_CHOICE:
        case QUESTION_TYPE.OPEN_ENDED:
          setValue('answerSetting', defaultMultipleChoice)
          break
        case QUESTION_TYPE.RED_YELLOW_GREEN:
          setValue('answerSetting', defaultGreenYellowRed)
          break
        case QUESTION_TYPE.MULTIPLE_CHOICE_WITH_SCORE:
          setValue('answerSetting', defaultMultipleChoiceWithScore)
          break
        case QUESTION_TYPE.YES_NO:
          setValue('answerSetting', defaultYesNo)
          break
        case QUESTION_TYPE.RANGE_FLAG:
          setValue('answerSetting', defaultRangeFlag)
          break
        default:
          setValue('answerSetting', [])
      }
    },
    [setValue]
  )

  const onSubmit = (data: IQuestionnaireQuestionType) => {
    if (watchValue.type === QUESTION_TYPE.RANGE_FLAG) {
      data.answerSetting.sort((a, b) => (a.answerMin ?? 0) - (b.answerMin ?? 0))
      setValue('answerSetting', data.answerSetting)
      if (!checkIsErrorRange(data.answerSetting)) {
        setQuestion(data)
        reset({
          title: '',
          answerSetting: [],
          isAttachPhoto: false,
          isAttachVideo: false,
          isAttachDocument: false
        })
        onClose()
      }
    } else {
      setQuestion(data)
      reset({
        title: '',
        answerSetting: [],
        isAttachPhoto: false,
        isAttachVideo: false,
        isAttachDocument: false
      })
      onClose()
    }
  }

  useEffect(() => {
    if (watchValue.type) {
      checkSelectedType(watchValue.type)
    }
  }, [checkSelectedType, watchValue.type])

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth='md'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box>Add New Question</Box>
          <IconButton onClick={handleClickBack}>
            <Close />
          </IconButton>
        </DialogTitle>
        <Divider sx={{ m: 0 }} />
        <DialogContent>
          <Grid container spacing={6} columns={2}>
            <Grid item xs={2}>
              <TextField
                id='questionTitle'
                label='Question Title'
                fullWidth
                {...register('title', {
                  required: 'This is required'
                })}
                value={watchValue.title}
                error={!isEmpty(errors.title?.message)}
                helperText={errors.title?.message}
              />
            </Grid>
            <Grid item xs={2} md={1}>
              <Autocomplete
                id='questionType'
                fullWidth
                value={listQuestionType.find(e => e.id === watchValue.type) ?? null}
                options={listQuestionType}
                onChange={(_, value) => setValue('type', value?.id ?? '')}
                getOptionLabel={option => option.name}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderInput={params => (
                  <TextField
                    {...params}
                    label='Choose Question Type'
                    {...register('typeLabel', {
                      required: 'This is required'
                    })}
                    error={!isEmpty(errors.typeLabel?.message)}
                    helperText={errors.typeLabel?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <Divider sx={{ m: 0 }} />
        <DialogContent>
          <QuestionModule
            questionType={watchValue.type}
            answerSetting={watchValue.answerSetting}
            register={register}
            errors={errors}
            setValue={setValue}
          />
          {!isEmpty(watchValue.type) && (
            <AttachmentModule watchValue={watchValue} register={register} errors={errors} setValue={setValue} />
          )}
        </DialogContent>
        <Divider sx={{ m: 0 }} />
        <DialogActions sx={{ justifyContent: 'space-between' }}>
          <Button variant='outlined' onClick={handleClickBack}>
            Back
          </Button>
          <Button variant='contained' type='submit' onClick={() => setIsFinalSubmit(false)}>
            Submit
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default ModalAddQuestion
