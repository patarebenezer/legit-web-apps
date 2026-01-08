/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Button,
  Typography,
  Breadcrumbs,
  Stack,
  TextField,
  Autocomplete
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useForm, Controller } from 'react-hook-form'
import { get, debounce } from 'lodash'
import { useForecastIdDropdown, usePostAnalyzeFc } from 'src/hooks'

/** Types Imports */
import { ITypeListDropdownFcId } from 'src/types'

interface IForm {
  forecast: ITypeListDropdownFcId | null
}

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Home
    </Typography>
  </Link>,
  <Link key='2' href='/wms/demand-planner' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Demand Planner
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Analyze Forecast
  </Typography>
]

const AnalyzeForecastPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()

  /** States */
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [loadingBtn, setLoadingBtn] = useState<boolean>(false)

  /** Stores */
  const {
    control,
    formState: { errors },
    handleSubmit
  } = useForm<IForm>({
    defaultValues: {
      forecast: null
    }
  })

  /** Queries */
  const forecastIdDropdown = useForecastIdDropdown({ search: searchQuery })

  /** Mutaions */
  const { mutateAsync: mutationPostAnalyze } = usePostAnalyzeFc()

  /** Functions */
  const handleSearch = debounce((value: string) => {
    setSearchQuery(value)
  }, 1000)

  const onSubmit = useCallback(
    (dataForm: IForm) => {
      setLoadingBtn(true)
      if (dataForm?.forecast?.analyzeId) {
        router.push(`/wms/demand-planner/analyze/${dataForm?.forecast?.analyzeId}`)
      } else {
        mutationPostAnalyze(
          { id: dataForm?.forecast?.id as string },
          {
            onSuccess(data) {
              setLoadingBtn(false)
              router.push(`/wms/demand-planner/analyze/${data.analyzeId}`)
            }
          }
        )
      }
    },
    [mutationPostAnalyze, router]
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Analyze Forecast' sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }} />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='forecast'
                rules={{ required: { value: true, message: 'This Field Is Required' } }}
                defaultValue={null}
                render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    value={fieldValue}
                    options={forecastIdDropdown?.data?.data || []}
                    getOptionLabel={(options: ITypeListDropdownFcId) => options.forecastCode || ''}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(_, value) => {
                      onChange(value)
                    }}
                    fullWidth
                    renderOption={(props, option) => {
                      return (
                        <li {...props} key={option.id}>
                          {option.forecastCode}
                        </li>
                      )
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Select Forecast Id'
                        label='Select Forecast Id'
                        onChange={e => handleSearch(e.target.value)}
                        onBlur={() => handleSearch('')}
                        error={Boolean(get(errors, 'forecast', null))}
                        helperText={get(errors, 'forecast.message', '')}
                      />
                    )}
                  />
                )}
              />
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant='outlined' color='secondary' onClick={() => router.back()}>
            Cancel
          </Button>
          <LoadingButton variant='contained' loading={loadingBtn} onClick={handleSubmit(onSubmit)}>
            Analyze Forecast
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default AnalyzeForecastPage
