/* React Imports */
import React, { useCallback, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Breadcrumbs,
  Stack,
  Typography,
  TextField,
  Divider,
  CardContent,
  Grid,
  Autocomplete,
  Box,
  Button,
  FormGroup,
  FormControlLabel,
  Switch,
  CardActions,
  RadioGroup,
  Radio
} from '@mui/material'

/* Icon Imports */
import { Add, FileDownloadOutlined, NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useEditQuestionnaire, useGetDetailQuestionnaire, useGetListDepartment, useGetListWarehouse } from 'src/hooks'
import { useFieldArray, useForm } from 'react-hook-form'
import {
  FREQUENCY,
  IDepartementType,
  IMasterWarehouseType,
  IPayloadCreateQuestionnaire,
  IPayloadSchedule,
  IPayloadSections,
  IQuestionnaireAnswerType,
  IQuestionnaireFormType,
  IQuestionnaireQuestionType,
  IQuestionnaireSectionType,
  IScheduleType
} from 'src/types'
import { defaultSection, listQuestionType, setPayload } from 'src/constants'
import { isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import scheduleColumn from 'src/columns/scheduleColumn'
import ModalAddSchedule from 'src/components/ModalAddSchedule'
import ModalEditSchedule from 'src/components/ModalEditSchedule'
import sectionColumn from 'src/columns/sectionColumn'
import questionColumn from 'src/columns/questionColumn'
import ModalAddQuestion from 'src/components/ModalAddQuestion'
import ModalEditQuestion from 'src/components/ModalEditQuestion'
import ModalConfirmAction, { ModalCustomProps } from 'src/components/ModalConfirmAction'

type IProps = {
  questionnaireId: string
}

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/wms/questionnaire-management'>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' passHref href='/wms/questionnaire-management'>
    <Typography sx={{ cursor: 'pointer' }}>Questionnaire Management</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Questionnaire Management
  </Typography>
]

