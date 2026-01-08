import { MQ, middlewareImpl } from '@middleware/apis';
import { BrandType, CompanyType } from '@middleware/types';
import {
  Autocomplete,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField
} from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { OutletForm } from 'src/pages/AddOutletPage';

type CompanyBrandSectionProps = {
  handleErrorApi: (error: any) => void;
  watchValue: OutletForm;
  register: UseFormRegister<OutletForm>;
  setValue: UseFormSetValue<OutletForm>;
  errors: FieldErrors<OutletForm>;
  disabled?: boolean;
};

const CompanyBrandSection = (props: CompanyBrandSectionProps) => {
  const { handleErrorApi, watchValue, register, setValue, errors, disabled } =
    props;
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listBrand, setListBrand] = useState<BrandType.BrandCompanyData[]>([]);

  const payloadBrandQuery: BrandType.InquireBrandCompanyParamsType = {
    companyCode: watchValue?.companyCode || ''
  };

  const getCompanyQueryOpt: UseQueryOptions<CompanyType.InquireCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getCompanyByUserApi(),
      queryKey: [MQ.INQUIRE_COMPANY_BY_USER_QUERY],
      onSuccess: data => handleSuccessGetCompany(data),
      onError: error => handleErrorApi(error)
    };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getBrandByCompanyApi(payloadBrandQuery),
      queryKey: [MQ.INQUIRE_BRAND_BY_COMPANY_QUERY, payloadBrandQuery],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadBrandQuery.companyCode)
    };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<BrandType.InquireBrandCompanyResponseType>(getBrandQueryOpt);

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
  };

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setValue('companyCode', value?.companyCode ?? '');
      setValue('brandId', 0);
      setValue('brandName', '');
    },
    [setValue]
  );

  const handleSuccessGetBrand = (
    data: BrandType.InquireBrandCompanyResponseType
  ) => {
    setListBrand(data.payload);
  };

  const handleChangeBrand = useCallback(
    (value: BrandType.BrandCompanyData | null) => {
      setValue('brandId', value?.brandId ?? 0);
    },
    [setValue]
  );

  useEffect(() => {
    if (watchValue.companyCode && listCompany.length > 0) {
      const findCompany = listCompany.find(
        (value: CompanyType.CompanyData) =>
          value.companyCode === watchValue.companyCode
      );
      if (findCompany) {
        setValue('companyName', findCompany.companyName);
      }
    }
    if (watchValue.brandId && listBrand.length > 0) {
      const findBrand = listBrand.find(
        (value: BrandType.BrandCompanyData) =>
          value.brandId === watchValue.brandId
      );
      if (findBrand) {
        setValue('brandName', findBrand.brandName);
      }
    }
  }, [
    watchValue.companyCode,
    watchValue.brandId,
    listCompany,
    listBrand,
    setValue
  ]);

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Company and Brand Information" />
        <CardContent>
          <Grid container columns={2} spacing={6} mb={6}>
            <Grid item xs={2} sm={1}>
              <Autocomplete
                id="company"
                fullWidth
                value={
                  listCompany.find(
                    e => e.companyCode === watchValue.companyCode
                  ) ?? null
                }
                options={listCompany}
                onChange={(_, value) => handleChangeCompany(value)}
                getOptionLabel={option => option.companyName}
                isOptionEqualToValue={(option, value) =>
                  option.companyCode === value.companyCode
                }
                disabled={disabled}
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Select company *"
                    {...register('companyName', {
                      required: 'This is required'
                    })}
                    error={
                      !isEmpty(errors.companyName?.message) &&
                      isEmpty(watchValue.companyCode)
                    }
                    helperText={
                      isEmpty(watchValue.companyCode) &&
                      errors.companyName?.message
                    }
                  />
                )}
              />
            </Grid>
          </Grid>
          <Grid container columns={2} spacing={6}>
            <Grid item xs={2} sm={1}>
              <Autocomplete
                disabled={isEmpty(watchValue.companyCode) || disabled}
                id="brand"
                fullWidth
                value={
                  listBrand.find(e => e.brandId === watchValue.brandId) ?? null
                }
                options={listBrand}
                onChange={(_, value) => handleChangeBrand(value)}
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
                      isEmpty(watchValue.brandId)
                    }
                    helperText={
                      isEmpty(watchValue.brandId) && errors.brandName?.message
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
      listCompany,
      watchValue.companyCode,
      handleChangeCompany,
      register,
      errors.companyName,
      listBrand,
      watchValue.brandId,
      handleChangeBrand,
      errors.brandName
    ]
  );

  return renderSection;
};

export default CompanyBrandSection;
