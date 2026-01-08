import { ReactNode } from 'react';

import useMediaQuery from '@mui/material/useMediaQuery';
import { styled, useTheme } from '@mui/material/styles';

interface LoginIlustrationProp {
  image?: ReactNode
}

const MaskImg = styled('img')(({ theme }) => ({
  zIndex: -1,
  bottom: '7%',
  width: '110%',
  position: 'absolute',
  [theme.breakpoints.down('lg')]: {
    bottom: '17.5%'
  }
}));

const LoginIlustration = (props: LoginIlustrationProp) => {
  const { image } = props;
  const theme = useTheme();
  const hidden = useMediaQuery(theme.breakpoints.down('md'));

  const src = (image as string) || '/images/pages/auth-v2-register-mask-light.png';

  if (!hidden) {
    return <>{image && typeof image !== 'string' ? image : <MaskImg alt='mask' sx={{ height: 400 }} src={src} />}</>;
  } else {
    return null;
  }
};

export default LoginIlustration;
