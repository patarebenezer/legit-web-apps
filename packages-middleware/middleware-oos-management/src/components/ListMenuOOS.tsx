import { CustomMenuList, TableWrapper } from '@middleware/components';
import { TablesType } from '@middleware/types';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import {
  Card,
  Checkbox,
  IconButton,
  MenuItem,
  Typography
} from '@mui/material';
import { isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useMemo, useState } from 'react';
import columnMenu from 'src/column/columnMenu';
import { MenuType } from 'src/pages/oos-setting/OOSSettingPage';

type ListMenuOOSProps = {
  canManage: boolean;
  listMenu: MenuType[];
  setListMenu: (value: MenuType[]) => void;
  statusChecked: boolean | null;
  setStatusChecked: (value: boolean | null) => void;
  isAnyMenuChecked: boolean;
  isAnyVariantChecked: boolean;
};

const ListMenuOOS = (props: ListMenuOOSProps) => {
  const {
    canManage,
    listMenu,
    setListMenu,
    statusChecked,
    setStatusChecked,
    isAnyMenuChecked,
    isAnyVariantChecked
  } = props;

  const anchorRefMenu = React.useRef<HTMLButtonElement>(null);

  const [isOpenActionMenu, setIsOpenActionMenu] = useState<boolean>(false);
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });

  const handleCloseActionMenu = useCallback(
    (event: Event | React.SyntheticEvent) => {
      if (anchorRefMenu?.current?.contains(event.target as HTMLElement)) {
        return;
      }
      setIsOpenActionMenu(false);
    },
    []
  );

  const renderCheckboxMenu = useCallback(
    (data: MenuType, menuItemId: number) => {
      const handleCheckMenu = (checked: boolean) => {
        const temp = [...listMenu];
        const index = temp.findIndex(e => e.menuItemId === menuItemId);
        temp[index].isChecked = checked;
        setListMenu(temp);
        setStatusChecked(data.menuItemAvailability);
      };

      return (
        <Checkbox
          checked={data.isChecked}
          onChange={e => handleCheckMenu(e.target.checked)}
          disabled={
            (data.menuItemAvailability !== statusChecked &&
              (isAnyMenuChecked || isAnyVariantChecked)) ||
            !canManage
          }
        />
      );
    },
    [
      canManage,
      isAnyMenuChecked,
      isAnyVariantChecked,
      listMenu,
      setListMenu,
      setStatusChecked,
      statusChecked
    ]
  );

  const renderHeaderMenu = useMemo(() => {
    const firstStatus = listMenu[0]?.menuItemAvailability;
    const isAllMenuSameStatus = !listMenu.some(
      e => e.menuItemAvailability !== firstStatus
    );
    const isAllMenuChecked =
      !isEmpty(listMenu) && !listMenu.some(e => !e.isChecked);
    const isAllActiveChecked = !listMenu.some(
      e => e.menuItemAvailability && !e.isChecked
    );
    const isAllInactiveChecked = !listMenu.some(
      e => !e.menuItemAvailability && !e.isChecked
    );

    const handleAllMenu = (checked: boolean) => {
      setListMenu(listMenu.map(item => ({ ...item, isChecked: checked })));
      if (checked) {
        setStatusChecked(firstStatus);
      }
    };

    const handleAllActive = () => {
      setListMenu(
        listMenu.map(item => ({
          ...item,
          isChecked: item.menuItemAvailability
        }))
      );
      setStatusChecked(true);
      setIsOpenActionMenu(false);
    };

    const handleAllInactive = () => {
      setListMenu(
        listMenu.map(item => ({
          ...item,
          isChecked: !item.menuItemAvailability
        }))
      );
      setStatusChecked(false);
      setIsOpenActionMenu(false);
    };

    const handleUncheckAll = () => {
      setListMenu(listMenu.map(item => ({ ...item, isChecked: false })));
      setIsOpenActionMenu(false);
    };

    if (isAllMenuSameStatus) {
      return (
        <Checkbox
          checked={isAllMenuChecked}
          onChange={e => handleAllMenu(e.target.checked)}
          disabled={
            isEmpty(listMenu) ||
            (statusChecked !== null && firstStatus !== statusChecked) ||
            !canManage
          }
        />
      );
    }

    return (
      <>
        <IconButton
          ref={anchorRefMenu}
          onClick={() => setIsOpenActionMenu(!isOpenActionMenu)}>
          {isOpenActionMenu ? <ExpandLess /> : <ExpandMore />}
        </IconButton>
        <CustomMenuList
          isOpen={isOpenActionMenu}
          anchorRef={anchorRefMenu}
          onClose={handleCloseActionMenu}>
          <MenuItem
            onClick={handleAllActive}
            disabled={
              isAllActiveChecked ||
              (statusChecked === false && isAnyVariantChecked)
            }>
            Pilih semua yang aktif
          </MenuItem>
          <MenuItem
            onClick={handleAllInactive}
            disabled={
              isAllInactiveChecked ||
              (statusChecked === true && isAnyVariantChecked)
            }>
            Pilih semua yang nonaktif
          </MenuItem>
          <MenuItem onClick={handleUncheckAll} disabled={!isAnyMenuChecked}>
            Hapus semua pilihan
          </MenuItem>
        </CustomMenuList>
      </>
    );
  }, [
    canManage,
    handleCloseActionMenu,
    isAnyMenuChecked,
    isAnyVariantChecked,
    isOpenActionMenu,
    listMenu,
    setListMenu,
    setStatusChecked,
    statusChecked
  ]);

  const renderMain = useMemo(
    () => (
      <Card>
        <TableWrapper
          column={
            columnMenu(
              pagination.offset,
              renderCheckboxMenu,
              renderHeaderMenu
            ) as MRT_ColumnDef<any>[]
          }
          data={listMenu.slice(
            pagination.offset,
            pagination.offset + pagination.limit
          )}
          totalData={listMenu.length}
          viewCustomHeader
          customHeader={<Typography fontWeight="bold">Menu</Typography>}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          hidePageSize
        />
      </Card>
    ),
    [listMenu, renderCheckboxMenu, renderHeaderMenu, pagination]
  );

  return renderMain;
};

export default ListMenuOOS;
