/* React Imports */
import React from 'react'

/* MUI Imports */
import { Autocomplete, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'

/* Third Party Imports */
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import { Controller, useForm } from 'react-hook-form'

/* Type Imports */
import type { IListSite, IFormValues } from './types'
import { useCallback } from 'react'
import { useEffect } from 'react'

const SelectSiteModal: React.FC = () => {
  /* Hooks */
  const dispatch = useAppDispatch()
  const isChangeSiteModalOpen = useAppSelector(store => store.multiEcosystem.isChangeSiteModalOpen)
  const siteList: IListSite[] = useAppSelector(store => store.multiEcosystem.siteList)
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isDirty }
  } = useForm<IFormValues>({
    defaultValues: {
      selectedSite: null
    }
  })

  /* Functions */
  const toggleChangeSiteModal = useCallback(() => dispatch(CoreMultiEcosystemActions.toggleChangeSiteModal()), [])

  const onSubmit = useCallback((formValues: NonNullable<IFormValues>) => {
    dispatch(CoreMultiEcosystemActions.setSelectedSite(formValues.selectedSite))
    toggleChangeSiteModal()
  }, [])

  /* Effects */
  useEffect(() => {
    if (isChangeSiteModalOpen && selectedSite) {
      reset({ selectedSite })
    }
  }, [isChangeSiteModalOpen])

  return (
    <Dialog
      open={isChangeSiteModalOpen}
      onClose={toggleChangeSiteModal}
      TransitionProps={{
        onExited: () => reset()
      }}
    >
      <DialogTitle sx={{ pb: '12px' }}>Change Site</DialogTitle>
      <DialogContent>
        <Controller
          control={control}
          name='selectedSite'
          defaultValue={null}
          rules={{ required: true }}
          render={({ field: { onChange, ...rest } }) => {
            return (
              <Autocomplete
                {...rest}
                sx={{ pt: '8px' }}
                options={siteList}
                getOptionLabel={option => option.sitesCode || '-'}
                onChange={(_, value) => onChange(value)}
                renderInput={params => {
                  return <TextField {...params} label='Site Code' />
                }}
              />
            )
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button size='large' variant='outlined' color='secondary' onClick={toggleChangeSiteModal}>
          Cancel
        </Button>
        <Button size='large' variant='contained' disabled={!isValid || !isDirty} onClick={handleSubmit(onSubmit)}>
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SelectSiteModal
