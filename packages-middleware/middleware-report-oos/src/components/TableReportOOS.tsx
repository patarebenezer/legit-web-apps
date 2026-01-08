import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper } from '@middleware/components';
import { ReportsType } from '@middleware/types';
import { FileDownload } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useMemo, useState } from 'react';
import columnReportOOS from 'src/columns/columnReportOOS';

type TableReportOOSProps = {
  payloadReportOOS: ReportsType.ReportOOSParamsType;
  setPayloadReportOOS: (data: ReportsType.ReportOOSParamsType) => void;
  companyName: string;
  handleErrorApi: (error: unknown) => void;
  canManage: boolean;
};

const TableReportOOS = (props: TableReportOOSProps) => {
  const {
    payloadReportOOS,
    setPayloadReportOOS,
    companyName,
    handleErrorApi,
    canManage
  } = props;
  const [reportOOS, setReportOOS] = useState<ReportsType.ReportOOSResponseType>(
    {
      data: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    }
  );

  const getReportOOSOpt: UseQueryOptions<ReportsType.ReportOOSResponseType> = {
    queryFn: () => middlewareImpl.getReportOOSApi(payloadReportOOS),
    queryKey: [MQ.INQUIRE_REPORT_OOS_QUERY, payloadReportOOS],
    onSuccess: data => handleSuccessGetReportOOS(data),
    onError: error => handleErrorApi(error),
    enabled:
      !isEmpty(payloadReportOOS.companyCode) &&
      !isEmpty(payloadReportOOS.startDate) &&
      !isEmpty(payloadReportOOS.endDate)
  };

  const downloadReportOOSOpt: UseMutationOptions<Blob> = {
    mutationFn: () => middlewareImpl.downloadReportOOSApi(payloadReportOOS),
    mutationKey: [MQ.DOWNLOAD_REPORT_OOS_QUERY, payloadReportOOS],
    onSuccess: data => handleDownloadFile(data),
    onError: error => handleErrorApi(error)
  };

  useQuery<ReportsType.ReportOOSResponseType>(getReportOOSOpt);
  const reportOOSMt = useMutation<Blob>(downloadReportOOSOpt);

  const handleSuccessGetReportOOS = (
    data: ReportsType.ReportOOSResponseType
  ) => {
    setReportOOS(data);
  };

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Report_OOS'_${companyName}.xlsx`;
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.href = window.URL.createObjectURL(blob);
      link.click();
      link.remove();
    },
    [companyName]
  );

  const customHeaderReportOOS = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flex: 1 }}>
        <Typography variant="h6">OOS Report</Typography>
      </Box>
    );
  }, []);

  const renderTableReportOOS = useMemo(() => {
    return (
      <TableWrapper
        data={reportOOS.data}
        column={
          columnReportOOS(payloadReportOOS.offset) as MRT_ColumnDef<any>[]
        }
        enablePagination
        totalData={reportOOS.totalRecords}
        limit={payloadReportOOS.limit}
        offset={payloadReportOOS.offset}
        onChangePagination={value => {
          setPayloadReportOOS({
            ...payloadReportOOS,
            ...value
          });
        }}
        viewCustomHeader
        customHeader={customHeaderReportOOS}
        right={canManage}
        rightAction={{
          label: 'Download Report',
          startIcon: <FileDownload />,
          onClick: () => {
            reportOOSMt.mutate();
          },
          variant: 'outlined'
        }}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canManage, reportOOS, customHeaderReportOOS]);

  return renderTableReportOOS;
};

export default TableReportOOS;
