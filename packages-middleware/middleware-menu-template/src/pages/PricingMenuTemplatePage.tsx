import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import { MenuTemplateType } from '@middleware/types';
import { notification } from '@middleware/utils';
import { Alert, Button, Card, CardActions } from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import ListMenu from 'src/components/ListMenu';
import ListVariant from 'src/components/ListVariant';

export type ListMenuVariantProps = {
  name: string;
  basePrice: number;
  price: number;
  ids: number[];
};

const PricingMenuTemplatePage = () => {
  const router = useRouter();
  const { menuTemplateId, updateMapping } = router.query;
  const isMapping = updateMapping === 'true';
  // state
  const [listMenu, setListMenu] = useState<ListMenuVariantProps[]>([]);
  const [listVariant, setListVariant] = useState<ListMenuVariantProps[]>([]);
  const [menuTemplate, setMenuTemplate] = useState<{
    menuTemplateId: string;
    menuTemplateName: string;
  }>();

  // query
  const payloadPricing: MenuTemplateType.GetPricingMenuTemplateParamsType = {
    menuTemplateId: typeof menuTemplateId === 'string' ? menuTemplateId : ''
  };

  const getPricingOpt: UseQueryOptions<MenuTemplateType.GetPricingMenuTemplateResponseType> =
    {
      queryFn: () => middlewareImpl.getPricingMenuTemplateApi(payloadPricing),
      queryKey: [MQ.INQUIRE_PRICING_MENU_TEMPLATE_QUERY, payloadPricing],
      onSuccess: data => handleSuccessGetPricing(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadPricing.menuTemplateId)
    };

  const updatePricingMenuTemplateOpt: UseMutationOptions<MenuTemplateType.UpdatePricingMenuTemplateResponseType> =
    {
      mutationFn: params =>
        middlewareImpl.updatePricingMenuTemplateApi(params as never),
      mutationKey: [MQ.UPDATE_PRICING_MENU_TEMPLATE_QUERY],
      onSuccess: () => handleSuccessUpdate(),
      onError: error => handleErrorApi(error)
    };

  useQuery<MenuTemplateType.GetPricingMenuTemplateResponseType>(getPricingOpt);
  const updatePricingMenuTemplateMt =
    useMutation<MenuTemplateType.UpdatePricingMenuTemplateResponseType>(
      updatePricingMenuTemplateOpt
    );

  // handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetPricing = (
    data: MenuTemplateType.GetPricingMenuTemplateResponseType
  ) => {
    const tempListMenu: ListMenuVariantProps[] = [];
    const tempListVariant: ListMenuVariantProps[] = [];
    data.payload.listAvailabilityOutletMenuItem.forEach(menu => {
      const findIndexMenu = tempListMenu.findIndex(
        e => e.name === menu.menuItemName
      );
      if (findIndexMenu === -1) {
        tempListMenu.push({
          name: menu.menuItemName,
          basePrice: menu.defaultMenuItemPrice,
          price: menu.menuItemPrice,
          ids: [menu.menuItemId]
        });
      } else {
        tempListMenu[findIndexMenu].ids.push(menu.menuItemId);
      }

      menu.listVariantCategory.forEach(varCat => {
        varCat.listVariant.forEach(variant => {
          const findIndexVariant = tempListVariant.findIndex(
            e => e.name === variant.variantName
          );
          if (findIndexVariant === -1) {
            tempListVariant.push({
              name: variant.variantName,
              basePrice: variant.defaultVariantPrice,
              price: variant.variantPrice,
              ids: [variant.variantId]
            });
          } else {
            tempListVariant[findIndexVariant].ids.push(variant.variantId);
          }
        });
      });
    });

    setListMenu(tempListMenu);
    setListVariant(tempListVariant);
    setMenuTemplate({
      menuTemplateId: data.payload.menuTemplateId,
      menuTemplateName: data.payload.menuTemplateName
    });
  };

  const handleSuccessUpdate = () => {
    notification({
      type: 'success',
      text: `Successfully edited '${menuTemplate?.menuTemplateName}' prices`
    });
    router.push('/home/menu-master-management/menu-template');
  };

  const handleClickCancel = useCallback(() => {
    router.push('/home/menu-master-management/menu-template');
  }, [router]);

  const onSubmit = useCallback(
    (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      e.preventDefault();

      const mapAvailabilityMenuItem = listMenu.reduce((list, menu) => {
        const temp = menu.ids.reduce((ids, id) => {
          return { ...ids, [id]: menu.price };
        }, {});
        return { ...list, ...temp };
      }, {});

      const mapAvailabilityVariant = listVariant.reduce((list, variant) => {
        const temp = variant.ids.reduce((ids, id) => {
          return { ...ids, [id]: variant.price };
        }, {});
        return { ...list, ...temp };
      }, {});

      const payload: MenuTemplateType.UpdatePricingMenuTemplateParamsType = {
        mapAvailabilityMenuItem,
        mapAvailabilityVariant,
        menuTemplateId: menuTemplate?.menuTemplateId || ''
      };

      updatePricingMenuTemplateMt.mutate(payload as never);
    },
    [
      listMenu,
      listVariant,
      menuTemplate?.menuTemplateId,
      updatePricingMenuTemplateMt
    ]
  );

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Template',
        key: '2',
        href: '/home/menu-master-management/menu-template'
      },
      {
        label: 'Edit Prices',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        {isMapping && (
          <Alert sx={{ mb: 4 }} severity="info">
            Please click 'submit' to finish your menu template's changes!
          </Alert>
        )}
        <Card sx={{ mb: 6 }}>
          <ListMenu
            listMenu={listMenu}
            setListMenu={setListMenu}
            menuTemplate={menuTemplate}
          />
        </Card>
        <Card sx={{ mb: 6 }}>
          <ListVariant
            listVariant={listVariant}
            setListVariant={setListVariant}
            menuTemplate={menuTemplate}
          />
        </Card>
        <Card>
          <CardActions
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
            {!isMapping && <Button onClick={handleClickCancel}>Cancel</Button>}
            <Button
              variant="contained"
              onClick={onSubmit}
              disabled={updatePricingMenuTemplateMt.isLoading}>
              Submit
            </Button>
          </CardActions>
        </Card>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      handleClickCancel,
      listMenu,
      listVariant,
      menuTemplate,
      onSubmit,
      updatePricingMenuTemplateMt.isLoading,
      isMapping
    ]
  );

  return renderMain;
};

export default PricingMenuTemplatePage;
