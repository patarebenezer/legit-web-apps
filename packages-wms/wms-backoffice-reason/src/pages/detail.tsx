/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import {
  Stack,
  Breadcrumbs,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  TextField,
  Typography
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { useGetDetailReason, useGetListModule } from 'src/hooks'

/* Type Imports */
import type { IPropsAddReason, IReasonFormInput } from 'src/types'
import { ModuleAccordion } from 'src/components'

type IProps = {
  masterReasonId: string
}

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/wms/reason'>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' passHref href='/wms/reason'>
    <Typography sx={{ cursor: 'pointer' }}>Reason</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Reason
  </Typography>
]

const EditReasonPage: React.FC<IProps> = props => {
  const { masterReasonId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [modules, setModules] = useState<IPropsAddReason['modules']>([])

  /* Hooks */
  const router = useRouter()
  const {
    control,
    setValue,
    formState: { errors }
  } = useForm<IReasonFormInput>({
    values: {
      code: '',
      name: ''
    }
  })

  /* Queries */
  const dataListModule = useGetListModule()
  const { data: listModule } = dataListModule

  const dataDetailReason = useGetDetailReason({ masterReasonId })
  const { data: reasonDetail, isSuccess: isFetchingDetailReasonSuccess } = dataDetailReason

  /* Effects */
  useEffect(() => {
    if (isFetchingDetailReasonSuccess) {
      setValue('code', reasonDetail.code)
      setValue('name', reasonDetail.name)
      setModules(
        reasonDetail.modules.map(module => ({ masterModuleId: module.masterModuleId, isActive: module.isActive }))
      )
    }
  }, [setValue, isFetchingDetailReasonSuccess, reasonDetail])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title={`Reason: ${reasonDetail?.name || '-'}`} />
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='code'
                defaultValue=''
                rules={{ required: true }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label='Reason Code'
                    placeholder='Enter Reason Code'
                    error={Boolean(errors.code)}
                    helperText={errors.code ? 'This is required' : ''}
                    fullWidth
                    disabled
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='name'
                defaultValue=''
                rules={{ required: true }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label='Reason Name'
                    placeholder='Enter Reason Name'
                    error={Boolean(errors.name)}
                    helperText={errors.name ? 'This is required' : ''}
                    fullWidth
                    disabled
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography>Apply To</Typography>
            </Grid>
          </Grid>
        </CardContent>
        {listModule?.data.map((module, index) => (
          <ModuleAccordion
            key={index}
            index={index}
            totalModule={listModule.data.length}
            currentModule={module}
            formModules={modules}
            onCheckboxChange={() => true}
            onRadioChange={() => {}}
            disabled
          />
        ))}
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            size='large'
            variant='outlined'
            loading={isNavigatingBack}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            Back
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default EditReasonPage
