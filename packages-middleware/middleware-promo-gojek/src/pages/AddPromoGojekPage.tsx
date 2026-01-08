import { TemplateLayout } from '@middleware/components';
import React, { useMemo } from 'react';

const AddPromoGojekPage = () => {
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Promo',
        key: '1'
      },
      {
        label: 'GoFood',
        key: '2',
        href: '/home/promo/gojek'
      },
      {
        label: 'Add Promo',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        Add Promo Gojek Page
      </TemplateLayout>
    ),
    [breadcrumbs]
  );

  return renderMain;
};

export default AddPromoGojekPage;
