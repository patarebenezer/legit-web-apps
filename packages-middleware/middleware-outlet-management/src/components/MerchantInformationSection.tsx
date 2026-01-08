import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  Link,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { OutletForm } from 'src/pages/AddOutletPage';

type MerchantInformationSectionProps = {
  watchValue: OutletForm;
  register: UseFormRegister<OutletForm>;
  setValue: UseFormSetValue<OutletForm>;
  errors: FieldErrors<OutletForm>;
  disabled?: boolean;
};

const MerchantInformationSection = (props: MerchantInformationSectionProps) => {
  const { watchValue, register, setValue, errors, disabled } = props;

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Merchant Information" />
        <CardContent>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletIdExternal"
                label="Gojek merchant ID *"
                fullWidth
                {...register('outletIdExternal', {
                  required: 'This is required'
                })}
                value={watchValue.outletIdExternal}
                error={!isEmpty(errors.outletIdExternal?.message)}
                helperText={
                  errors.outletIdExternal?.message ? (
                    errors.outletIdExternal?.message
                  ) : (
                    <Tooltip
                      placement="bottom-start"
                      title="ID that you can get from the platform">
                      <Link>
                        <u>How to get this?</u>
                      </Link>
                    </Tooltip>
                  )
                }
                disabled={disabled}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="outletIdExternalGrab"
                label="Grab merchant ID *"
                fullWidth
                {...register('outletIdExternalGrab', {
                  required: 'This is required'
                })}
                value={watchValue.outletIdExternalGrab}
                error={!isEmpty(errors.outletIdExternalGrab?.message)}
                helperText={
                  errors.outletIdExternalGrab?.message ? (
                    errors.outletIdExternalGrab?.message
                  ) : (
                    <Tooltip
                      placement="bottom-start"
                      title="ID that you can get from the platform">
                      <Link>
                        <u>How to get this?</u>
                      </Link>
                    </Tooltip>
                  )
                }
                disabled={disabled}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <TextField
                id="merchantName"
                label="Merchant name *"
                fullWidth
                {...register('merchantName', {
                  required: 'This is required'
                })}
                value={watchValue.merchantName}
                error={!isEmpty(errors.merchantName?.message)}
                helperText={
                  errors.merchantName?.message ? (
                    errors.merchantName?.message
                  ) : (
                    <Tooltip
                      placement="bottom-start"
                      title="The name that shown at your 3rd party platform (Gojek and Grab)">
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
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start'
            }}>
            <Typography>Show on platform</Typography>
            <FormGroup>
              <FormControlLabel
                label="Gojek"
                control={
                  <Checkbox
                    size="small"
                    checked={watchValue.isshownGojek}
                    onChange={e => setValue('isshownGojek', e.target.checked)}
                    disabled={disabled}
                  />
                }
              />
              <FormControlLabel
                label="Grab"
                control={
                  <Checkbox
                    size="small"
                    checked={watchValue.isshownGrab}
                    onChange={e => setValue('isshownGrab', e.target.checked)}
                    disabled={disabled}
                  />
                }
              />
            </FormGroup>
          </Box>
        </CardContent>
      </Card>
    ),
    [
      register,
      setValue,
      watchValue.outletIdExternal,
      errors.outletIdExternal,
      watchValue.outletIdExternalGrab,
      errors.outletIdExternalGrab,
      watchValue.merchantName,
      errors.merchantName,
      watchValue.isshownGojek,
      watchValue.isshownGrab
    ]
  );

  return renderSection;
};

export default MerchantInformationSection;
