import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import { OOSType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import ListMenuOOS from 'src/components/ListMenuOOS';
import ListVariantOOS from 'src/components/ListVariantOOS';
import SubmitForm from 'src/components/SubmitForm';

export type MenuType = {
  menuItemId: number;
  menuItemName: string;
  menuItemAvailability: boolean;
  isChecked: boolean;
};

export type VariantType = {
  variantGroupId: string;
  variantIds: number[];
  variantName: string;
  variantAvailability: boolean;
  isChecked: boolean;
};

const SettingOOSPage = () => {
  const router = useRouter();
  const { id, brandName } = router.query;
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_OOS_MANAGEMENT);

  //useState
  const [outletName, setOutletName] = useState<string>('');
  const [listCategory, setListCategory] = useState<string[]>([]);
  const [listMenu, setListMenu] = useState<MenuType[]>([]);
  const [listVariant, setListVariant] = useState<VariantType[]>([]);
  const [statusChecked, setStatusChecked] = useState<boolean | null>(null);
  const [isAnyMenuChecked, setIsAnyMenuChecked] = useState<boolean>(false);
  const [isAnyVariantChecked, setIsAnyVariantChecked] =
    useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [reason, setReason] = useState<string>('');

  //query
  const payloadGetOOSQuery: OOSType.InquireOOSOutletParamsType = {
    outletId: Number(id)
  };

  const getOOSQueryOpt: UseQueryOptions<OOSType.InquireOOSOutletResponseType> =
    {
      queryFn: () => middlewareImpl.getDetailOOSApi(payloadGetOOSQuery),
      queryKey: [MQ.INQUIRE_OOS_BY_OUTLET_QUERY, payloadGetOOSQuery],
      onSuccess: data => handleSuccessGetOOS(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(id)
    };

  const getOOSQuery =
    useQuery<OOSType.InquireOOSOutletResponseType>(getOOSQueryOpt);

  //mutation
  const updateOOSMutationOpt: UseMutationOptions<OOSType.UpdateOOSOutletResponseType> =
    {
      mutationFn: payload => middlewareImpl.updateOOSApi(payload as never),
      mutationKey: [MQ.UPDATE_OOS_QUERY],
      onSuccess: data => handleSuccessUpdateOOS(data),
      onError: error => handleErrorApi(error)
    };

  const updateOOSMutation =
    useMutation<OOSType.UpdateOOSOutletResponseType>(updateOOSMutationOpt);

  //handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetOOS = (data: OOSType.InquireOOSOutletResponseType) => {
    setOutletName(data.payload.outletName);
    setListCategory(data.payload.oosCategory);
    handleGroupingData(data.payload.listAvailabilityOutletMenuItem);
  };

  const handleSuccessUpdateOOS = (
    data: OOSType.UpdateOOSOutletResponseType
  ) => {
    notification({
      type: 'success',
      text: data.message
    });
    getOOSQuery.refetch();
    setSelectedCategory(null);
    setReason('');
  };

  const handleGroupingData = (data: OOSType.OOSMenuItem[]) => {
    const newListMenu: MenuType[] = [];
    const newListVariant: VariantType[] = [];

    data.forEach(menu => {
      newListMenu.push({
        menuItemId: menu.menuItemId,
        menuItemName: menu.menuItemName,
        menuItemAvailability: menu.menuItemAvailability,
        isChecked: false
      });

      if (!isEmpty(menu.listVariantCategory)) {
        menu.listVariantCategory.forEach(varCat => {
          if (!isEmpty(varCat.listVariant)) {
            varCat.listVariant.forEach(variant => {
              const foundIndex = newListVariant.findIndex(
                e =>
                  e.variantName.toUpperCase() ===
                  variant.variantName.toUpperCase()
              );

              if (foundIndex === -1) {
                newListVariant.push({
                  variantGroupId: variant.variantName.toLowerCase(),
                  variantIds: [variant.variantId],
                  variantName: variant.variantName,
                  variantAvailability: variant.variantAvailability,
                  isChecked: false
                });
              } else {
                newListVariant[foundIndex].variantIds.push(variant.variantId);
                if (!variant.variantAvailability) {
                  newListVariant[foundIndex].variantAvailability =
                    variant.variantAvailability;
                }
              }
            });
          }
        });
      }
    });

    setListMenu(newListMenu);
    setListVariant(newListVariant);
  };

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const selectedMenu = listMenu.filter(e => e.isChecked);
      const reduceMenu: Record<number, boolean> = selectedMenu.reduce(
        (accum, e) => {
          return {
            ...accum,
            [e.menuItemId]: !e.menuItemAvailability
          };
        },
        {}
      );

      const selectedVariant = listVariant.filter(e => e.isChecked);
      const reduceVariant: Record<number, boolean> = selectedVariant.reduce(
        (accum, e) => {
          const reduceVariants = e.variantIds.reduce(
            (list, curr) => ({
              ...list,
              [curr]: !e.variantAvailability
            }),
            {}
          );

          return {
            ...accum,
            ...reduceVariants
          };
        },
        {}
      );

      const payload: OOSType.UpdateOOSOutletParamsType = {
        outletId: Number(id),
        mapAvailabilityMenuItem: reduceMenu,
        mapAvailabilityVariant: reduceVariant,
        categoryOos: selectedCategory || '',
        remarkOos: reason
      };

      updateOOSMutation.mutate(payload as never);
    },
    [id, listMenu, listVariant, reason, selectedCategory, updateOOSMutation]
  );

  useEffect(() => {
    if (!isEmpty(listMenu)) {
      const isChecked = listMenu.some(e => e.isChecked);
      if (!isChecked && !isAnyVariantChecked) {
        setStatusChecked(null);
      }

      setIsAnyMenuChecked(listMenu.some(e => e.isChecked));
    }
  }, [listMenu, isAnyVariantChecked]);

  useEffect(() => {
    if (!isEmpty(listVariant)) {
      const isChecked = listVariant.some(e => e.isChecked);
      if (!isChecked && !isAnyMenuChecked) {
        setStatusChecked(null);
      }

      setIsAnyVariantChecked(listVariant.some(e => e.isChecked));
    }
  }, [listVariant, isAnyMenuChecked]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'OOS Management',
        href: '/home/oos-management',
        key: '1'
      },
      {
        label: 'Update Stock Status',
        key: '2'
      }
    ],
    []
  );

  const title = useMemo(
    () => [
      {
        label: 'Outlet',
        value: outletName
      },
      {
        label: 'Brand',
        value: brandName
      }
    ],
    [outletName, brandName]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <Box>
          <Card sx={{ mb: 6 }}>
            <CardContent>
              {title.map(e => (
                <Box key={e.label} sx={{ display: 'flex', gap: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: 65
                    }}>
                    <Typography>{e.label}</Typography>
                    <Typography>:</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flex: 1 }}>
                    <Typography fontWeight="bold">{e.value}</Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6} xl={4}>
              <ListMenuOOS
                canManage={canManage}
                listMenu={listMenu}
                setListMenu={setListMenu}
                statusChecked={statusChecked}
                setStatusChecked={setStatusChecked}
                isAnyMenuChecked={isAnyMenuChecked}
                isAnyVariantChecked={isAnyVariantChecked}
              />
            </Grid>
            <Grid item xs={12} md={6} xl={4}>
              <ListVariantOOS
                canManage={canManage}
                listVariant={listVariant}
                setListVariant={setListVariant}
                statusChecked={statusChecked}
                setStatusChecked={setStatusChecked}
                isAnyMenuChecked={isAnyMenuChecked}
                isAnyVariantChecked={isAnyVariantChecked}
              />
            </Grid>
            <Grid item xs={12} md={12} xl={4}>
              <SubmitForm
                listMenu={listMenu}
                setListMenu={setListMenu}
                listVariant={listVariant}
                setListVariant={setListVariant}
                statusChecked={statusChecked}
                isAnyMenuChecked={isAnyMenuChecked}
                isAnyVariantChecked={isAnyVariantChecked}
                listCategory={listCategory}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                handleSubmit={handleSubmit}
                reason={reason}
                setReason={setReason}
              />
            </Grid>
          </Grid>
        </Box>
      </TemplateLayout>
    ),
    [
      title,
      breadcrumbs,
      canManage,
      listMenu,
      listVariant,
      statusChecked,
      isAnyMenuChecked,
      isAnyVariantChecked,
      listCategory,
      selectedCategory,
      reason,
      handleSubmit
    ]
  );

  return renderMain;
};

export default SettingOOSPage;
