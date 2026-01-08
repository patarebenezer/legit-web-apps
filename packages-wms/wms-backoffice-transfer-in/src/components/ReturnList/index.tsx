/* React Imports */
import React, { forwardRef, useState, useCallback, useEffect, useImperativeHandle } from 'react'

/* MUI Imports */
import { Box, Typography } from '@mui/material'

/* Icon Imports */
import { ContentPaste } from '@mui/icons-material'

/* Third Party Imports */
import { ReturnForm } from 'src/components'
import { useFieldArray } from 'react-hook-form'

/* Type Imports */
import type { TReturnListHandle, IProps } from './types'

const ReturnList = forwardRef<TReturnListHandle, IProps>((props, ref) => {
  const {
    useExpiredDateDatepicker,
    expiredDate,
    showExpiredDate,
    canManage,
    options,
    initialSelectedOptions,
    isSuccessRegisterTransferIn
  } = props

  /* States */
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  /* Hooks */
  const { fields, append, remove } = useFieldArray({ name: 'returnList' })

  useImperativeHandle(ref, () => ({
    addMoreReturnForm: () => append({ reason: null, qty: null, expiredDate: '', document: [] })
  }))

  /* Functions */
  const onSelectOption = useCallback((value: string) => setSelectedOptions(prev => [...prev, value]), [])
  const onUnselectOption = useCallback((value?: string) => {
    if (value) {
      setSelectedOptions(prev => prev.filter(option => option !== value))
    }
  }, [])

  /* useEffect */
  useEffect(() => {
    initialSelectedOptions?.length && setSelectedOptions([...initialSelectedOptions])
  }, [initialSelectedOptions])

  /* Variables */
  const availableOptions = options.filter(option => !selectedOptions.includes(option.name))

  return (
    <>
      {fields.length ? (
        fields.map((field, index) => (
          <ReturnForm
            key={field.id}
            useExpiredDateDatepicker={useExpiredDateDatepicker}
            expiredDate={expiredDate}
            showExpiredDate={showExpiredDate}
            canManage={canManage}
            onSelectOption={onSelectOption}
            onUnselectOption={onUnselectOption}
            options={availableOptions}
            parentIndex={index}
            removeParent={remove}
            isSuccessRegisterTransferIn={isSuccessRegisterTransferIn}
          />
        ))
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            border: '2px solid rgba(76, 78, 100, 0.22)',
            borderRadius: '10px',
            p: 10,
            backgroundColor: 'white'
          }}
        >
          <ContentPaste />
          <Typography>No Data</Typography>
        </Box>
      )}
    </>
  )
})

ReturnList.displayName = 'ReturnList'
export default ReturnList
