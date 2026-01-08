import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, Card, CardHeader, FormControl, Grid, Skeleton, TextField } from '@mui/material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { FormSearchGRType } from 'src/types'
import { useGetListSites } from 'src/hooks'

interface IProps {
  actionSearch: (val: any) => void
  actionReset: () => void
  setActionFormTemp: (val: any) => void
}

export function FormSearchGR(props: IProps) {
  const { actionSearch, actionReset, setActionFormTemp } = props
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Check GR')?.payload

  const [siteValue, setSiteValue] = useState<any>(null)

  const getListSites = useGetListSites()
  const { data: listSites } = getListSites

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue
    // formState: { errors }
  } = useForm<FormSearchGRType>({
    defaultValues: {}
  })

  const wathcField = watch()

  const requiredFields = [wathcField.site_code, wathcField.po_num]
  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  useEffect(() => {
    setValue('po_num', activeTabData?.formActionSearch?.po_num ? activeTabData?.formActionSearch?.po_num : '')
    setValue('site_code', activeTabData?.formActionSearch?.site_code ? activeTabData?.formActionSearch?.site_code : '')
    setSiteValue(activeTabData?.formActionSearch?.siteValue ? activeTabData?.formActionSearch?.siteValue : null)
  }, [
    activeTabData?.formActionSearch?.po_num,
    activeTabData?.formActionSearch?.siteValue,
    activeTabData?.formActionSearch?.site_code,
    setValue
  ])

  const onSubmit = useCallback(
    (data: any) => {
      actionSearch(data)
    },
    [actionSearch]
  )

  useEffect(() => {
    const data = {
      po_num: wathcField.po_num,
      site_code: wathcField.site_code,
      siteValue
    }
    setActionFormTemp(data)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteValue, wathcField.po_num, wathcField.site_code])

  const onResetField = useCallback(() => {
    reset({
      site_code: '',
      po_num: ''
    })
    setSiteValue(null)
  }, [reset])

  const RenderMain = useMemo(() => {
    return (
      <Card sx={{ paddingBottom: 5 }}>
        <CardHeader title='Search GR' />

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3} paddingX={3} paddingY={1}>
            <Grid item xs={12} md={4}>
              {!!!listSites ? (
                <Grid item xs={12}>
                  <Skeleton height={65} />
                </Grid>
              ) : (
                <Grid item xs={12} mb={4}>
                  <Autocomplete
                    id='check_gr_site_code'
                    disablePortal
                    disableClearable
                    limitTags={2}
                    value={siteValue}
                    options={
                      listSites?.map((e: any) => ({
                        ...e,
                        siteLabel: `${e?.site_code} - ${e?.site_name}`
                      })) || []
                    }
                    onChange={(_, values) => {
                      setValue('site_code', values.site_code)
                      setSiteValue(values)
                    }}
                    isOptionEqualToValue={(option, value) => option?.site_code === value?.site_code}
                    getOptionLabel={(options: any) => options?.siteLabel || options}
                    renderOption={(props, option) => {
                      return (
                        <li {...props} key={option?.site_code}>
                          {option?.siteLabel}
                        </li>
                      )
                    }}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Site'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Site'
                        color='primary'
                      />
                    )}
                  />
                </Grid>
              )}

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Grid item xs={12} md={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='PO Num'
                      fullWidth
                      multiline
                      id='po-num'
                      placeholder='Enter PO Num'
                      {...register('po_num')}
                      InputLabelProps={{ shrink: true }}
                      color='primary'
                      onKeyPress={event => {
                        if (!/[0-9o-pO-P]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                    />
                  </Grid>
                </FormControl>
              </Grid>
            </Grid>
            <Grid item xs={12} md={12} mt={2}>
              <Box display={'flex'} gap={5}>
                <Button
                  color='primary'
                  variant='outlined'
                  size='medium'
                  disabled={totalFields !== completedFields}
                  onClick={() => {
                    onResetField()
                    actionReset()
                  }}
                >
                  Reset
                </Button>

                <Button
                  color='primary'
                  variant='contained'
                  size='medium'
                  type='submit'
                  disabled={totalFields !== completedFields}
                >
                  Search
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Card>
    )
  }, [
    handleSubmit,
    onSubmit,
    listSites,
    siteValue,
    register,
    totalFields,
    completedFields,
    setValue,
    onResetField,
    actionReset
  ])

  return RenderMain
}

export default FormSearchGR
