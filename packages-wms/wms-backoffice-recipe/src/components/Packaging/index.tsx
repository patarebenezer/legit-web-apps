import React, { Fragment, useState, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { Grid, Box, Button, Typography } from '@mui/material'
import { DedicatedLocation, MaterialRow } from '..'
import { IOptionsTypeProduct } from 'src/pages/add'

interface IProps {
  index: number
  optionsLocation: any
  onSelectedPackagingForDelete: (_idx: number, _prdId: number, _uom: string) => void
  materialProductOptions: IOptionsTypeProduct[]
  selectedMaterialMasterProductIds?: number[]
  toggle: () => void
  removePackaging: (_idx: number, _prodId: number) => void
  onChangeStockLocation: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onBlurStockLocation: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onChangeMaterial: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onBlurMaterial: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
}

const Packaging: React.FC<IProps> = props => {
  const {
    index: i,
    optionsLocation,
    materialProductOptions,
    selectedMaterialMasterProductIds,
    onChangeStockLocation,
    onBlurStockLocation,
    onChangeMaterial,
    onBlurMaterial,
    toggle,
    onSelectedPackagingForDelete
  } = props

  /* States */
  const [selectedMaterialProductMasterProductIds, setSelectedMaterialProductMasterProductIds] = useState<number[]>(
    selectedMaterialMasterProductIds || []
  )

  /* Hooks */
  const {
    control,
    register,
    setValue,
    getValues,
    formState: { errors }
  } = useFormContext()

  /* Functions */
  const onSelectedProductMaterialPackaging = (masterProductId: number) => {
    setSelectedMaterialProductMasterProductIds(prev => [...prev, masterProductId])
  }

  const onRemoveSelectedProductMaterialPackaging = (masterProductId: number) => {
    setSelectedMaterialProductMasterProductIds(prev => prev.filter(id => id !== masterProductId))
  }

  /* Variables */
  const availableMaterialOptionsOnThisPackaging: IOptionsTypeProduct[] = useMemo(() => {
    if (!optionsLocation.length) return [] as IOptionsTypeProduct[]

    return materialProductOptions.filter(
      product => !selectedMaterialProductMasterProductIds.includes(product.masterProductId)
    )
  }, [optionsLocation, materialProductOptions, selectedMaterialProductMasterProductIds])

  return (
    <Fragment>
      <Grid item xs={2}>
        <Typography>{'Packaging Type'}</Typography>
      </Grid>
      <Grid item xs={4}>
        <Typography fontWeight={600}>{`: ${getValues().recipePackaging[i].unitOfMeasureName}`}</Typography>
      </Grid>
      <Grid item xs={6}>
        <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
          <Button
            size='large'
            type='button'
            color='error'
            variant='outlined'
            onClick={() => {
              toggle()
              onSelectedPackagingForDelete(
                i,
                getValues().recipePackaging[i].productId,
                getValues().recipePackaging[i].unitOfMeasureName
              )
            }}
          >
            Delete Packing
          </Button>
        </Box>
      </Grid>
      <Grid item xs={12}>
        <DedicatedLocation
          indexParent={i}
          {...{ control, register, getValues }}
          options={optionsLocation}
          onChange={onChangeStockLocation}
          onBlur={onBlurStockLocation}
        />
      </Grid>
      <Grid item xs={12}>
        <MaterialRow
          nestIndex={i}
          optionsProductMaterial={availableMaterialOptionsOnThisPackaging}
          {...{
            control,
            register,
            setValue,
            getValues,
            onSelectedProductMaterialPackaging,
            onRemoveSelectedProductMaterialPackaging,
            errors,
            onChangeMaterial,
            onBlurMaterial
          }}
        />
      </Grid>
    </Fragment>
  )
}

export default Packaging
