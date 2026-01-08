import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Typography
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldError, FieldErrors, UseFormRegister } from 'react-hook-form';
import { OutletForm } from 'src/pages/AddOutletPage';

type OperationalHoursSectionProps = {
  watchValue: OutletForm;
  register: UseFormRegister<OutletForm>;
  errors: FieldErrors<OutletForm>;
  disabled?: boolean;
};

type OperationalHoursListProps = {
  label: string;
  openKey:
    | 'mondayFrom'
    | 'mondayTo'
    | 'tuesdayFrom'
    | 'tuesdayTo'
    | 'wednesdayFrom'
    | 'wednesdayTo'
    | 'thursdayFrom'
    | 'thursdayTo'
    | 'fridayFrom'
    | 'fridayTo'
    | 'saturdayFrom'
    | 'saturdayTo'
    | 'sundayFrom'
    | 'sundayTo';
  openValue: string;
  openErrors?: FieldError;
  closeKey:
    | 'mondayFrom'
    | 'mondayTo'
    | 'tuesdayFrom'
    | 'tuesdayTo'
    | 'wednesdayFrom'
    | 'wednesdayTo'
    | 'thursdayFrom'
    | 'thursdayTo'
    | 'fridayFrom'
    | 'fridayTo'
    | 'saturdayFrom'
    | 'saturdayTo'
    | 'sundayFrom'
    | 'sundayTo';
  closeValue: string;
  closeErrors?: FieldError;
};

const OperationalHoursSection = (props: OperationalHoursSectionProps) => {
  const { watchValue, register, errors, disabled } = props;

  const listOperationalHour: OperationalHoursListProps[] = useMemo(
    () => [
      {
        label: 'Monday',
        openKey: 'mondayFrom',
        openValue: watchValue.mondayFrom,
        openErrors: errors.mondayFrom,
        closeKey: 'mondayTo',
        closeValue: watchValue.mondayTo,
        closeErrors: errors.mondayTo
      },
      {
        label: 'Tuesday',
        openKey: 'tuesdayFrom',
        openValue: watchValue.tuesdayFrom,
        openErrors: errors.tuesdayFrom,
        closeKey: 'tuesdayTo',
        closeValue: watchValue.tuesdayTo,
        closeErrors: errors.tuesdayTo
      },
      {
        label: 'Wednesday',
        openKey: 'wednesdayFrom',
        openValue: watchValue.wednesdayFrom,
        openErrors: errors.wednesdayFrom,
        closeKey: 'wednesdayTo',
        closeValue: watchValue.wednesdayTo,
        closeErrors: errors.wednesdayTo
      },
      {
        label: 'Thursday',
        openKey: 'thursdayFrom',
        openValue: watchValue.thursdayFrom,
        openErrors: errors.thursdayFrom,
        closeKey: 'thursdayTo',
        closeValue: watchValue.thursdayTo,
        closeErrors: errors.thursdayTo
      },
      {
        label: 'Friday',
        openKey: 'fridayFrom',
        openValue: watchValue.fridayFrom,
        openErrors: errors.fridayFrom,
        closeKey: 'fridayTo',
        closeValue: watchValue.fridayTo,
        closeErrors: errors.fridayTo
      },
      {
        label: 'Saturday',
        openKey: 'saturdayFrom',
        openValue: watchValue.saturdayFrom,
        openErrors: errors.saturdayFrom,
        closeKey: 'saturdayTo',
        closeValue: watchValue.saturdayTo,
        closeErrors: errors.saturdayTo
      },
      {
        label: 'Sunday',
        openKey: 'sundayFrom',
        openValue: watchValue.sundayFrom,
        openErrors: errors.sundayFrom,
        closeKey: 'sundayTo',
        closeValue: watchValue.sundayTo,
        closeErrors: errors.sundayTo
      }
    ],
    [
      watchValue.mondayFrom,
      errors.mondayFrom,
      watchValue.mondayTo,
      errors.mondayTo,
      watchValue.tuesdayFrom,
      errors.tuesdayFrom,
      watchValue.tuesdayTo,
      errors.tuesdayTo,
      watchValue.wednesdayFrom,
      errors.wednesdayFrom,
      watchValue.wednesdayTo,
      errors.wednesdayTo,
      watchValue.thursdayFrom,
      errors.thursdayFrom,
      watchValue.thursdayTo,
      errors.thursdayTo,
      watchValue.fridayFrom,
      errors.fridayFrom,
      watchValue.fridayTo,
      errors.fridayTo,
      watchValue.saturdayFrom,
      errors.saturdayFrom,
      watchValue.saturdayTo,
      errors.saturdayTo,
      watchValue.sundayFrom,
      errors.sundayFrom,
      watchValue.sundayTo,
      errors.sundayTo
    ]
  );

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Operational Hours" />
        <CardContent>
          {listOperationalHour.map(item => (
            <Grid key={item.label} container columns={6} spacing={6} mb={6}>
              <Grid item xs={6} sm={1}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    height: '100%'
                  }}>
                  <Typography>{item.label}</Typography>
                </Box>
              </Grid>
              <Grid item xs={3} sm={1}>
                <TextField
                  id={item.openKey}
                  type="time"
                  label="Open time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ max: item.closeValue }}
                  {...register(item.openKey, {
                    required: 'This is required'
                  })}
                  value={item.openValue}
                  error={!isEmpty(item.openErrors?.message)}
                  helperText={item.openErrors?.message}
                  disabled={disabled}
                />
              </Grid>
              <Grid item xs={3} sm={1}>
                <TextField
                  id={item.closeKey}
                  type="time"
                  label="Close time"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: item.openValue }}
                  {...register(item.closeKey, {
                    required: 'This is required'
                  })}
                  value={item.closeValue}
                  error={!isEmpty(item.closeErrors?.message)}
                  helperText={item.closeErrors?.message}
                  disabled={disabled}
                />
              </Grid>
            </Grid>
          ))}
        </CardContent>
      </Card>
    ),
    [register, listOperationalHour]
  );

  return renderSection;
};

export default OperationalHoursSection;
