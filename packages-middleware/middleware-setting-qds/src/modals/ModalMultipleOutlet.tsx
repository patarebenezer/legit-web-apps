import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper } from '@middleware/components';
import { OutletType } from '@middleware/types';
import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton
} from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import React, { useMemo, useState } from 'react';
import { notification } from '@middleware/utils';
import MultipleOutletColumn from 'src/columns/MultipleOutletColumn';
import { MRT_ColumnDef } from 'material-react-table';
import { isEmpty } from 'lodash';
import { Close } from '@mui/icons-material';

type ModalMultipleOutletProps = {
  isOpen: boolean;
  onClose: () => void;
  id: string;
};

const ModalMultipleOutlet = (props: ModalMultipleOutletProps) => {
  const { isOpen, onClose, id } = props;

  const [pagination, setPagination] = useState({ limit: 5, offset: 0 });

  const payloadListOutlets: OutletType.InquireListOutletByQDSParamsType = {
    id,
    ...pagination
  };

  const getOutletsueryOpt: UseQueryOptions<OutletType.InquireListOutletByQDSResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletByQDSApi(payloadListOutlets),
      queryKey: [MQ.INQUIRE_OUTLET_BY_QDS_QUERY, payloadListOutlets],
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(id)
    };

  const outlets =
    useQuery<OutletType.InquireListOutletByQDSResponseType>(getOutletsueryOpt);

  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const renderMain = useMemo(
    () => (
      <Dialog open={isOpen} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle align="center">List Outlet</DialogTitle>
        <DialogContent>
          <TableWrapper
            data={outlets.data?.payload.data || []}
            column={
              MultipleOutletColumn(pagination.offset) as MRT_ColumnDef<any>[]
            }
            enablePagination
            totalData={outlets.data?.payload.totalRecords}
            limit={pagination.limit}
            offset={pagination.offset}
            onChangePagination={setPagination}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Close</Button>
        </DialogActions>
      </Dialog>
    ),
    [
      isOpen,
      onClose,
      outlets.data?.payload,
      pagination.offset,
      pagination.limit
    ]
  );

  return renderMain;
};

export default ModalMultipleOutlet;
