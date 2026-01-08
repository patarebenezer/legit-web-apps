// ** React Imports
import { ReactNode } from 'react';

// ** Types
import { acl } from '@middleware/utils';
import { VerticalNavigationType } from '@src/navigation/vertical';

interface Props {
  navLink?: VerticalNavigationType
  children: ReactNode
}

const CanViewNavLink = (props: Props) => {
  // ** Props
  const { children, navLink } = props;

  if(navLink?.access && !acl.listRoleAccess(navLink?.access)) return null;

  return children;
};

export default CanViewNavLink;
