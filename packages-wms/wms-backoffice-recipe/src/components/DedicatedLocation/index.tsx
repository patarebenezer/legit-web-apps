import React, { Fragment, useEffect, useState, useImperativeHandle, forwardRef } from 'react'
import { Grid, Autocomplete, TextField, Box } from '@mui/material'
import { useFieldArray, Controller } from 'react-hook-form'
import { get } from 'lodash'

interface IOptionsType {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

interface IProps {
  control: any
  register: any
  getValues: any
  options: IOptionsType[]
  indexParent: number
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onBlur: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
}

export function DedicatedLocation(props: IProps, ref: any) {
  const { control, options, indexParent, onChange: propsOnChange, onBlur: propsOnBlur } = props

  const { fields } = useFieldArray({
    control,
    name: `recipePackaging.${indexParent}.warehouseTypeIds`
  })

  const [selectedLocationOptionIds, setSelectedLocationOptionIds] = useState<number[]>([])
  const [availableLocationOptions, setAvailableLocationOptions] = useState(options)

  const onSelectedLocationOption = (id: number) => {
    setSelectedLocationOptionIds(prev => [...prev, id])
  }

  const onRemoveSelectedLocationOption = (id: number) => {
    setSelectedLocationOptionIds(prev => prev.filter(locationId => locationId !== id))
  }

  useEffect(() => {
    setAvailableLocationOptions(options.filter(option => !selectedLocationOptionIds.includes(option.warehouseTypeId)))
  }, [selectedLocationOptionIds, options])

  useImperativeHandle(ref, () => ({
    selectedLocationOptionIdsHandle(selectedIds: number[]) {
      setSelectedLocationOptionIds([...selectedIds])
    }
  }))

  return (
    <>
      {fields.map((field, i) => {
        return (
          <Fragment key={field.id}>
            <Box sx={{ display: 'flex', gap: 3 }} marginBottom={5}>
              <Grid item xs={4}>
                <Controller
                  control={control}
                  name={`recipePackaging.${indexParent}.warehouseTypeIds.${i}.warehouse`}
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest }, formState: { errors } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      disablePortal
                      id='deduct-location'
                      options={availableLocationOptions}
                      onChange={(_, value: any) => {
                        onChange(value)

                        if (value?.warehouseTypeId) {
                          if (fieldValue?.warehouseTypeId) {
                            onRemoveSelectedLocationOption(fieldValue.warehouseTypeId)
                          }
                          onSelectedLocationOption(value.warehouseTypeId)
                        } else {
                          if (fieldValue?.warehouseTypeId) {
                            onRemoveSelectedLocationOption(fieldValue.warehouseTypeId)
                          }
                        }
                      }}
                      getOptionLabel={(options: any) => options.warehouseTypeName}
                      sx={{ width: '100%' }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Dedicated Location'
                          size='small'
                          label='Dedicated Location'
                          error={Boolean(
                            get(errors, `recipePackaging.${indexParent}.warehouseTypeIds.${i}.warehouse`, '')
                          )}
                          onChange={propsOnChange}
                          onBlur={propsOnBlur}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              {/* Hide Add Dedidacated Location */}
              {/* <Grid item xs={6}>
                {i + 1 === fields.length && (
                  <IconButton
                    size='small'
                    onClick={() => {
                      append({ warehouse: null })
                    }}
                  >
                    <Add />
                  </IconButton>
                )}
                {i + 1 === fields.length && i !== 0 && (
                  <IconButton
                    size='small'
                    onClick={() => {
                      const warehouseTypeId =
                        getValues().recipePackaging?.[indexParent]?.warehouseTypeIds?.[i]?.warehouse?.warehouseTypeId

                      if (warehouseTypeId) {
                        onRemoveSelectedLocationOption(warehouseTypeId)
                      }

                      remove(i)
                    }}
                  >
                    <DeleteOutlineOutlined />
                  </IconButton>
                )}
              </Grid> */}
            </Box>
          </Fragment>
        )
      })}
    </>
  )
}

export default forwardRef(DedicatedLocation)
