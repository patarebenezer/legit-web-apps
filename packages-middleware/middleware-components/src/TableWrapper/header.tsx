import { Box, Button } from '@mui/material';
import React from 'react';
import { TablesType } from '@middleware/types';
import { isEmpty } from 'lodash';

const CustomHeader = (props: TablesType.CustomHeaderProps) => {
  const { viewCustomHeader, customHeader, right, rightComponent, rightAction } =
    props;

  if (viewCustomHeader) {
    return (
      <Box sx={{ p: 5, display: 'flex', gap: 5, flexWrap: 'wrap', flex: 1 }}>
        {customHeader}
        {right && (
          <Box display="flex" alignItems="start" gap={2}>
            {rightComponent}
            {!isEmpty(rightAction?.label) && (
              <Button
                variant={rightAction?.variant || 'contained'}
                startIcon={rightAction?.startIcon}
                endIcon={rightAction?.endIcon}
                onClick={rightAction?.onClick}
                disabled={rightAction?.disabled}
                sx={{ height: 56 }}>
                {rightAction?.label}
              </Button>
            )}
          </Box>
        )}
      </Box>
    );
  }

  return null;
};

export default CustomHeader;
