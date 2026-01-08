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
import columnReportOOSDetail from 'src/columns/columnReportOOSDetail';

type TableReportOOSDetailProps = {
  payloadReportOOSDetail: ReportsType.ReportOOSDetailParamsType;
  setPayloadReportOOSDetail: (
    data: ReportsType.ReportOOSDetailParamsType
  ) => void;
  companyName: string;
  handleErrorApi: (error: unknown) => void;
  canManage: boolean;
};

const TableReportOOSDetail = (props: TableReportOOSDetailProps) => {
  const {
    payloadReportOOSDetail,
    setPayloadReportOOSDetail,
    companyName,
    handleErrorApi,
    canManage
  } = props;
  const [reportOOSDetail, setReportOOSDetail] =
    useState<ReportsType.ReportOOSDetailResponseType>({
      data: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });

  const getReportOOSDetailOpt: UseQueryOptions<ReportsType.ReportOOSDetailResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getReportOOSDetailApi(payloadReportOOSDetail),
      queryKey: [MQ.INQUIRE_REPORT_OOS_DETAIL_QUERY, payloadReportOOSDetail],
      onSuccess: data => handleSuccessGetReportOOSDetail(data),
      onError: error => handleErrorApi(error),
      enabled:
        !isEmpty(payloadReportOOSDetail.companyCode) &&
        !isEmpty(payloadReportOOSDetail.startDate) &&
        !isEmpty(payloadReportOOSDetail.endDate)
    };

  const downloadReportOOSDetailOpt: UseMutationOptions<Blob> = {
    mutationFn: () =>
      middlewareImpl.downloadReportOOSDetailApi(payloadReportOOSDetail),
    mutationKey: [MQ.DOWNLOAD_REPORT_OOS_DETAIL_QUERY, payloadReportOOSDetail],
    onSuccess: data => handleDownloadFile(data),
    onError: error => handleErrorApi(error)
  };

  useQuery<ReportsType.ReportOOSDetailResponseType>(getReportOOSDetailOpt);
  const reportOOSDetailMt = useMutation<Blob>(downloadReportOOSDetailOpt);

  const handleSuccessGetReportOOSDetail = (
    data: ReportsType.ReportOOSDetailResponseType
  ) => {
    setReportOOSDetail(data);
  };

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Report_OOS_Detail'_${companyName}.xlsx`;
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

  const customHeaderReportOOSDetail = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flex: 1 }}>
        <Typography variant="h6">Detailed OOS Report</Typography>
      </Box>
    );
  }, []);

  const renderTableReportOOSDetail = useMemo(() => {
    return (
      <TableWrapper
        data={reportOOSDetail.data}
        column={
          columnReportOOSDetail(
            payloadReportOOSDetail.offset
          ) as MRT_ColumnDef<any>[]
        }
        enablePagination
        totalData={reportOOSDetail.totalRecords}
        limit={payloadReportOOSDetail.limit}
        offset={payloadReportOOSDetail.offset}
        onChangePagination={value => {
          setPayloadReportOOSDetail({
            ...payloadReportOOSDetail,
            ...value
          });
        }}
        viewCustomHeader
        customHeader={customHeaderReportOOSDetail}
        right={canManage}
        rightAction={{
          label: 'Download Detailed Report',
          startIcon: <FileDownload />,
          onClick: () => {
            reportOOSDetailMt.mutate();
          },
          variant: 'outlined'
        }}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canManage, reportOOSDetail, customHeaderReportOOSDetail]);

  return renderTableReportOOSDetail;
};

export default TableReportOOSDetail;
