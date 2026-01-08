import React, { FC, useCallback, useMemo, useState } from 'react';
import MaterialReactTable from 'material-react-table';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';
import columns from './columnDetail';
import { CLoading } from '@backoffice/components';

import { useGetDetail } from '../hooks';
import { Button, Card, CardHeader, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material';

const MainPage: FC<{}> = (props: any) => {
  const { fileName } = props;

  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
  const yyyy = today.getFullYear();
  const dataNow = yyyy + '-' + mm + '-' + dd;

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [uploadFrom, setUploadFrom] = useState<string>(dataNow);
  const [uploadTo, setUploadTo] = useState<string>(dataNow);
  const [uploadFromTemp, setUploadFromTemp] = useState<string>(dataNow);
  const [uploadToTemp, setUploadToTemp] = useState<string>(dataNow);
  const [aggregatorSelected, setAggregator] = useState<number>(1);
  const [aggregatorSelectedTemp, setAggregatorTemp] = useState<number>(1);
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const dataTable = useGetDetail({
    uploadFrom,
    uploadTo,
    aggregatorSelected,
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    fileName,
  });
  const { data, isError, isFetching, isLoading } = dataTable;

  const actionGetData = () => {
    setUploadFrom(uploadFromTemp);
    setUploadTo(uploadToTemp);
    setAggregator(aggregatorSelectedTemp);
  }

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={2} style={{ padding: '10px' }}>
        <Grid item xs={3}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select Aggregator</InputLabel>
            <Select
              defaultValue={aggregatorSelected}
              size="small"
              label="Select Aggregator"
              sx={{ mb: 2 }}
              onChange={(e) => {
                setAggregatorTemp(Number(e.target.value));
              }}
            >
              <MenuItem value={1}>OVO</MenuItem>
              <MenuItem value={2}>GOPAY</MenuItem>
              <MenuItem value={3}>SHOPEEFOOD</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={3}>
          <TextField
            id="date"
            label="Trans From"
            type="date"
            size="small"
            defaultValue={uploadFrom}
            fullWidth
            InputLabelProps={{
              shrink: true,
            }}
            onChange={(e) => {
              setUploadFromTemp(e.target.value)
            }}
            color="primary"
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            id="date"
            label="Trans To"
            type="date"
            size="small"
            defaultValue={uploadTo}
            fullWidth
            InputLabelProps={{
              shrink: true,
            }}
            onChange={(e) => {
              setUploadToTemp(e.target.value)
            }}
            color="primary"
          />
        </Grid>
        <Grid item xs={'auto'}>
          <Button
            color="primary"
            onClick={() => actionGetData()}
            variant="contained"
          >
            Go
          </Button>
        </Grid>
      </Grid>
    );
  }, [actionGetData]);

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <CLoading />
        </>
      );
    }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title="Table List Detail Aggregator Settlement" />
          <MaterialReactTable
            columns={columns(data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            enableStickyHeader
            enableStickyFooter
            enableFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 ? '#ebebf4' : '',

                cursor: 'pointer',
              },
            })}
            muiToolbarAlertBannerProps={
              isError
                ? {
                  color: 'error',
                  children: 'Error loading data',
                }
                : undefined
            }
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner="bottom"
            rowCount={data?.totalRows ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting,
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />

          {/* <ModalAdd
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            options={listGroup?.data ?? []}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
          <ModalEdit
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected ?? dataDetailBrand?.data}
            options={listGroup?.data ?? []}
            setFormData={(val: IProsUpdateBrand) => onSubmitUpdate(val)}
          /> */}
        </Card>
      </>
    );
  }, [
    isLoading,
    data?.data,
    data?.totalRows,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
  ]);

  return RenderMain;
};

export default MainPage;
