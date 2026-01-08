import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
  Typography,
  CircularProgress,
  Stack
} from '@mui/material'
import { useMasterCoa, useMasterBranch } from 'src/hooks'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import { IAddFormAttachment } from 'src/types'
import { ControlForm } from '../components/FormControl/index'
import { DeleteOutlined } from '@mui/icons-material'
import Modal from 'src/components/Modal'
interface IProps {
  setFormData: (_val: IAddFormAttachment) => void
  actionBack: (_val: any) => void
  isLoading: boolean
}

export function TabAttachment(props: IProps) {
  const { setFormData, actionBack, isLoading } = props
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [fileFilled, setFileFilled] = useState<boolean>(false)
  const {
    control,
    reset,
    getValues,
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IAddFormAttachment>({
    defaultValues: {}
  })

  const watchAllFields = watch()
  const { data: masterBranch } = useMasterBranch()
  const { data: masterCoa } = useMasterCoa()

  const dataDetail = {
    masterBranch: masterBranch?.data,
    masterCoa: masterCoa?.data
  }

  const toggleModal = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const onSubmit = useCallback(
    (data: IAddFormAttachment) => {
      setFormData(data)
    },
    [setFormData]
  )

  const handleAddRowFile = useCallback(
    (index: number) => {
      if (watchAllFields.detailAttachment?.[index].file) {
        const temp: any = watchAllFields.detailAttachment?.[index]?.file
        setValue(`detailAttachment.${index}.file`, [...temp, ''])
        reset(getValues())
      }
    },
    [getValues, reset, setValue, watchAllFields.detailAttachment]
  )

  const handleRemoveRowFile = useCallback(
    (numberIndex: number, removedIndex: number) => {
      if (watchAllFields.detailAttachment?.[0].file) {
        const temp: any = watchAllFields.detailAttachment?.[numberIndex]?.file
        setValue(
          `detailAttachment.${numberIndex}.file`,
          temp.filter((_: any, fileIndex: number) => {
            return fileIndex !== removedIndex
          })
        )
        reset(getValues())
      }
    },
    [getValues, reset, setValue, watchAllFields.detailAttachment]
  )

  useEffect(() => {
    if (watchAllFields.detailAttachment) {
      watchAllFields.detailAttachment.map((item: any) => {
        if (item.file) {
          item.file.map((item: any) => {
            if (item !== '') {
              setFileFilled(true)
            }
          })
        }
      })
    }
  }, [watchAllFields])

  useEffect(() => {
    dataDetailStore.listDetail.map((_: any, index: number) => {
      setValue(`detailAttachment.${index}.coa_id_`, dataDetailStore.listDetail[index].coa_id_)
      setValue(`detailAttachment.${index}.ms_branch_branch_id`, dataDetailStore.listDetail[index].branch_id)
      setValue(`detailAttachment.${index}.file`, [''])
    })
  }, [])

  const ButtonAdd = useCallback(
    (props: any) => {
      const { index, isDisabled } = props
      return (
        <Button
          size='medium'
          type='button'
          variant='contained'
          disabled={isDisabled}
          onClick={() => handleAddRowFile(index)}
          sx={{
            minHeight: 0,
            minWidth: 0,
            py: '10px',
            px: '15px'
          }}
        >
          Add file
        </Button>
      )
    },
    [handleAddRowFile]
  )

  const ButtonDeleteRowFile = useCallback(
    (props: any) => {
      const { numberIndex, removedIndex } = props
      return (
        <Button
          size='medium'
          type='button'
          variant='contained'
          color='error'
          sx={{
            maxHeight: '38px'
          }}
          onClick={() => handleRemoveRowFile(numberIndex, removedIndex)}
        >
          <DeleteOutlined />
        </Button>
      )
    },
    [handleRemoveRowFile]
  )

  const renderMain = useMemo(() => {
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              zIndex: '2'
            }}
          >
            <CircularProgress />
          </div>
        )}
        {watchAllFields?.detailAttachment?.map(
          (item: any, index2: number) =>
            item.coa_id_ && (
              <Grid container sx={{ mt: -5 }} spacing={5} key={index2} alignItems='flex-end'>
                <Grid item xs={12} sx={{ mb: -5 }}>
                  <Typography variant='h6' gutterBottom>
                    {`Detail ${index2 + 1}`}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                    <Select
                      label='Branch'
                      defaultValue={item.ms_branch_branch_id}
                      {...register(`detailAttachment.${index2}.ms_branch_branch_id`, {
                        required: 'This is required'
                      })}
                      disabled={true}
                    >
                      {dataDetail?.masterBranch?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.branch_id}>
                          {val.branch_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel id='form-layouts-tabs-select-label'>Coa</InputLabel>
                    <Select
                      label='Coa'
                      defaultValue={item.coa_id_}
                      {...register(`detailAttachment.${index2}.coa_id_`, {
                        required: 'This is required'
                      })}
                      disabled={true}
                    >
                      {dataDetail?.masterCoa?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.coa_id}>
                          {val.coa_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                {watchAllFields.detailAttachment?.[index2]?.file &&
                  watchAllFields.detailAttachment?.[index2]?.file.map((item: any, index: number, arr: any) =>
                    index === 0 ? (
                      <Grid key={index} item xs={12} md={5.9} alignItems='flex-end'>
                        <ControlForm
                          name={`detailAttachment.${index2}.file.${index}`}
                          control={control}
                          errors={errors?.detailAttachment?.[index2]?.file?.[index]}
                        />
                      </Grid>
                    ) : (
                      <Grid container spacing={5} sx={{ mt: 0.5 }} key={index} alignItems='flex-end'>
                        <Grid item md={6.1} sx={{ display: { xs: 'none', md: 'block' } }}></Grid>
                        <Grid item xs={12} md={5.9} justifyContent='flex-end' alignItems='flex-end'>
                          <Stack direction='row' spacing={5} justifyContent='end'>
                            <ControlForm
                              name={`detailAttachment.${index2}.file.${index}`}
                              control={control}
                              errors={errors?.detailAttachment?.[index2]?.file?.[index]}
                            />
                            {index + 1 === arr.length ? (
                              <ButtonDeleteRowFile removedIndex={index} numberIndex={index2} />
                            ) : item === '' ? (
                              <ButtonDeleteRowFile removedIndex={index} numberIndex={index2} />
                            ) : null}
                          </Stack>
                        </Grid>
                      </Grid>
                    )
                  )}
                <Grid item xs={12} alignItems='flex-end'>
                  <Stack direction='row' justifyContent='end'>
                    <ButtonAdd
                      index={index2}
                      isDisabled={watchAllFields.detailAttachment[index2]?.file.includes('') ? true : false}
                    />
                  </Stack>
                </Grid>
              </Grid>
            )
        )}
        <Divider />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row-reverse',
            marginTop: 5
          }}
        >
          <Button size='large' type='submit' variant='contained'>
            Submit
          </Button>
          <Button
            size='large'
            type='button'
            sx={{ mr: 2 }}
            variant='outlined'
            color='secondary'
            onClick={fileFilled ? toggleModal : () => actionBack('detail-information')}
          >
            Back
          </Button>
        </Box>
        <Modal
          openModal={openModalAdd}
          title={'Warning'}
          subtitle={'are you sure want to leave this tabs? All progress will be lose'}
          toggle={toggleModal}
          onSubmit={() => actionBack('detail-information')}
          titleButton={'Yes'}
          titleBackButton={'No'}
        />
      </form>
    )
  }, [
    handleSubmit,
    onSubmit,
    isLoading,
    watchAllFields.detailAttachment,
    fileFilled,
    toggleModal,
    openModalAdd,
    register,
    dataDetail?.masterBranch?.result,
    dataDetail?.masterCoa?.result,
    ButtonAdd,
    control,
    errors?.detailAttachment,
    ButtonDeleteRowFile,
    actionBack
  ])

  return renderMain
}

export default TabAttachment
