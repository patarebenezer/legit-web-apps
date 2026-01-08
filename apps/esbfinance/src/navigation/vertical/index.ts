// ** Type import
import { VerticalNavItemsType } from '@core/layouts/types'
import { FileDocumentOutline, GoogleCirclesExtended, HomeOutline } from 'mdi-material-ui'

type DataMenu = {
  title?: string
  path?: string
  icon?: any
  children?: any
}

interface ListMenu {
  menu_id: number,
  menu_name: string,
  menu_url: string,
  menu_icon: string,
  menu_order: string,
  is_visible: boolean,
  parent_menu_id: string | null,
  parent_menu: string | null,
  sub_menu: ListMenu[]
}

const navigation = (props: ListMenu[]): VerticalNavItemsType => {
  let dataNav: any = [];
  props.forEach((parent: ListMenu) => {
    let dataChild: DataMenu[] = []
    parent?.sub_menu.forEach((child: ListMenu) => {
      if (child.is_visible) {
        dataChild.push({
          title: child.menu_name,
          path: child.menu_url
        });
      }
    })
    const iconParent = parent.menu_icon === "HomeOutline" ? HomeOutline :
      parent.menu_icon === "FileDocumentOutline" ? FileDocumentOutline :
        GoogleCirclesExtended;
    let dataParent: DataMenu = {
      title: parent.menu_name,
      icon: iconParent,
    };
    if (dataChild.length === 0) dataParent.path = parent.menu_url;
    if (dataChild.length > 0) dataParent.children = dataChild;
    if (parent.is_visible) dataNav.push(dataParent);
  });

  return dataNav;
}

export default navigation
