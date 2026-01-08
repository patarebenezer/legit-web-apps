import { TemplateLayout } from '@middleware/components';
import React, { useMemo } from 'react';

const ViewPromoGojekPage = () => {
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
        label: 'View Promo',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        View Promo Gojek Page
      </TemplateLayout>
    ),
    [breadcrumbs]
  );

  return renderMain;
};

export default ViewPromoGojekPage;
