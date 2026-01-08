import { Box, Breadcrumbs, Link, Typography } from '@mui/material';
import React from 'react';

type TemplateLayoutProps = {
  breadcrumbs?: BreadCrumbsProps[];
  children: React.ReactNode;
  right?: React.ReactNode;
  minWidth?: number;
};

type BreadCrumbsProps = {
  label: string;
  href?: string;
  key: string;
};

const TemplateLayout = (props: TemplateLayoutProps) => {
  const { breadcrumbs, children, right, minWidth } = props;

  const renderBreadCrumbs = () => {
    return breadcrumbs?.map((e, idx) => {
      const isLast = breadcrumbs.length === idx + 1;
      if (e.href) {
        return (
          <Link key={e.key} href={e.href}>
            <Typography variant="h6" color={isLast ? 'text' : '#4C4E6461'}>
              {e.label}
            </Typography>
          </Link>
        );
      }

      return (
        <Typography
          key={e.key}
          variant="h6"
          color={isLast ? 'text' : '#4C4E6461'}>
          {e.label}
        </Typography>
      );
    });
  };

  const renderSeparator = (
    <Typography variant="h6" color="#4C4E6461">
      /
    </Typography>
  );

  return (
    <Box
      sx={theme => ({
        px: 6,
        minWidth,
        [theme.breakpoints.down('md')]: { px: 1 }
      })}>
      <Box sx={{ mb: 6, display: 'flex', justifyContent: 'center' }}>
        {breadcrumbs && (
          <Breadcrumbs sx={{ flex: 1 }} separator={renderSeparator}>
            {renderBreadCrumbs()}
          </Breadcrumbs>
        )}
        {right}
      </Box>
      {children}
    </Box>
  );
};

export default TemplateLayout;
