// ** React Imports
import { ReactNode } from 'react';

// ** Component Imports

// ** Types
import { NavGroup } from '@core/layouts/types';
import { acl } from '@middleware/utils';

interface Props {
  navGroup?: NavGroup
  children: ReactNode
}

const CanViewNavGroup = (props: Props) => {
  // ** Props
  const { children, navGroup } = props;


  if(navGroup?.access && !acl.listRoleAccess(navGroup.access)) return null;

  return navGroup ? <>{children}</> : null;
};

export default CanViewNavGroup;
