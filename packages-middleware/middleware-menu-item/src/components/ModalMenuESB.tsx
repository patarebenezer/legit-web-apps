import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper } from '@middleware/components';
import { CompanyType, MenuItemType, TablesType } from '@middleware/types';
import { BackupTable, Close, Search } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { debounce, isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useMemo, useState } from 'react';
import MenuItemESBColumn from 'src/columns/MenuItemESBColumn';

type ModalMenuESBProps = {
  isOpen: boolean;
  onClose: () => void;
  handleErrorApi: (error: any) => void;
  onCopyMenuESB: (data: MenuItemType.DetailMenuItemESBPayload) => void;
};

const ModalMenuESB = (props: ModalMenuESBProps) => {
  const { isOpen, onClose, handleErrorApi, onCopyMenuESB } = props;
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listMenuESB, setListMenuESB] =
    useState<MenuItemType.ListMenuItemESBPayload>({
      totalRecords: 0,
      totalRecordsFiltered: 0,
      data: []
    });
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyType.CompanyData | null>(null);
  const [valueSearch, setValueSearch] = useState<string>('');
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [copiedMenu, setCopiedMenu] = useState<string>('');

  const listMenuESBPayload: MenuItemType.ListMenuItemESBParamsType = {
    companyCode: selectedCompany?.companyCode || '',
    search: valueSearch,
    ...pagination
  };

  const detailMenuESBPayload: MenuItemType.DetailMenuItemESBParamsType = {
    companyCode: selectedCompany?.companyCode || '',
    mmId: copiedMenu
  };

  const getCompanyQueryOpt: UseQueryOptions<CompanyType.InquireCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getCompanyByUserApi(),
      queryKey: [MQ.INQUIRE_COMPANY_BY_USER_QUERY],
      onSuccess: data => handleSuccessGetCompany(data),
      onError: error => handleErrorApi(error)
    };

  const listMenuESBQuery: UseQueryOptions<MenuItemType.ListMenuItemESBResponseType> =
    {
      queryFn: () => middlewareImpl.getListMenuItemESBApi(listMenuESBPayload),
      queryKey: [MQ.INQUIRE_MENU_ITEMS_ESB_QUERY, listMenuESBPayload],
      onSuccess: data => setListMenuESB(data.payload),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(selectedCompany?.companyCode)
    };

  const detailMenuQuery: UseQueryOptions<MenuItemType.DetailMenuItemESBResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getDetailMenuItemESBApi(detailMenuESBPayload),
      queryKey: [MQ.INQUIRE_DETAIL_MENU_ITEM_ESB_QUERY, detailMenuESBPayload],
      onSuccess: data => handleSuccesGetDetailMenu(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(selectedCompany?.companyCode) && !isEmpty(copiedMenu)
    };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<MenuItemType.ListMenuItemESBResponseType>(listMenuESBQuery);
  useQuery<MenuItemType.DetailMenuItemESBResponseType>(detailMenuQuery);

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
  };

  const handleSuccesGetDetailMenu = (
    data: MenuItemType.DetailMenuItemESBResponseType
  ) => {
    onCopyMenuESB(data.payload);
    setCopiedMenu('');
    setValueSearch('');
    onClose();
  };

  const handleChangeCompany = (value: CompanyType.CompanyData | null) => {
    setSelectedCompany(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleClickCopyMenu = (mmid: string) => {
    setCopiedMenu(mmid);
  };

  const renderNoCompanySelected = useMemo(
    () => (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 6
        }}>
        <BackupTable />
        <Typography mt={4} mb={1} variant="h6">
          No company selected
        </Typography>
        <Typography color="textSecondary">
          Make sure you select the company first to show items from ESB
        </Typography>
      </Box>
    ),
    []
  );

  const renderTable = useMemo(
    () => (
      <TableWrapper
        column={
          MenuItemESBColumn(
            pagination.offset,
            handleClickCopyMenu
          ) as MRT_ColumnDef<any>[]
        }
        data={listMenuESB.data}
        enablePagination
        totalData={listMenuESB.totalRecords}
        limit={pagination.limit}
        offset={pagination.offset}
        onChangePagination={value => setPagination(value)}
      />
    ),
    [
      listMenuESB.data,
      listMenuESB.totalRecords,
      pagination.limit,
      pagination.offset
    ]
  );

  const renderModal = useMemo(
    () => (
      <Dialog
        open={isOpen}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        scroll="body">
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
          <Box>Copy item from ESB</Box>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 6, flexWrap: 'wrap', mt: 2, mb: 5 }}>
            <Autocomplete
              value={selectedCompany}
              options={listCompany}
              onChange={(_, value) => handleChangeCompany(value)}
              id="company"
              getOptionLabel={option => option.companyName}
              isOptionEqualToValue={(option, value) =>
                option.companyCode === value.companyCode
              }
              renderInput={params => (
                <TextField
                  {...params}
                  label="Select Company"
                  error={isEmpty(selectedCompany)}
                />
              )}
              sx={{ minWidth: 300, flex: 1 }}
            />
            <TextField
              label="Search..."
              variant="outlined"
              id="search"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Search />
                  </InputAdornment>
                ),
                onChange: e => handleChangeSearch(e.target.value)
              }}
              sx={{ minWidth: 300, flex: 1 }}
            />
          </Box>

          {!isEmpty(selectedCompany?.companyCode)
            ? renderTable
            : renderNoCompanySelected}
        </DialogContent>
      </Dialog>
    ),
    [
      isOpen,
      listCompany,
      onClose,
      renderNoCompanySelected,
      renderTable,
      selectedCompany,
      handleChangeSearch
    ]
  );

  return renderModal;
};

export default ModalMenuESB;
