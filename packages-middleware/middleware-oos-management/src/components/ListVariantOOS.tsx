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
import columnVariant from 'src/column/columnVariant';
import { VariantType } from 'src/pages/oos-setting/OOSSettingPage';

type ListVariantOOSProps = {
  canManage: boolean;
  listVariant: VariantType[];
  setListVariant: (value: VariantType[]) => void;
  statusChecked: boolean | null;
  setStatusChecked: (value: boolean | null) => void;
  isAnyMenuChecked: boolean;
  isAnyVariantChecked: boolean;
};

const ListVariantOOS = (props: ListVariantOOSProps) => {
  const {
    canManage,
    listVariant,
    setListVariant,
    statusChecked,
    setStatusChecked,
    isAnyMenuChecked,
    isAnyVariantChecked
  } = props;

  const anchorRefVariant = React.useRef<HTMLButtonElement>(null);
  const [isOpenActionVariant, setIsOpenActionVariant] =
    useState<boolean>(false);
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });

  const handleCloseActionVariant = useCallback(
    (event: Event | React.SyntheticEvent) => {
      if (anchorRefVariant?.current?.contains(event.target as HTMLElement)) {
        return;
      }
      setIsOpenActionVariant(false);
    },
    []
  );

  const renderCheckboxVariant = useCallback(
    (data: VariantType, variantGroupId: string) => {
      const handleCheckMenu = (checked: boolean) => {
        const temp = [...listVariant];
        const index = temp.findIndex(e => e.variantGroupId === variantGroupId);
        temp[index].isChecked = checked;
        setListVariant(temp);
        setStatusChecked(data.variantAvailability);
      };

      return (
        <Checkbox
          checked={data.isChecked}
          onChange={e => handleCheckMenu(e.target.checked)}
          disabled={
            (data.variantAvailability !== statusChecked &&
              (isAnyVariantChecked || isAnyMenuChecked)) ||
            !canManage
          }
        />
      );
    },
    [
      canManage,
      isAnyMenuChecked,
      isAnyVariantChecked,
      listVariant,
      setListVariant,
      setStatusChecked,
      statusChecked
    ]
  );

  const renderHeaderVariant = useMemo(() => {
    const firstStatus = listVariant[0]?.variantAvailability;
    const isAllVariantSameStatus = !listVariant.some(
      e => e.variantAvailability !== firstStatus
    );
    const isAllVariantChecked =
      !isEmpty(listVariant) && !listVariant.some(e => !e.isChecked);
    const isAllActiveChecked = !listVariant.some(
      e => e.variantAvailability && !e.isChecked
    );
    const isAllInactiveChecked = !listVariant.some(
      e => !e.variantAvailability && !e.isChecked
    );

    const handleAllVariant = (checked: boolean) => {
      setListVariant(
        listVariant.map(item => ({ ...item, isChecked: checked }))
      );
      if (checked) {
        setStatusChecked(firstStatus);
      }
    };

    const handleAllActive = () => {
      setListVariant(
        listVariant.map(item => ({
          ...item,
          isChecked: item.variantAvailability
        }))
      );
      setStatusChecked(true);
      setIsOpenActionVariant(false);
    };

    const handleAllInactive = () => {
      setListVariant(
        listVariant.map(item => ({
          ...item,
          isChecked: !item.variantAvailability
        }))
      );
      setStatusChecked(false);
      setIsOpenActionVariant(false);
    };

    const handleUncheckAll = () => {
      setListVariant(listVariant.map(item => ({ ...item, isChecked: false })));
      setIsOpenActionVariant(false);
    };

    if (isAllVariantSameStatus) {
      return (
        <Checkbox
          checked={isAllVariantChecked}
          onChange={e => handleAllVariant(e.target.checked)}
          disabled={
            isEmpty(listVariant) ||
            (statusChecked !== null && firstStatus !== statusChecked) ||
            !canManage
          }
        />
      );
    }

    return (
      <>
        <IconButton
          ref={anchorRefVariant}
          onClick={() => setIsOpenActionVariant(!isOpenActionVariant)}>
          {isOpenActionVariant ? <ExpandLess /> : <ExpandMore />}
        </IconButton>
        <CustomMenuList
          isOpen={isOpenActionVariant}
          anchorRef={anchorRefVariant}
          onClose={handleCloseActionVariant}>
          <MenuItem
            onClick={handleAllActive}
            disabled={
              isAllActiveChecked ||
              (statusChecked === false && isAnyMenuChecked)
            }>
            Pilih semua yang aktif
          </MenuItem>
          <MenuItem
            onClick={handleAllInactive}
            disabled={
              isAllInactiveChecked ||
              (statusChecked === true && isAnyMenuChecked)
            }>
            Pilih semua yang nonaktif
          </MenuItem>
          <MenuItem onClick={handleUncheckAll} disabled={!isAnyVariantChecked}>
            Hapus semua pilihan
          </MenuItem>
        </CustomMenuList>
      </>
    );
  }, [
    canManage,
    handleCloseActionVariant,
    isAnyMenuChecked,
    isAnyVariantChecked,
    isOpenActionVariant,
    listVariant,
    setListVariant,
    setStatusChecked,
    statusChecked
  ]);

  const renderMain = useMemo(
    () => (
      <Card>
        <TableWrapper
          column={
            columnVariant(
              pagination.offset,
              renderCheckboxVariant,
              renderHeaderVariant
            ) as MRT_ColumnDef<any>[]
          }
          data={listVariant.slice(
            pagination.offset,
            pagination.offset + pagination.limit
          )}
          totalData={listVariant.length}
          viewCustomHeader
          customHeader={<Typography fontWeight="bold">Variant</Typography>}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          hidePageSize
        />
      </Card>
    ),
    [listVariant, renderCheckboxVariant, renderHeaderVariant, pagination]
  );

  return renderMain;
};

export default ListVariantOOS;
