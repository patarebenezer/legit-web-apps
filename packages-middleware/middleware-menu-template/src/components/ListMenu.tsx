import { TableWrapper } from '@middleware/components';
import { TablesType } from '@middleware/types';
import { Search } from '@mui/icons-material';
import { Box, InputAdornment, TextField, Typography } from '@mui/material';
import { debounce } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useMemo, useState } from 'react';
import { NumericFormat } from 'react-number-format';
import ListMenuColumn from 'src/columns/ListMenuColumn';
import { ListMenuVariantProps } from 'src/pages/PricingMenuTemplatePage';

type ListMenuProps = {
  listMenu: ListMenuVariantProps[];
  setListMenu: (value: ListMenuVariantProps[]) => void;
  menuTemplate?: { menuTemplateId: string; menuTemplateName: string };
};

const ListMenu = (props: ListMenuProps) => {
  const { listMenu, setListMenu, menuTemplate } = props;

  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 5,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');

  const filteredData = useMemo(() => {
    return listMenu.filter(e =>
      e.name.toLowerCase().includes(valueSearch.toLowerCase())
    );
  }, [listMenu, valueSearch]);

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const customHeader = useMemo(
    () => (
      <Box>
        <Typography fontWeight="500" fontSize={20} mb={1}>
          List Menu Item
        </Typography>
        <Typography mb={5} color="GrayText">
          Menu template name: <strong>{menuTemplate?.menuTemplateName}</strong>
        </Typography>
        <TextField
          label="Search menu item..."
          variant="outlined"
          id="search"
          size="small"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search />
              </InputAdornment>
            ),
            onChange: e => handleChangeSearch(e.target.value)
          }}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 300 },
            [theme.breakpoints.down('md')]: { minWidth: 300, flex: 1 }
          })}
        />
      </Box>
    ),
    [handleChangeSearch, menuTemplate?.menuTemplateName]
  );

  const renderPrice = useCallback(
    (name: string) => (
      <NumericFormat
        label="Price"
        placeholder="Enter price"
        allowNegative={false}
        customInput={TextField}
        thousandSeparator="."
        decimalSeparator=","
        size="small"
        InputProps={{
          startAdornment: <InputAdornment position="start">Rp</InputAdornment>
        }}
        fullWidth
        value={listMenu.find(e => e.name === name)?.price}
        onValueChange={val => {
          const temp = listMenu;
          const findIndex = temp.findIndex(e => e.name === name);
          if (findIndex !== -1) {
            temp[findIndex].price = val.floatValue || 0;
            setListMenu(temp);
          }
        }}
      />
    ),
    [listMenu, setListMenu]
  );

  const renderMain = useMemo(
    () => (
      <TableWrapper
        column={
          ListMenuColumn(pagination.offset, renderPrice) as MRT_ColumnDef<any>[]
        }
        data={filteredData.slice(
          pagination.offset,
          pagination.offset + pagination.limit
        )}
        totalData={filteredData.length}
        enablePagination
        limit={pagination.limit}
        offset={pagination.offset}
        onChangePagination={setPagination}
        viewCustomHeader
        customHeader={customHeader}
      />
    ),
    [pagination, filteredData, customHeader, renderPrice]
  );

  return renderMain;
};

export default ListMenu;
