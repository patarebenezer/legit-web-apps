import { ClickAwayListener, Grow, MenuList, Paper, Popper, PopperPlacementType, SxProps, Theme } from '@mui/material';
import React from 'react';

type CustomMenuListProps = {
  isOpen: boolean;
  anchorRef: React.RefObject<HTMLButtonElement>,
  onClose: (event: Event | React.SyntheticEvent) => void;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  customPlacement?: PopperPlacementType
};

const CustomMenuList = (props: CustomMenuListProps) => {
  const {
    isOpen,
    anchorRef,
    onClose,
    children,
    sx,
    customPlacement = 'bottom-start'
  } = props;

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      onClose(event);
    } else if (event.key === 'Escape') {
      onClose(event);
    }
  }

  return (
    <Popper
      open={isOpen}
      anchorEl={anchorRef.current}
      placement={customPlacement}
      transition
      sx={{ zIndex: 10 }}
    >
      {({ TransitionProps, placement }) => (
        <Grow
          {...TransitionProps}
          style={{
            transformOrigin:
              placement === 'bottom-start' ? 'left top' : 'right top'
          }}
        >
          <Paper>
            <ClickAwayListener onClickAway={onClose}>
              <MenuList
                autoFocusItem={isOpen}
                id="composition-menu"
                aria-labelledby="composition-button"
                onKeyDown={handleListKeyDown}
                sx={sx}
              >
                {children}
              </MenuList>
            </ClickAwayListener>
          </Paper>
        </Grow>
      )}
    </Popper>
  );
};

export default CustomMenuList;