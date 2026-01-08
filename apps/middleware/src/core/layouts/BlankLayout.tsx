// ** MUI Imports
import { styled } from '@mui/material/styles';
import Box, { BoxProps } from '@mui/material/Box';

// ** Types
import { BlankLayoutProps } from '../layouts/types';

// Styled component for Blank Layout component
const BlankLayoutWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  height: '100vh',
  '& .content-center': {
    display: 'flex',
    minHeight: '100vh',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(5)
  }
}));

const BlankLayout = ({ children }: BlankLayoutProps) => {
  return (
    <BlankLayoutWrapper className='layout-wrapper'>
      <Box sx={{ minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>{children}</Box>
    </BlankLayoutWrapper>
  );
};

export default BlankLayout;
