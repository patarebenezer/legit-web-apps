import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import { OutletType } from '@middleware/types';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { OutletForm } from './AddOutletPage';
import { useForm } from 'react-hook-form';
import { isEmpty } from 'lodash';
import { notification } from '@middleware/utils';
import CompanyBrandSection from 'src/components/CompanyBrandSection';
import OutletInformationSection from 'src/components/OutletInformationSection';
import MerchantInformationSection from 'src/components/MerchantInformationSection';
import OperationalHoursSection from 'src/components/OperationalHoursSection';
import { Box, Card, Tab, Tabs, Typography } from '@mui/material';

const ViewOutletPage = () => {
  const router = useRouter();

  const { outletId } = router.query;

  const [detailOutlet, setDetailOutlet] =
    useState<OutletType.RegisterOutletParamsType>();

  const [listMenu, setListMenu] = useState<OutletType.DetailMenuBranch>({
    listMenuGojek: [],
    listMenuGrab: []
  });

  const [tab, setTab] = useState<number>(0);

  const handleChangeTab = useCallback(
    (event: React.SyntheticEvent, newValue: number) => {
      setTab(newValue);
    },
    []
  );

  // hook-form
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors }
  } = useForm<OutletForm>({
    defaultValues: {
      companyCode: '',
      companyName: '',
      brandId: 0,
      brandName: '',
      outletName: '',
      outletCode: '',
      outletIdInternal: '',
      outletEmail: '',
      outletIdExternal: '',
      outletIdExternalGrab: '',
      merchantName: '',
      isshownGojek: false,
      isshownGrab: false,
      mondayFrom: '',
      mondayTo: '',
      tuesdayFrom: '',
      tuesdayTo: '',
      wednesdayFrom: '',
      wednesdayTo: '',
      thursdayFrom: '',
      thursdayTo: '',
      fridayFrom: '',
      fridayTo: '',
      saturdayFrom: '',
      saturdayTo: '',
      sundayFrom: '',
      sundayTo: ''
    }
  });

  const watchValue = watch();

  // query
  const getDetailOutletOpt: UseQueryOptions<OutletType.DetailOutletResponseType> =
    {
      queryFn: () => middlewareImpl.detailOutletApi(Number(outletId)),
      queryKey: [MQ.DETAIL_OUTLET_QUERY, Number(outletId)],
      onSuccess: data => setDetailOutlet(data.payload),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(outletId)
    };
  useQuery<OutletType.DetailOutletResponseType>(getDetailOutletOpt);

  const getDetailMenuBranch: UseQueryOptions<OutletType.DetailMenuBranchResponseType> =
    {
      queryFn: () => middlewareImpl.detailMenuBranchApi(Number(outletId)),
      queryKey: [MQ.DETAIL_MENU_BRANCH_QUERY, Number(outletId)],
      onSuccess: data => setListMenu(data.payload),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(outletId)
    };
  useQuery<OutletType.DetailMenuBranchResponseType>(getDetailMenuBranch);

  // handle
  const handleErrorApi = useCallback((error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  }, []);

  // effect
  useEffect(() => {
    if (detailOutlet) {
      setValue('companyCode', detailOutlet.companyCode);
      setValue('brandId', detailOutlet.brandId);
      setValue('outletName', detailOutlet.outletName);
      setValue('outletCode', detailOutlet.outletCode);
      setValue('outletIdInternal', detailOutlet.outletIdInternal);
      setValue('outletIdExternal', detailOutlet.outletIdExternal);
      setValue('outletEmail', detailOutlet.outletEmail);
      setValue('outletIdExternalGrab', detailOutlet.outletIdExternalGrab);
      setValue('merchantName', detailOutlet.merchantName);
      setValue('isshownGojek', detailOutlet.isshownGojek);
      setValue('isshownGrab', detailOutlet.isshownGrab);
      setValue('mondayFrom', detailOutlet.mondayFrom);
      setValue('mondayTo', detailOutlet.mondayTo);
      setValue('tuesdayFrom', detailOutlet.tuesdayFrom);
      setValue('tuesdayTo', detailOutlet.tuesdayTo);
      setValue('wednesdayFrom', detailOutlet.wednesdayFrom);
      setValue('wednesdayTo', detailOutlet.wednesdayTo);
      setValue('thursdayFrom', detailOutlet.thursdayFrom);
      setValue('thursdayTo', detailOutlet.thursdayTo);
      setValue('fridayFrom', detailOutlet.fridayFrom);
      setValue('fridayTo', detailOutlet.fridayTo);
      setValue('saturdayFrom', detailOutlet.saturdayFrom);
      setValue('saturdayTo', detailOutlet.saturdayTo);
      setValue('sundayFrom', detailOutlet.sundayFrom);
      setValue('sundayTo', detailOutlet.sundayTo);
    }
  }, [detailOutlet, setValue]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Outlet Management',
        key: '1',
        href: '/home/outlet-management'
      },
      {
        label: 'View Outlet',
        key: '2'
      }
    ],
    []
  );

  const renderMenu = useCallback((menu: OutletType.ListDetailMenu[]) => {
    return (
      <Box sx={{ p: 3 }}>
        {menu.length > 0 ? (
          <ol>
            {menu.map((value: OutletType.ListDetailMenu, index: number) => {
              return (
                <Box key={String(index)} sx={{ marginBottom: 5 }}>
                  <li>{value.menuName}</li>
                  <ul style={{ padding: 0 }}>
                    {value.listMenuItem.map(
                      (data: OutletType.ListMenuItemBranch, idx: number) => {
                        return (
                          <li key={String(idx)}>
                            {data.menuItemName}
                            {!data.iseffectivePeriod && (
                              <span style={{ color: 'rgba(253, 181, 40, 1)' }}>
                                {' '}
                                (Not in effective period)
                              </span>
                            )}
                          </li>
                        );
                      }
                    )}
                  </ul>
                </Box>
              );
            })}
          </ol>
        ) : (
          <Typography sx={{ pl: 3 }}>No Menu Available</Typography>
        )}
      </Box>
    );
  }, []);

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <CompanyBrandSection
          handleErrorApi={handleErrorApi}
          watchValue={watchValue}
          register={register}
          setValue={setValue}
          errors={errors}
          disabled={true}
        />
        <OutletInformationSection
          watchValue={watchValue}
          register={register}
          errors={errors}
          disabled={true}
        />
        <MerchantInformationSection
          watchValue={watchValue}
          register={register}
          setValue={setValue}
          errors={errors}
          disabled={true}
        />
        <OperationalHoursSection
          watchValue={watchValue}
          register={register}
          errors={errors}
          disabled={true}
        />
        <Card>
          <Box sx={{ px: 3 }}>
            <Tabs value={tab} onChange={handleChangeTab}>
              <Tab label="GOJEK" />
              <Tab label="GRAB" />
            </Tabs>
          </Box>
          <div role="tabpanel" hidden={tab !== 0}>
            {tab === 0 && renderMenu(listMenu.listMenuGojek)}
          </div>
          <div role="tabpanel" hidden={tab !== 1}>
            {tab === 1 && renderMenu(listMenu.listMenuGrab)}
          </div>
        </Card>
      </TemplateLayout>
    ),
    [breadcrumbs, watchValue]
  );

  return renderMain;
};

export default ViewOutletPage;
