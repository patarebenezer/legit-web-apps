import { BrandType } from '@middleware/types';
import {
  Autocomplete,
  Card,
  CardContent,
  Grid,
  TextField
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useCallback, useMemo } from 'react';
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type BrandSectionProps = {
  register: UseFormRegister<MenuItemForm>;
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  listBrand: BrandType.BrandData[];
  disabled?: boolean;
};

const BrandSection = (props: BrandSectionProps) => {
  const { register, watchValue, setValue, errors, listBrand, disabled } = props;

  const handleChangeBrand = useCallback(
    (value: BrandType.BrandData | null) => {
      setValue('brand', value);
    },
    [setValue]
  );

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardContent>
          <Grid container spacing={6} columns={3}>
            <Grid item xs={3} md={1}>
              <Autocomplete
                disabled={disabled}
                fullWidth
                value={watchValue.brand}
                options={listBrand}
                onChange={(_, value) => handleChangeBrand(value)}
                id="brand"
                getOptionLabel={option => option.brandName}
                isOptionEqualToValue={(option, value) =>
                  option.brandId === value.brandId
                }
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Select brand *"
                    {...register('brandName', {
                      required: 'This is required'
                    })}
                    error={
                      !isEmpty(errors.brandName?.message) &&
                      isEmpty(watchValue.brand)
                    }
                    helperText={
                      isEmpty(watchValue.brand) && errors.brandName?.message
                    }
                  />
                )}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.brandName?.message,
      handleChangeBrand,
      listBrand,
      register,
      watchValue.brand
    ]
  );

  return renderSection;
};

export default BrandSection;
