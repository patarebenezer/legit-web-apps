import { TemplateLayout } from '@middleware/components';
import React, { useMemo } from 'react';

const ViewPromoGrabPage = () => {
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
        label: 'View Promo',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        View Promo Grab Page
      </TemplateLayout>
    ),
    [breadcrumbs]
  );

  return renderMain;
};

export default ViewPromoGrabPage;
