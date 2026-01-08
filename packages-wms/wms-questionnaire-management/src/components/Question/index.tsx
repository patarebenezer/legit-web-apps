import { Add, DeleteOutline } from '@mui/icons-material'
import { Alert, Box, Button, Grid, IconButton, MenuItem, Select, TextField, Typography } from '@mui/material'
import { capitalize, isEmpty } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import rangeFlagColumn from 'src/columns/rangeFlagColumn'
import { COLOR_FLAG, QUESTION_TYPE, IQuestionnaireAnswerType, IQuestionnaireQuestionType } from 'src/types'

type QuestionModuleProps = {
  questionType: string | QUESTION_TYPE
  answerSetting: IQuestionnaireAnswerType[]
  register: UseFormRegister<IQuestionnaireQuestionType>
  errors: FieldErrors<IQuestionnaireQuestionType>
  setValue: UseFormSetValue<IQuestionnaireQuestionType>
}

const colorFlag = [COLOR_FLAG.GREEN, COLOR_FLAG.YELLOW, COLOR_FLAG.RED]

const QuestionModule = (props: QuestionModuleProps) => {
  const { questionType, answerSetting, register, errors, setValue } = props

  const setColor = (label?: string) => {
    if (label === COLOR_FLAG.GREEN) {
      return 'success'
    } else if (label === COLOR_FLAG.YELLOW) {
      return 'warning'
    }

    return 'error'
  }

  const handleRemoveRow = (idx: number) => {
    const filtered = answerSetting.filter((_, i) => i !== idx)
    const mapPosition = filtered.map((e, i) => ({ ...e, answerSeq: i + 1 }))
    setValue('answerSetting', mapPosition)
  }

  const renderDropdownColor = (idx: number) => {
    return (
      <Select
        value={answerSetting[idx].answerColor ?? COLOR_FLAG.GREEN}
        onChange={e => setValue(`answerSetting.${idx}.answerColor`, e.target.value)}
        id={`answerColor${idx}`}
        autoWidth
        sx={{ minWidth: 200 }}
      >
        {colorFlag.map(item => (
          <MenuItem key={item} value={item}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={theme => ({
                  width: 30,
                  height: 30,
                  borderRadius: '4px',
                  backgroundColor: theme.palette[setColor(item)].main
                })}
              />
              <Typography>{capitalize(item)} Flag</Typography>
            </Box>
          </MenuItem>
        ))}
      </Select>
    )
  }

  const renderMultipleChoice = () => {
    const handleAddChoice = () => {
      setValue('answerSetting', [...answerSetting, { answerDesc: '', answerSeq: answerSetting.length + 1 }])
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Typography>Multiple Choice List</Typography>
        {answerSetting.map((item, index) => (
          <Grid key={index.toString()} container spacing={4} columns={7}>
            <Grid item xs={7} md={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                <Typography>Choice {index + 1}</Typography>
              </Box>
            </Grid>
            <Grid item xs={7} md={6}>
              <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <TextField
                  id={`answerDesc${index}`}
                  label='Answer Label'
                  fullWidth
                  {...register(`answerSetting.${index}.answerDesc`, { required: 'This is required' })}
                  value={item.answerDesc ?? ''}
                  error={!isEmpty(errors.answerSetting?.[index]?.answerDesc?.message)}
                  helperText={errors.answerSetting?.[index]?.answerDesc?.message}
                />
                <IconButton
                  sx={{ width: 40, height: 40 }}
                  disabled={answerSetting.length <= 1}
                  onClick={() => handleRemoveRow(index)}
                >
                  <DeleteOutline />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        ))}
        <Grid container spacing={4} columns={7}>
          <Grid item xs={0} md={1}></Grid>
          <Grid item xs={7} md={6}>
            <Button
              variant='outlined'
              color='secondary'
              startIcon={<Add />}
              onClick={handleAddChoice}
              disabled={answerSetting.length >= 10}
            >
              Add More Choice
            </Button>
          </Grid>
        </Grid>
      </Box>
    )
  }

  const renderGreenYellowRed = () => {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {answerSetting.map((item, index) => (
          <Grid key={index.toString()} container spacing={4} columns={7}>
            <Grid item xs={7} md={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                <Typography>{capitalize(item.answerColor)}</Typography>
              </Box>
            </Grid>
            <Grid item xs={7} md={6}>
              <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <Box
                  sx={theme => ({
                    width: 56,
                    height: 56,
                    p: 4,
                    border: 1,
                    borderRadius: '8px',
                    borderColor: theme.palette.grey[400]
                  })}
                >
                  <Box
                    sx={theme => ({
                      width: '100%',
                      height: '100%',
                      borderRadius: '4px',
                      backgroundColor: theme.palette[setColor(item.answerColor)].main
                    })}
                  />
                </Box>
                <TextField
                  id={`answerDesc${index}`}
                  label='Answer Label'
                  fullWidth
                  {...register(`answerSetting.${index}.answerDesc`, { required: 'This is required' })}
                  value={item.answerDesc ?? ''}
                  error={!isEmpty(errors.answerSetting?.[index]?.answerDesc?.message)}
                  helperText={errors.answerSetting?.[index]?.answerDesc?.message}
                />
              </Box>
            </Grid>
          </Grid>
        ))}
      </Box>
    )
  }

  const renderMultipleChoiceWithScore = () => {
    const handleAddChoice = () => {
      setValue('answerSetting', [
        ...answerSetting,
        { answerDesc: '', answerColor: COLOR_FLAG.GREEN, answerSeq: answerSetting.length + 1 }
      ])
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {answerSetting.map((item, index) => (
          <Grid key={index.toString()} container spacing={4} columns={7}>
            <Grid item xs={7} md={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                <Typography>Choice {index + 1}</Typography>
              </Box>
            </Grid>
            <Grid item xs={7} md={6}>
              <Box
                sx={theme => ({
                  display: 'flex',
                  gap: 4,
                  alignItems: 'center',
                  [theme.breakpoints.down('md')]: { flexWrap: 'wrap' }
                })}
              >
                {renderDropdownColor(index)}
                <TextField
                  id={`answerDesc${index}`}
                  label='Answer Label'
                  fullWidth
                  {...register(`answerSetting.${index}.answerDesc`, { required: 'This is required' })}
                  value={item.answerDesc ?? ''}
                  error={!isEmpty(errors.answerSetting?.[index]?.answerDesc?.message)}
                  helperText={errors.answerSetting?.[index]?.answerDesc?.message}
                />
                <TextField
                  id={`answerScore${index}`}
                  label='Score'
                  type='number'
                  sx={{ width: 160 }}
                  inputProps={{ min: 0, max: 100 }}
                  {...register(`answerSetting.${index}.answerScore`, { required: 'This is required' })}
                  value={item.answerScore?.toString() ?? ''}
                  error={!isEmpty(errors.answerSetting?.[index]?.answerScore?.message)}
                  helperText={errors.answerSetting?.[index]?.answerScore?.message}
                />
                <IconButton
                  sx={{ width: 40, height: 40 }}
                  disabled={answerSetting.length <= 1}
                  onClick={() => handleRemoveRow(index)}
                >
                  <DeleteOutline />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        ))}
        <Grid container spacing={4} columns={7}>
          <Grid item xs={0} md={1}></Grid>
          <Grid item xs={7} md={6}>
            <Button
              variant='outlined'
              color='secondary'
              startIcon={<Add />}
              onClick={handleAddChoice}
              disabled={answerSetting.length >= 10}
            >
              Add More Choice
            </Button>
          </Grid>
        </Grid>
      </Box>
    )
  }

  const renderOpenEnded = () => {
    return (
      <Box>
        <Alert severity='info'>Open ended questions require users to write answers in the comments field</Alert>
      </Box>
    )
  }

  const renderRangeFlag = () => {
    const handleAddRow = () => {
      setValue('answerSetting', [
        ...answerSetting,
        { answerColor: COLOR_FLAG.GREEN, answerSeq: answerSetting.length + 1 }
      ])
    }

    const renderMin = (idx: number) => {
      return (
        <TextField
          id={`answerMin${idx}`}
          label='Min'
          type='number'
          sx={{ width: 160 }}
          {...register(`answerSetting.${idx}.answerMin`, { required: 'This is required' })}
          value={answerSetting[idx].answerMin?.toString() ?? ''}
          error={!isEmpty(errors.answerSetting?.[idx]?.answerMin?.message)}
          helperText={errors.answerSetting?.[idx]?.answerMin?.message}
        />
      )
    }

    const renderMax = (idx: number) => {
      return (
        <TextField
          id={`answerMax${idx}`}
          label='Max'
          type='number'
          sx={{ width: 160 }}
          {...register(`answerSetting.${idx}.answerMax`, { required: 'This is required' })}
          value={answerSetting[idx].answerMax?.toString() ?? ''}
          error={!isEmpty(errors.answerSetting?.[idx]?.answerMax?.message)}
          helperText={errors.answerSetting?.[idx]?.answerMax?.message}
        />
      )
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <MaterialReactTable
          data={answerSetting}
          columns={rangeFlagColumn(
            renderDropdownColor,
            renderMin,
            renderMax,
            handleRemoveRow,
            answerSetting.length <= 1
          )}
          enableTopToolbar={false}
          enablePagination={false}
          enableBottomToolbar={false}
          enableTableHead={false}
          enableRowOrdering
          muiTableBodyRowProps={{ sx: { backgroundColor: 'transparent' } }}
          muiTableBodyRowDragHandleProps={({ table }) => ({
            onDragEnd: () => {
              const { draggingRow, hoveredRow } = table.getState()
              if (hoveredRow && draggingRow) {
                const temp = answerSetting.map(e => e)
                temp.splice(
                  (hoveredRow as MRT_Row<IQuestionnaireAnswerType>).index,
                  0,
                  temp.splice(draggingRow.index, 1)[0]
                )
                const sequencing = temp.map((e, i) => ({ ...e, answerSeq: i + 1 }))
                setValue('answerSetting', sequencing)
              }
            }
          })}
        />
        <Button variant='outlined' color='secondary' startIcon={<Add />} onClick={handleAddRow}>
          Add More Flag
        </Button>
      </Box>
    )
  }

  switch (questionType) {
    case QUESTION_TYPE.MULTIPLE_CHOICE:
      return renderMultipleChoice()
    case QUESTION_TYPE.RED_YELLOW_GREEN:
    case QUESTION_TYPE.YES_NO:
      return renderGreenYellowRed()
    case QUESTION_TYPE.MULTIPLE_CHOICE_WITH_SCORE:
      return renderMultipleChoiceWithScore()
    case QUESTION_TYPE.OPEN_ENDED:
      return renderOpenEnded()
    case QUESTION_TYPE.RANGE_FLAG:
      return renderRangeFlag()
    default:
      return null
  }
}

export default QuestionModule
