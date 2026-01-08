import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  InputAdornment,
  TextField
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type PricingSectionProps = {
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  register: UseFormRegister<MenuItemForm>;
  disabled?: boolean;
};

const PricingSection = (props: PricingSectionProps) => {
  const { watchValue, setValue, errors, register, disabled } = props;

  const { onChange } = register('menuItemPrice', {
    required: 'This is required'
  });

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Pricing" />
        <CardContent>
          <Grid container spacing={6} columns={3}>
            <Grid item xs={3} md={1}>
              <NumericFormat
                disabled={disabled}
                label="Price *"
                placeholder="Enter price"
                allowNegative={false}
                customInput={TextField}
                thousandSeparator="."
                decimalSeparator=","
                onChange={onChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">Rp</InputAdornment>
                  )
                }}
                fullWidth
                value={watchValue.menuItemPrice}
                onValueChange={val => setValue('menuItemPrice', val.floatValue)}
                error={
                  !isEmpty(errors.menuItemPrice?.message) &&
                  watchValue.menuItemPrice === undefined
                }
                helperText={
                  watchValue.menuItemPrice === undefined &&
                  errors.menuItemPrice?.message
                }
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.menuItemPrice?.message,
      setValue,
      watchValue.menuItemPrice,
      onChange
    ]
  );

  return renderSection;
};

export default PricingSection;
