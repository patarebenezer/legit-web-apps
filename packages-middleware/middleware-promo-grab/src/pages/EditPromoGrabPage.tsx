import { TemplateLayout } from '@middleware/components';
import React, { useMemo } from 'react';

const EditPromoGrabPage = () => {
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Promo',
        key: '1'
      },
      {
        label: 'GrabFood',
        key: '2',
        href: '/home/promo/grab'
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
        Edit Promo Grab Page
      </TemplateLayout>
    ),
    [breadcrumbs]
  );

  return renderMain;
};

export default EditPromoGrabPage;
