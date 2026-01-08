import { Card, CardContent, CardHeader, Grid, TextField } from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type ProcessingTimeSectionProps = {
  watchValue: MenuItemForm;
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  disabled?: boolean;
};

const ProcessingTimeSection = (props: ProcessingTimeSectionProps) => {
  const { watchValue, register, errors, disabled } = props;
  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Estimated Processing Time" />
        <CardContent>
          <Grid container spacing={6} columns={3} mb={6}>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Menu group"
                variant="outlined"
                id="cookingGroupId"
                {...register('cookingGroupId')}
                value={watchValue.cookingGroupId}
                fullWidth
                inputProps={{ min: 0, step: 1 }}
              />
            </Grid>
          </Grid>
          <Grid container spacing={6} columns={3}>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Estimated processing time for 1 qty *"
                variant="outlined"
                id="avgProcessingTime1"
                {...register('avgProcessingTime1', {
                  required: 'This is required'
                })}
                value={watchValue.avgProcessingTime1}
                error={!isEmpty(errors.avgProcessingTime1?.message)}
                helperText={errors.avgProcessingTime1?.message}
                fullWidth
                inputProps={{ min: 0, step: 1 }}
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Estimated processing time for 2 qty *"
                variant="outlined"
                id="avgProcessingTime2"
                {...register('avgProcessingTime2', {
                  required: 'This is required'
                })}
                value={watchValue.avgProcessingTime2}
                error={!isEmpty(errors.avgProcessingTime2?.message)}
                helperText={errors.avgProcessingTime2?.message}
                fullWidth
                inputProps={{ min: 0, step: 1 }}
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Estimated processing time for 3 qty *"
                variant="outlined"
                id="avgProcessingTime3"
                {...register('avgProcessingTime3', {
                  required: 'This is required'
                })}
                value={watchValue.avgProcessingTime3}
                error={!isEmpty(errors.avgProcessingTime3?.message)}
                helperText={errors.avgProcessingTime3?.message}
                fullWidth
                inputProps={{ min: 0, step: 1 }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.avgProcessingTime1?.message,
      errors.avgProcessingTime2?.message,
      errors.avgProcessingTime3?.message,
      register,
      watchValue.avgProcessingTime1,
      watchValue.avgProcessingTime2,
      watchValue.avgProcessingTime3,
      watchValue.cookingGroupId
    ]
  );

  return renderSection;
};

export default ProcessingTimeSection;
