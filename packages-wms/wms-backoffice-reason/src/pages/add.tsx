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
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { ModuleAccordion } from 'src/components'
import { useForm, Controller } from 'react-hook-form'
import { useGetListModule, useRegisterReason } from 'src/hooks'

/* Type Imports */
import type { ICheckboxChangeParams, IRadioChangeParams } from 'src/components/ModuleAccordion/types'
import type { IPropsAddReason, IReasonFormInput } from 'src/types'

type IProps = {
  dynamicRoute: string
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
    Add New Reason
  </Typography>
]

const AddReasonPage: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [modules, setModules] = useState<IPropsAddReason['modules']>([])

  /* Mutations */
  const {
    mutate: registerReason,
    isSuccess: isRegisteringReasonSuccess,
    isLoading: isRegisteringReason
  } = useRegisterReason()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    handleSubmit,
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

  /* Functions */
  const onCheckboxChange = (params: ICheckboxChangeParams) => {
    const { checked, targetModule } = params

    const target = modules.find(module => module.masterModuleId === targetModule.id)
    if (!target) {
      setModules(prev => [...prev, { masterModuleId: targetModule.id, isActive: checked }])
    } else {
      target.isActive = checked
    }

    if (targetModule.code === 'MISC_OUT') {
      const transferInvestigateModule = listModule?.data.find(parentModule => parentModule.code === 'TV')
      if (transferInvestigateModule) {
        transferInvestigateModule.subModules.forEach(subModule => {
          const isTransferInvestigateMiscOutModule = subModule.code === 'TVMO'
          const target = modules.find(module => module.masterModuleId === subModule.id)
          if (!target) {
            setModules(prev => [
              ...prev,
              { masterModuleId: subModule.id, isActive: isTransferInvestigateMiscOutModule ? checked : false }
            ])
          } else {
            target.isActive = isTransferInvestigateMiscOutModule ? checked : false
          }
        })
      }
    }

    setModules(prev => [...prev])
  }

  const onRadioChange = (params: IRadioChangeParams) => {
    const { checked, targetModule, moduleSiblings } = params

    const target = modules.find(module => module.masterModuleId === targetModule.id)
    if (!target) {
      setModules(prev => [...prev, { masterModuleId: targetModule.id, isActive: checked }])
    } else {
      target.isActive = checked
    }

    moduleSiblings.forEach(siblingModule => {
      const targetModule = modules.find(module => module.masterModuleId === siblingModule.id)
      if (!targetModule) {
        setModules(prev => [...prev, { masterModuleId: siblingModule.id, isActive: false }])
      } else {
        targetModule.isActive = false
      }
    })

    const miscIssuesModule = listModule?.data.find(parentModule => parentModule.code === 'MISC_ISSUE')
    const miscOutModule = miscIssuesModule?.subModules.find(subModule => subModule.code === 'MISC_OUT')
    if (miscOutModule) {
      const isTransferInvestigateMiscOutModule = targetModule.code === 'TVMO'
      const target = modules.find(module => module.masterModuleId === miscOutModule.id)
      if (!target) {
        setModules(prev => [
          ...prev,
          { masterModuleId: miscOutModule.id, isActive: isTransferInvestigateMiscOutModule ? checked : false }
        ])
      } else {
        target.isActive = isTransferInvestigateMiscOutModule ? checked : false
      }
    }

    setModules(prev => [...prev])
  }

  const onSubmit = (data: IReasonFormInput) => {
    registerReason(
      {
        code: data.code,
        name: data.name,
        modules
      },
      {
        onSuccess: response => {
          if (response) {
            router.push(`/wms/reason`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Reason Successfully Added'
              })
            )
          }
        }
      }
    )
  }

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Reason' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='code'
                defaultValue=''
                rules={{ required: true }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    onChange={e => {
                      let newValue = e.target.value
                      if (newValue) newValue = newValue.replace(/[^a-z0-9]/gi, '').toUpperCase()
                      onChange(newValue)
                    }}
                    label='Reason Code'
                    placeholder='Enter Reason Code'
                    error={Boolean(errors.code)}
                    helperText={errors.code ? 'This is required' : ''}
                    fullWidth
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
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    onChange={e => {
                      let newValue = e.target.value
                      if (newValue) newValue = newValue.replace(/[^a-z0-9\s]/gi, '').toUpperCase()
                      onChange(newValue)
                    }}
                    label='Reason Name'
                    placeholder='Enter Reason Name'
                    error={Boolean(errors.name)}
                    helperText={errors.name ? 'This is required' : ''}
                    fullWidth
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
            onCheckboxChange={onCheckboxChange}
            onRadioChange={onRadioChange}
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
            Cancel
          </LoadingButton>
          <LoadingButton
            size='large'
            loading={isRegisteringReason}
            disabled={isRegisteringReasonSuccess}
            variant='contained'
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default AddReasonPage
