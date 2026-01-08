// ** React Import
import { ReactNode } from 'react';

// ** Next Import
import Link from 'next/link';

// ** MUI Imports
import IconButton from '@mui/material/IconButton';
import Box, { BoxProps } from '@mui/material/Box';
import { styled, useTheme } from '@mui/material/styles';

// ** Icons
import Close from 'mdi-material-ui/Close';

// ** Type Import
import { Settings } from '@core/context/settingsContext';

// ** Configs
import { GripLogoWhite } from '@middleware/assets';

interface Props {
  hidden: boolean;
  navHover: boolean;
  settings: Settings;
  collapsedNavWidth: number;
  menuLockedIcon?: ReactNode;
  menuUnlockedIcon?: ReactNode;
  navigationBorderWidth: number;
  toggleNavVisibility: () => void;
  saveSettings: (values: Settings) => void;
  verticalNavMenuBranding?: (props?: any) => ReactNode;
  navVisible: boolean;
}

// ** Styled Components
const MenuHeaderWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  paddingRight: theme.spacing(4),
  justifyContent: 'space-between',
  transition: 'padding .25s ease-in-out',
  minHeight: theme.mixins.toolbar.minHeight
}));


const StyledLink = styled('a')({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none'
});

const VerticalNavHeader = (props: Props) => {
  // ** Props
  const {
    hidden,
    navHover,
    settings,
    saveSettings,
    collapsedNavWidth,
    toggleNavVisibility,
    navigationBorderWidth,
    menuLockedIcon: userMenuLockedIcon,
    menuUnlockedIcon: userMenuUnlockedIcon,
    verticalNavMenuBranding: userVerticalNavMenuBranding
  } = props;

  // ** Hooks & Vars
  const theme = useTheme();
  const { skin, direction, navCollapsed } = settings;

  const svgFillSecondary = () => {
    if (skin === 'semi-dark' && theme.palette.mode === 'light') {
      return `rgba(${theme.palette.customColors.dark}, 0.68)`;
    } else if (skin === 'semi-dark' && theme.palette.mode === 'dark') {
      return `rgba(${theme.palette.customColors.light}, 0.68)`;
    } else {
      return theme.palette.text.secondary;
    }
  };
  const svgFillDisabled = () => {
    if (skin === 'semi-dark' && theme.palette.mode === 'light') {
      return `rgba(${theme.palette.customColors.dark}, 0.38)`;
    } else if (skin === 'semi-dark' && theme.palette.mode === 'dark') {
      return `rgba(${theme.palette.customColors.light}, 0.38)`;
    } else {
      return theme.palette.text.disabled;
    }
  };

  const menuHeaderPaddingLeft = () => {
    if (navCollapsed && !navHover) {
      if (userVerticalNavMenuBranding) {
        return 0;
      } else {
        return (collapsedNavWidth - navigationBorderWidth - 40) / 8;
      }
    } else {
      return 5.5;
    }
  };

  const svgRotationDeg = () => {
    if (navCollapsed) {
      if (direction === 'rtl') {
        if (navHover) {
          return 0;
        } else {
          return 180;
        }
      } else {
        if (navHover) {
          return 180;
        } else {
          return 0;
        }
      }
    } else {
      if (direction === 'rtl') {
        return 180;
      } else {
        return 0;
      }
    }
  };

  return (
    <MenuHeaderWrapper
      className="nav-header"
      sx={{ pl: menuHeaderPaddingLeft() }}>
      {userVerticalNavMenuBranding ? (
        userVerticalNavMenuBranding(props)
      ) : (
        <Link href="/" passHref>
          <StyledLink>
            {navCollapsed && !navHover ? (
              <Box sx={{ ml: -3 }}>
                <svg
                  width="50"
                  height="30"
                  viewBox="0 0 57 33"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0.063492 16.1825C0.063492 11.3571 3.20635 7.99206 7.68254 7.99206C9.84127 7.99206 11.5556 8.81746 12.4127 10.119L12.6667 8.53174H17.2698V23.3889C17.2698 29.0714 14 32.5 8.57143 32.5C3.71429 32.5 0.444444 29.7381 0 25.2302H4.95238C5.04762 27.0079 6.38095 28.0556 8.53968 28.0556C10.8889 28.0556 12.381 26.6587 12.381 24.4048V22.3413C11.4286 23.4841 9.65079 24.2143 7.5873 24.2143C3.14286 24.2143 0.063492 20.9444 0.063492 16.1825ZM4.98413 16.0556C4.98413 18.3413 6.50794 19.9603 8.66667 19.9603C10.8889 19.9603 12.381 18.4048 12.381 16.0556C12.381 13.7381 10.8889 12.246 8.63492 12.246C6.47619 12.246 4.98413 13.8016 4.98413 16.0556Z"
                    fill="white"
                  />
                  <path
                    d="M30.5972 8.53174V13.1349H29.0417C26.248 13.1349 24.5655 14.373 24.5655 17.5159V24.4048H19.6766V8.56349H24.2798L24.5337 10.9127C25.2004 9.35714 26.5972 8.30952 28.7242 8.30952C29.2956 8.30952 29.9306 8.37301 30.5972 8.53174Z"
                    fill="white"
                  />
                  <path
                    d="M34.2123 6.05555C32.6567 6.05555 31.4187 4.81746 31.4187 3.2619C31.4187 1.70635 32.6567 0.5 34.2123 0.5C35.7361 0.5 36.9742 1.70635 36.9742 3.2619C36.9742 4.81746 35.7361 6.05555 34.2123 6.05555ZM31.7996 24.4048V8.53174H36.6885V24.4048H31.7996Z"
                    fill="white"
                  />
                  <path
                    d="M39.0863 32.0238V8.53174H43.6895L43.9435 10.4683C44.8323 9.00794 46.8323 8.02381 49.0863 8.02381C53.499 8.02381 56.5784 11.1032 56.5784 16.2143C56.5784 21.2302 53.8482 24.8492 49.1181 24.8492C46.9276 24.8492 44.8958 24.0238 43.9752 22.8175V32.0238H39.0863ZM44.0069 16.4683C44.0069 18.8492 45.5942 20.4365 47.88 20.4365C50.1974 20.4365 51.6577 18.8175 51.6577 16.4683C51.6577 14.119 50.1974 12.5 47.88 12.5C45.5942 12.5 44.0069 14.0873 44.0069 16.4683Z"
                    fill="white"
                  />
                </svg>
              </Box>
            ) : (
              <GripLogoWhite />
            )}
          </StyledLink>
        </Link>
      )}

      {hidden ? (
        <IconButton
          disableRipple
          disableFocusRipple
          onClick={toggleNavVisibility}
          sx={{ p: 0, backgroundColor: 'transparent !important' }}>
          <Close fontSize="small" />
        </IconButton>
      ) : (
        <IconButton
          disableRipple
          disableFocusRipple
          onClick={() =>
            saveSettings({ ...settings, navCollapsed: !navCollapsed })
          }
          sx={{
            p: 0,
            color: 'text.primary',
            backgroundColor: 'transparent !important'
          }}>
          {userMenuLockedIcon && userMenuUnlockedIcon ? (
            navCollapsed ? (
              userMenuUnlockedIcon
            ) : (
              userMenuLockedIcon
            )
          ) : (
            <Box
              width={22}
              fill="none"
              height={22}
              component="svg"
              viewBox="0 0 22 22"
              xmlns="http://www.w3.org/2000/svg"
              sx={{
                transform: `rotate(${svgRotationDeg()}deg)`,
                transition: 'transform .25s ease-in-out .35s'
              }}>
              <path
                fill={svgFillSecondary()}
                d="M11.4854 4.88844C11.0082 4.41121 10.2344 4.41121 9.75716 4.88844L4.51029 10.1353C4.03299 10.6126 4.03299 11.3865 4.51029 11.8638L9.75716 17.1107C10.2344 17.5879 11.0082 17.5879 11.4854 17.1107C11.9626 16.6334 11.9626 15.8597 11.4854 15.3824L7.96674 11.8638C7.48943 11.3865 7.48943 10.6126 7.96674 10.1353L11.4854 6.61667C11.9626 6.13943 11.9626 5.36568 11.4854 4.88844Z"
              />
              <path
                fill={svgFillDisabled()}
                d="M15.8683 4.88844L10.6214 10.1353C10.1441 10.6126 10.1441 11.3865 10.6214 11.8638L15.8683 17.1107C16.3455 17.5879 17.1193 17.5879 17.5965 17.1107C18.0737 16.6334 18.0737 15.8597 17.5965 15.3824L14.0779 11.8638C13.6005 11.3865 13.6005 10.6126 14.0779 10.1353L17.5965 6.61667C18.0737 6.13943 18.0737 5.36568 17.5965 4.88844C17.1193 4.41121 16.3455 4.41121 15.8683 4.88844Z"
              />
            </Box>
          )}
        </IconButton>
      )}
    </MenuHeaderWrapper>
  );
};

export default VerticalNavHeader;
