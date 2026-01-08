/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Types Import
import { Settings } from '@core/context/settingsContext';
import { NavGroup, NavSectionTitle, VerticalNavItemsType } from '@core/layouts/types';

// ** Custom Menu Components
import VerticalNavLink from './VerticalNavLink';
import VerticalNavGroup from './VerticalNavGroup';

import { VerticalNavigationType } from '@src/navigation/vertical';
interface Props {
  parent?: NavGroup
  navHover?: boolean
  settings: Settings
  navVisible?: boolean
  groupActive: string[]
  isSubToSub?: NavGroup
  currentActiveGroup: string[]
  navigationBorderWidth: number
  verticalNavItems?: VerticalNavItemsType
  saveSettings: (values: Settings) => void
  setGroupActive: (value: string[]) => void
  setCurrentActiveGroup: (item: string[]) => void
}

const resolveNavItemComponent = (item: NavGroup | VerticalNavigationType | NavSectionTitle) => {
  // if ((item as NavSectionTitle).sectionTitle) return VerticalNavSectionTitle;
  if ((item as NavGroup).children) return VerticalNavGroup;

  return VerticalNavLink;
};

const VerticalNavItems = (props: Props) => {
  // ** Props
  const { verticalNavItems } = props;

  const renderMenuItems = verticalNavItems?.map((item: NavGroup | VerticalNavigationType | NavSectionTitle, index: number) => {
    const TagName: any = resolveNavItemComponent(item);

    return <TagName {...props} key={index} item={item} />;
  });

  return renderMenuItems;
};

export default VerticalNavItems;
