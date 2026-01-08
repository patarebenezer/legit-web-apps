import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Link,
  TextField,
  Tooltip
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { OutletForm } from 'src/pages/AddOutletPage';

type OutletInformationSectionProps = {
  watchValue: OutletForm;
  register: UseFormRegister<OutletForm>;
  errors: FieldErrors<OutletForm>;
  disabled?: boolean;
};

const OutletInformationSection = (props: OutletInformationSectionProps) => {
  const { watchValue, register, errors, disabled } = props;

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Outlet Information" />
        <CardContent>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletName"
                label="Outlet name *"
                fullWidth
                {...register('outletName', {
                  required: 'This is required'
                })}
                value={watchValue.outletName}
                error={!isEmpty(errors.outletName?.message)}
                helperText={errors.outletName?.message}
                disabled={disabled}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletCode"
                label="Outlet code *"
                fullWidth
                {...register('outletCode', {
                  required: 'This is required'
                })}
                value={watchValue.outletCode}
                error={!isEmpty(errors.outletCode?.message)}
                helperText={errors.outletCode?.message}
                disabled={disabled}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletIdInternal"
                label="Outlet code (ESB) *"
                fullWidth
                {...register('outletIdInternal', {
                  required: 'This is required'
                })}
                value={watchValue.outletIdInternal}
                error={!isEmpty(errors.outletIdInternal?.message)}
                helperText={
                  errors.outletIdInternal?.message ? (
                    errors.outletIdInternal?.message
                  ) : (
                    <Tooltip
                      placement="bottom-start"
                      title="the code that only be obtained via ESB platform. Check on the outlet's ESB page for information">
                      <Link>
                        <u>What is this?</u>
                      </Link>
                    </Tooltip>
                  )
                }
                disabled={disabled}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletEmail"
                label="Outlet email *"
                fullWidth
                {...register('outletEmail', {
                  required: 'This is required'
                })}
                value={watchValue.outletEmail}
                error={!isEmpty(errors.outletEmail?.message)}
                helperText={errors.outletEmail?.message}
                disabled={disabled}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      register,
      watchValue.outletName,
      errors.outletName,
      watchValue.outletCode,
      errors.outletCode,
      watchValue.outletIdInternal,
      errors.outletIdInternal,
      watchValue.outletEmail,
      errors.outletEmail
    ]
  );

  return renderSection;
};

export default OutletInformationSection;