const EditQuestinnaireManagement: React.FC<IProps> = props => {
  /* PARAMS */
  const { questionnaireId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [openModalAddSchedule, setOpenModalAddSchedule] = useState<boolean>(false)
  const [openModalEditSchedule, setOpenModalEditSchedule] = useState<boolean>(false)
  const [filteredWarehouse, setFilteredWarehouse] = useState<IMasterWarehouseType[]>([])
  const [selectedSchedule, setSelectedSchedule] = useState<IScheduleType & { idx: number }>({
    masterWarehouses: [],
    type: '',
    repeatOnDay: [],
    repeatOnDate: [],
    startTime: '',
    endTime: '',
    position: -99,
    idx: -99
  })
  const [openModalAddQuestion, setOpenModalAddQuestion] = useState<boolean>(false)
  const [openModalEditQuestion, setOpenModalEditQuestion] = useState<boolean>(false)
  const [isFinalSubmit, setIsFinalSubmit] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<IQuestionnaireQuestionType & { idx: number }>({
    title: '',
    type: '',
    typeLabel: '',
    position: -99,
    answerSetting: [],
    isAttachPhoto: false,
    isAttachVideo: false,
    isAttachDocument: false,
    idx: -99
  })
  const [listWarehouse, setListWarehouse] = useState<IMasterWarehouseType[]>([])
  const [listDepartment, setListDepartment] = useState<IDepartementType[]>([])
  const [openModalConfirmAction, setOpenModalConfirmAction] = useState(false)
  const [modalState, setModalState] = useState<ModalCustomProps>({
    title: '',
    textInfo: ''
  })

  /* Hooks API */
  const { data: detailQuestionnaire } = useGetDetailQuestionnaire(questionnaireId)

  useGetListWarehouse({
    setListWarehouse: data => {
      setListWarehouse(data)
      setFilteredWarehouse(data)
    }
  })

  useGetListDepartment({ setListDepartment })

  const mutationEdit = useEditQuestionnaire()

  /* HOOKS-FORM*/
  const {
    handleSubmit,
    register,
    watch,
    setValue,
    formState: { errors },
    control
  } = useForm<IQuestionnaireFormType>({
    defaultValues: {
      name: '',
      departmentId: '',
      departmentName: '',
      isActive: false,
      isDraft: false,
      schedules: [],
      isPermanent: false,
      startDate: '',
      endDate: '',
      sections: [defaultSection]
    }
  })

  const watchValue = watch()

  useFieldArray({ control, name: 'sections' })

  /* Function */
  const assignSchedules = useCallback(
    (data: IPayloadSchedule[]): IScheduleType[] =>
      data.map(e => ({
        id: e.id,
        masterWarehouses: listWarehouse.filter(warehouse =>
          e.masterWarehouseIds?.some(id => id === warehouse.masterWarehouseId)
        ),
        type: e.type,
        repeatOnDay: e.type === FREQUENCY.WEEKLY ? e.details : [],
        repeatOnDate: e.type === FREQUENCY.MONTHLY ? e.details : [],
        startTime: e.startTime.slice(0, 5),
        endTime: e.endTime.slice(0, 5),
        position: e.position
      })),
    [listWarehouse]
  )

  const assignSections = useCallback(
    (data: IPayloadSections[]): IQuestionnaireSectionType[] =>
      data.map(e => ({
        id: e.id,
        name: e.name,
        position: e.position,
        questions: e.questions.map(
          (q): IQuestionnaireQuestionType => ({
            id: q.id,
            title: q.title,
            type: q.type,
            typeLabel: listQuestionType.find(e => e.id === q.type)?.name ?? '',
            position: q.position,
            answerSetting: JSON.parse(q.answerSetting) as IQuestionnaireAnswerType[],
            isAttachPhoto: q.photoMinAttachment > 0 || q.photoMaxAttachment > 0,
            photoMinAttachment: q.photoMinAttachment,
            photoMaxAttachment: q.photoMaxAttachment,
            isAttachVideo: q.videoMinAttachment > 0,
            videoMinAttachment: q.videoMinAttachment,
            isAttachDocument: q.documentMinAttachment > 0 || q.documentMaxAttachment > 0,
            documentMinAttachment: q.documentMinAttachment,
            documentMaxAttachment: q.documentMaxAttachment
          })
        )
      })),
    []
  )

  const assignData = useCallback(
    (data: IPayloadCreateQuestionnaire) => {
      setValue('id', data.id)
      setValue('name', data.name)
      setValue('departmentId', data.departmentId)
      setValue('departmentName', listDepartment.find(e => e.id === data.departmentId)?.name ?? '')
      setValue('isActive', data.isActive)
      setValue('isDraft', data.isDraft)
      setValue('schedules', assignSchedules(data.schedules))
      setValue('isPermanent', data.isPermanent)
      setValue('startDate', data.startDate)
      setValue('endDate', data.endDate ?? '')
      setValue('sections', assignSections(data.sections))
    },
    [assignSchedules, assignSections, listDepartment, setValue]
  )

  const filterWarehouse = useCallback(() => {
    const filtered = listWarehouse.filter(
      e =>
        !watchValue.schedules.some(schedule =>
          schedule.masterWarehouses.some(warehouse => warehouse.masterWarehouseId === e.masterWarehouseId)
        )
    )
    setFilteredWarehouse(filtered)
  }, [listWarehouse, watchValue.schedules])

  const handleEditSchedule = (idx: number, data: IScheduleType) => {
    setSelectedSchedule({ ...data, idx })
    setOpenModalEditSchedule(true)
  }

  const handleRemoveSchedule = (idx: number) => {
    const filtered = watchValue.schedules.filter((_, i) => i !== idx)
    const mapPosition = filtered.map((e, i) => ({ ...e, position: i + 1 }))
    setValue('schedules', mapPosition)
  }

  const handleAddSection = () => {
    setValue('sections', [...watchValue.sections, { ...defaultSection, position: watchValue.sections.length + 1 }])
  }

  const handleDuplicateSection = (idx: number) => {
    const copied = watchValue.sections[idx]
    const clearId = copied.questions.map(e => ({ ...e, id: undefined }))
    copied.questions = clearId
    setValue('sections', [
      ...watchValue.sections,
      { ...copied, position: watchValue.sections.length + 1, id: undefined }
    ])
  }

  const handleRemoveSection = (idx: number) => {
    setOpenModalConfirmAction(true)
    setModalState({
      title: `Delete section?`,
      textInfo: 'Deleting this section will also remove the quesionnaire that is associated with it.',
      negativeText: 'Check Again',
      negativeColor: 'primary',
      negativeVariant: 'text',
      negativeAction: () => setOpenModalConfirmAction(false),
      positiveText: 'Delete',
      positiveColor: 'error',
      positiveVariant: 'contained',
      positiveAction: () => {
        setOpenModalConfirmAction(false)
        const filtered = watchValue.sections.filter((_, i) => i !== idx)
        const mapPosition = filtered.map((e, i) => ({ ...e, position: i + 1 }))
        setValue('sections', mapPosition)
      }
    })
  }

  const handleEditQuestion = (val: IQuestionnaireQuestionType, idx: number) => {
    setSelectedQuestion({ ...val, idx })
    setOpenModalEditQuestion(true)
  }

  const handleDuplicateQuestion = (idxSection: number, idxQuestion: number) => {
    const temp = watchValue.sections.map(e => e)
    const copied = temp[idxSection].questions[idxQuestion]
    temp[idxSection].questions = [
      ...temp[idxSection].questions,
      { ...copied, position: temp[idxSection].questions.length + 1, id: undefined }
    ]

    setValue('sections', temp)
  }

  const handleRemoveQuestion = (idxSection: number, idxQuestion: number) => {
    setOpenModalConfirmAction(true)
    setModalState({
      title: `Delete question?`,
      textInfo: 'Are you sure want to delete this question?',
      negativeText: 'Check Again',
      negativeColor: 'primary',
      negativeVariant: 'text',
      negativeAction: () => setOpenModalConfirmAction(false),
      positiveText: 'Delete',
      positiveColor: 'error',
      positiveVariant: 'contained',
      positiveAction: () => {
        setOpenModalConfirmAction(false)
        const temp = watchValue.sections.map(e => e)
        const filtered = temp[idxSection].questions.filter((_, i) => i !== idxQuestion)
        const mapPosition = filtered.map((e, i) => ({ ...e, position: i + 1 }))
        temp[idxSection].questions = mapPosition
        setValue('sections', temp)
      }
    })
  }

  const handleClickCancel = () => {
    setOpenModalConfirmAction(true)
    setModalState({
      title: 'Cancel?',
      textInfo: 'Are you sure to cancel? any changes will be discarded',
      negativeText: 'No',
      negativeColor: 'primary',
      negativeVariant: 'contained',
      negativeAction: () => setOpenModalConfirmAction(false),
      positiveText: 'Yes',
      positiveColor: 'primary',
      positiveVariant: 'outlined',
      positiveAction: () => {
        setOpenModalConfirmAction(false)
        router.push(`/wms/questionnaire-management`)
      }
    })
  }

  const onSubmit = (data: IQuestionnaireFormType) => {
    if (isFinalSubmit) {
      if (isEmpty(data.schedules)) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Please set outlet schedules'
          })
        )
      } else if (isEmpty(data.sections)) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Please add at least 1 section and 1 question'
          })
        )
      } else if (data.sections.some(e => isEmpty(e.questions))) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Please add at least 1 question in each section'
          })
        )
      } else {
        const payload: IPayloadCreateQuestionnaire = setPayload(data, !watchValue.isActive)
        mutationEdit.mutate(payload, {
          onSuccess(data) {
            if (data) {
              router.push(`/wms/questionnaire-management`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Questionnaire Successfully Edited'
                })
              )
            }
          }
        })
      }
    }
  }

  /* Effects */
  useEffect(() => {
    if (!isEmpty(detailQuestionnaire) && !isEmpty(listDepartment) && !isEmpty(listWarehouse)) {
      assignData(detailQuestionnaire)
    }
  }, [assignData, detailQuestionnaire, listDepartment, listWarehouse])

  useEffect(() => {
    filterWarehouse()
  }, [filterWarehouse])

  const renderSectionName = (idx: number) => {
    return (
      <TextField
        id={`sectionName${idx}`}
        label='Input Section Name'
        fullWidth
        sx={{ minWidth: 100 }}
        {...register(`sections.${idx}.name`, {
          required: 'This is required'
        })}
        value={watchValue.sections[idx].name}
        error={!isEmpty(errors.sections?.[idx]?.name?.message)}
        helperText={errors.sections?.[idx]?.name?.message}
      />
    )
  }

  const renderQuestionnaireInfo = () => (
    <Card sx={{ mb: 6 }}>
      <CardHeader title='Edit Questionnaire Management' />
      <Divider sx={{ m: 0 }} />
      <CardContent>
        <Typography fontWeight='600' mb={4}>
          Questionaire name
        </Typography>
        <Grid container spacing={6} columns={2} mb={6}>
          <Grid item xs={2} sm={1}>
            <TextField
              id='questionnaireName'
              label='Questionnaire Name'
              fullWidth
              {...register('name', {
                required: 'This is required'
              })}
              value={watchValue.name}
              error={!isEmpty(errors.name?.message)}
              helperText={errors.name?.message}
            />
          </Grid>
          <Grid item xs={2} sm={1}>
            <Autocomplete
              id='departmentId'
              fullWidth
              value={listDepartment.find(e => e.id === watchValue.departmentId) ?? null}
              options={listDepartment}
              onChange={(_, value) => setValue('departmentId', value?.id ?? '')}
              getOptionLabel={option => option.name}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              renderInput={params => (
                <TextField
                  {...params}
                  label='Department'
                  {...register('departmentName', {
                    required: isEmpty(watchValue.departmentId) && 'This is required'
                  })}
                  error={!isEmpty(errors.departmentName?.message)}
                  helperText={errors.departmentName?.message}
                />
              )}
              renderOption={(props, option) => (
                <li {...props} key={option.id}>
                  {option.name}
                </li>
              )}
            />
          </Grid>
        </Grid>

        <Grid container spacing={6} columns={2} mb={6}>
          <Grid item xs={2}>
            <Typography>Status</Typography>
            <RadioGroup
              row
              name='isActive'
              value={watchValue.isActive}
              onChange={e => setValue('isActive', e.target.value === 'true')}
            >
              <FormControlLabel value={true} control={<Radio />} label='Active' />
              <FormControlLabel value={false} control={<Radio />} label='Inactive' />
            </RadioGroup>
          </Grid>
        </Grid>

        <Typography fontWeight='600' mb={4}>
          Outlet and Schedule
        </Typography>
        <MaterialReactTable
          data={watchValue.schedules}
          columns={scheduleColumn(handleEditSchedule, handleRemoveSchedule)}
          renderBottomToolbar={
            <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
              <Button
                variant='outlined'
                color='secondary'
                startIcon={<Add />}
                fullWidth
                onClick={() => setOpenModalAddSchedule(true)}
              >
                Add Schedule
              </Button>
            </Box>
          }
          renderEmptyRowsFallback={() => <Box></Box>}
          enablePagination={false}
          enableTopToolbar={false}
          enableColumnActions={false}
          muiTableBodyRowProps={{ sx: { backgroundColor: 'transparent' } }}
        />
        <ModalAddSchedule
          isOpen={openModalAddSchedule}
          onClose={() => setOpenModalAddSchedule(false)}
          listWarehouse={filteredWarehouse}
          onAddSchedule={data => setValue('schedules', [...watchValue.schedules, data])}
          scheduleTotal={watchValue.schedules.length}
        />
        <ModalEditSchedule
          isOpen={openModalEditSchedule}
          onClose={() => setOpenModalEditSchedule(false)}
          listWarehouse={[...selectedSchedule.masterWarehouses, ...filteredWarehouse]}
          selectedSchedule={selectedSchedule}
          onEditSchedule={(data, idx) => {
            const temp = watchValue.schedules.map(e => e)
            temp[idx] = data
            setValue('schedules', temp)
          }}
        />

        <Typography fontWeight='600' mt={6}>
          Effective Date
        </Typography>
        <FormGroup row sx={{ my: 2 }}>
          <FormControlLabel
            label='Permanent Questionnaire'
            labelPlacement='start'
            control={
              <Switch
                checked={watchValue.isPermanent}
                onChange={e => {
                  setValue('isPermanent', e.target.checked)
                  setValue('endDate', '')
                }}
              />
            }
          />
        </FormGroup>
        <Grid container spacing={6} columns={2}>
          <Grid item xs={2} md={1}>
            <TextField
              id='effectiveStartDate'
              label='Stat Date'
              type='date'
              fullWidth
              {...register('startDate', {
                required: 'This is required'
              })}
              inputProps={{ max: watchValue.endDate }}
              InputLabelProps={{ shrink: true }}
              error={!isEmpty(errors.startDate?.message)}
              helperText={errors.startDate?.message}
            />
          </Grid>
          <Grid item xs={2} md={1}>
            <TextField
              id='effectiveEndDate'
              label='End Date'
              type='date'
              disabled={watchValue.isPermanent}
              fullWidth
              {...register('endDate', {
                required: !watchValue.isPermanent && 'This is required'
              })}
              inputProps={{ min: watchValue.startDate }}
              InputLabelProps={{ shrink: true }}
              error={!isEmpty(errors.endDate?.message)}
              helperText={errors.endDate?.message}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )

  const renderQuestionnaire = () => (
    <Card>
      <CardContent>
        <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography fontWeight='600'>Add Question</Typography>
          <Button variant='outlined' color='secondary' startIcon={<FileDownloadOutlined />}>
            Import Question
          </Button>
        </Box>
        <MaterialReactTable
          data={watchValue.sections ?? []}
          columns={sectionColumn(renderSectionName, handleDuplicateSection, handleRemoveSection)}
          renderBottomToolbar={
            <Box sx={{ p: 4, display: 'flex' }}>
              <Button variant='outlined' color='secondary' startIcon={<Add />} onClick={handleAddSection}>
                Add More Section
              </Button>
            </Box>
          }
          renderEmptyRowsFallback={() => <Box></Box>}
          enablePagination={false}
          enableTopToolbar={false}
          enableColumnActions={false}
          enableRowOrdering
          muiTableBodyRowProps={{ sx: { backgroundColor: 'transparent' } }}
          muiTableBodyRowDragHandleProps={({ table }) => ({
            onDragEnd: () => {
              const { draggingRow, hoveredRow } = table.getState()
              if (hoveredRow && draggingRow) {
                const temp = watchValue.sections.map(e => e)
                temp.splice(
                  (hoveredRow as MRT_Row<IQuestionnaireSectionType>).index,
                  0,
                  temp.splice(draggingRow.index, 1)[0]
                )
                const mapPosition = temp.map((e, i) => ({ ...e, position: i + 1 }))
                setValue('sections', mapPosition)
              }
            }
          })}
          renderDetailPanel={({ row }) => (
            <Card>
              <MaterialReactTable
                columns={questionColumn(handleEditQuestion, handleDuplicateQuestion, handleRemoveQuestion, row.index)}
                data={row.original.questions}
                renderBottomToolbar={
                  <Box sx={{ p: 4, display: 'flex' }}>
                    <Button
                      variant='outlined'
                      color='secondary'
                      startIcon={<Add />}
                      fullWidth
                      onClick={() => setOpenModalAddQuestion(true)}
                    >
                      Add Question
                    </Button>
                  </Box>
                }
                renderEmptyRowsFallback={() => <Box></Box>}
                enablePagination={false}
                enableTopToolbar={false}
                enableColumnActions={false}
                enableRowOrdering
                muiTableBodyRowProps={{ sx: { backgroundColor: 'transparent' } }}
                muiTableBodyRowDragHandleProps={({ table }) => ({
                  onDragEnd: () => {
                    const { draggingRow, hoveredRow } = table.getState()
                    if (hoveredRow && draggingRow) {
                      const temp = watchValue.sections.map(e => e)
                      temp[row.index].questions.splice(
                        (hoveredRow as MRT_Row<IQuestionnaireSectionType>).index,
                        0,
                        temp[row.index].questions.splice(draggingRow.index, 1)[0]
                      )
                      temp[row.index].questions = temp[row.index].questions.map((e, i) => ({ ...e, position: i + 1 }))
                      setValue('sections', temp)
                    }
                  }
                })}
              />
              <ModalAddQuestion
                isOpen={openModalAddQuestion}
                onClose={() => setOpenModalAddQuestion(false)}
                setIsFinalSubmit={setIsFinalSubmit}
                setQuestion={val =>
                  setValue(`sections.${row.index}.questions`, [
                    ...row.original.questions,
                    { ...val, position: row.original.questions.length + 1 }
                  ])
                }
              />
              <ModalEditQuestion
                isOpen={openModalEditQuestion}
                onClose={() => setOpenModalEditQuestion(false)}
                setIsFinalSubmit={setIsFinalSubmit}
                setQuestion={(val, idx) => {
                  const temp = row.original.questions.map(e => e)
                  temp[idx] = val
                  setValue(`sections.${row.index}.questions`, temp)
                }}
                selectedQuestion={selectedQuestion}
              />
            </Card>
          )}
        />
      </CardContent>
      <CardActions sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant='outlined' onClick={handleClickCancel}>
          Cancel
        </Button>
        <Button
          type='submit'
          variant='contained'
          onClick={() => setIsFinalSubmit(true)}
          disabled={mutationEdit.isLoading}
        >
          Submit
        </Button>
      </CardActions>
    </Card>
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <form onSubmit={handleSubmit(onSubmit)}>
        {renderQuestionnaireInfo()}
        {renderQuestionnaire()}
      </form>
      <ModalConfirmAction
        isOpen={openModalConfirmAction}
        onClose={() => setOpenModalConfirmAction(false)}
        {...modalState}
      />
    </Stack>
  )
}

export default EditQuestinnaireManagement
