import { TemplateLayout } from '@middleware/components';
import React, { useMemo } from 'react';

const EditPromoGojekPage = () => {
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
        label: 'Edit Promo',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        Edit Promo Gojek Page
      </TemplateLayout>
    ),
    [breadcrumbs]
  );

  return renderMain;
};

export default EditPromoGojekPage;
