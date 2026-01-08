import { MQ, middlewareImpl } from '@middleware/apis';
import { Pagination, TemplateLayout } from '@middleware/components';
import {
  PLATFORM_CODE,
  PerformanceInsightType,
  TablesType
} from '@middleware/types';
import { helpers, notification } from '@middleware/utils';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Rating,
  TextField,
  Typography
} from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { debounce, isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import ReactApexcharts from 'middleware/src/core/components/react-apexcharts';
import dayjs from 'dayjs';

const BrandDetailPage = (props: { platformCode: string }) => {
  const { platformCode } = props;
  const router = useRouter();
  const { companyCode, brandCode, brandName } = router.query;
  const grayText = useMemo(() => helpers.setColorOpacity('#4C4E64', 0.68), []);
  const isCodeValid = useMemo(
    () =>
      !isEmpty(platformCode) && !isEmpty(companyCode) && !isEmpty(brandCode),
    [platformCode, companyCode, brandCode]
  );

  // state
  const [brandDetail, setBrandDetail] =
    useState<PerformanceInsightType.ListBrandRatingData>();
  const [pieChartData, setPieChartData] = useState<{
    series: number[];
    labels: string[];
  }>({ series: [], labels: [] });
  const [outlets, setOutlets] =
    useState<PerformanceInsightType.GetListOutletRatingResponseType>({
      totalRecords: 0,
      totalRecordsFiltered: 0,
      data: []
    });
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');

  // query
  const payloadListBrandRating: PerformanceInsightType.GetListBrandRatingParamsType =
    {
      companyCode: companyCode as string,
      platformCode,
      limit: 10,
      offset: 0,
      q: brandName as string
    };

  const payloadBrandPieChart: PerformanceInsightType.GetBrandPieChartParamsType =
    {
      platform_code: platformCode,
      company_code: companyCode as string,
      brand_code: brandCode as string
    };

  const payloadListOutletRating: PerformanceInsightType.GetListOutletRatingParamsType =
    {
      companyCode: companyCode as string,
      platformCode,
      brandCode: brandCode as string,
      ...pagination,
      q: valueSearch
    };

  const getListBrandRatingOpt: UseQueryOptions<PerformanceInsightType.GetListBrandRatingResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListBrandRatingApi(payloadListBrandRating),
      queryKey: [MQ.INQUIRE_LIST_BRAND_RATING_QUERY, payloadListBrandRating],
      onSuccess: data => setBrandDetail(data.data[0]),
      onError: error => handleErrorApi(error),
      enabled: isCodeValid
    };

  const getBrandPieChartOpt: UseQueryOptions<PerformanceInsightType.GetBrandPieChartResponseType> =
    {
      queryFn: () => middlewareImpl.getBrandPieChartApi(payloadBrandPieChart),
      queryKey: [MQ.INQUIRE_BRAND_PIE_CHART_QUERY, payloadBrandPieChart],
      onSuccess: data => handleSuccessGetPieChart(data),
      onError: error => handleErrorApi(error),
      enabled: isCodeValid
    };

  const getListOutletRatingOpt: UseQueryOptions<PerformanceInsightType.GetListOutletRatingResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListOutletRatingApi(payloadListOutletRating),
      queryKey: [MQ.INQUIRE_LIST_OUTLET_RATING_QUERY, payloadListOutletRating],
      onSuccess: data => setOutlets(data),
      onError: error => handleErrorApi(error),
      enabled: isCodeValid
    };

  const downloadOpt: UseMutationOptions<Blob> = {
    mutationFn: params =>
      middlewareImpl.downloadCommentDataApi(params as never),
    mutationKey: [MQ.DOWNLOAD_COMMENT_DATA_QUERY],
    onSuccess: data => handleDownloadFile(data),
    onError: error => handleErrorApi(error)
  };

  useQuery<PerformanceInsightType.GetListBrandRatingResponseType>(
    getListBrandRatingOpt
  );
  useQuery<PerformanceInsightType.GetBrandPieChartResponseType>(
    getBrandPieChartOpt
  );
  useQuery<PerformanceInsightType.GetListOutletRatingResponseType>(
    getListOutletRatingOpt
  );
  const downloadMt = useMutation<Blob>(downloadOpt);

  // handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetPieChart = (
    data: PerformanceInsightType.GetBrandPieChartResponseType
  ) => {
    setPieChartData({
      series: data.payload.piechart_data.map(e => e.y),
      labels: data.payload.piechart_data.map(e => e.x)
    });
  };

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Comment_${platformCode}_${companyCode}_${brandCode}.xlsx`;
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.href = window.URL.createObjectURL(blob);
      link.click();
      link.remove();
    },
    [platformCode, companyCode, brandCode]
  );

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleClickDownload = useCallback(() => {
    const payload: PerformanceInsightType.DownloadCommentDataParamsType = {
      platform_code: platformCode,
      company_code: companyCode as string,
      brand_code: brandCode as string,
      fileType: 'xlsx'
    };

    if (isCodeValid) {
      downloadMt.mutate(payload as never);
    }
  }, [platformCode, companyCode, brandCode, isCodeValid, downloadMt]);

  const handleClickDetail = useCallback(
    (outletCode: string, outletName: string) => {
      router.push({
        pathname: `/home/performance-insights/${platformCode}/${companyCode}/${brandCode}/${outletCode}`,
        query: { brandName, outletName }
      });
    },
    [router, companyCode, brandCode, brandName]
  );

  // render
  const platformName = useMemo(() => {
    switch (platformCode) {
      case PLATFORM_CODE.GJK:
        return 'GoFood';
      case PLATFORM_CODE.GRB:
        return 'GrabFood';
      case PLATFORM_CODE.SHP:
        return 'ShopeeFood';
      default:
        return '';
    }
  }, [platformCode]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Performance Insights',
        key: '1'
      },
      {
        label: `${platformName} Rating`,
        key: '2',
        href: `/home/performance-insights/${platformCode}`
      },
      {
        label: brandName as string,
        key: '3'
      }
    ],
    [platformName, platformCode, brandName]
  );

  const renderBrandDetail = useMemo(() => {
    if (brandDetail) {
      return (
        <Card sx={{ mb: 6 }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap'
            }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                flexWrap: 'wrap'
              }}>
              <Box sx={{ backgroundColor: 'orange', width: 48, height: 48 }}>
                {!isEmpty(brandDetail?.brandLogo) && (
                  <img
                    src={brandDetail?.brandLogo}
                    width={48}
                    height={48}
                    alt="Brand Logo"
                  />
                )}
              </Box>
              <Typography fontWeight="600" fontSize={16}>
                {brandDetail?.brandName}
              </Typography>
            </Box>
            <Typography color={grayText}>
              {brandDetail?.totalOutlet ?? 0} Outlets
            </Typography>
          </CardContent>
          <Divider sx={{ m: 0 }} />
          <CardContent
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap'
            }}>
            <Box sx={{ width: 240 }}>
              <Typography fontWeight="600" fontSize={16}>
                Overall Ratings
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  flexWrap: 'wrap'
                }}>
                <Typography color={grayText}>
                  {brandDetail.ratingHeader ?? 0}
                </Typography>
                <Rating
                  readOnly
                  value={brandDetail.ratingHeader ?? 0}
                  precision={0.1}
                />
                <Typography color={grayText}>{`(${helpers.formatCurrency(
                  brandDetail.totalHeader ?? 0
                )})`}</Typography>
              </Box>
            </Box>
            <Box sx={{ width: 240 }}>
              <Typography fontWeight="600" fontSize={16}>
                Ratings with Comments Only
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  flexWrap: 'wrap'
                }}>
                <Typography color={grayText}>
                  {brandDetail.ratingComment ?? 0}
                </Typography>
                <Rating
                  readOnly
                  value={brandDetail.ratingComment ?? 0}
                  precision={0.1}
                />
                <Typography color={grayText}>{`(${helpers.formatCurrency(
                  brandDetail.totalComment ?? 0
                )})`}</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      );
    }

    return null;
  }, [brandDetail, grayText]);

  const renderPieChart = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap'
            }}>
            <Typography variant="h6">Feedback</Typography>
            <Button variant="outlined" onClick={handleClickDownload}>
              Export Feedback
            </Button>
          </Box>
        </CardContent>
        <CardContent>
          <Typography fontWeight="600">Feedback Chart</Typography>
          {!isEmpty(pieChartData.series) && (
            <Typography color={grayText}>
              Synthesized from {platformName}'s Data
            </Typography>
          )}
          {!isEmpty(pieChartData.series) ? (
            <ReactApexcharts
              series={pieChartData.series}
              type="donut"
              height={320}
              options={{
                labels: pieChartData.labels,
                dataLabels: {
                  enabled: true,
                  style: {
                    fontSize: '10px'
                  },
                  distributed: true
                },
                legend: {
                  show: true,
                  position: 'bottom',
                  fontSize: '16px'
                }
              }}
            />
          ) : (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 1,
                mt: 4
              }}>
              <Typography fontWeight="600">
                No Feedback Chart Created
              </Typography>
              <Typography color={grayText}>
                Griplink have not created any feedback chart for this
                aggregator.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    ),
    [
      handleClickDownload,
      grayText,
      platformName,
      pieChartData.labels,
      pieChartData.series
    ]
  );

  const renderListOutlet = useMemo(
    () => (
      <Card>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap'
            }}>
            <Typography variant="h6">Outlet List</Typography>
            <TextField
              label="Search outlet..."
              variant="outlined"
              id="search"
              InputProps={{
                onChange: e => handleChangeSearch(e.target.value)
              }}
              sx={theme => ({
                [theme.breakpoints.up('md')]: { width: 320 },
                [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
              })}
            />
          </Box>
        </CardContent>
        <CardContent>
          {outlets.data.map(item => (
            <Box key={item.outletCode}>
              <Box
                sx={{
                  p: 2
                }}>
                <Typography fontWeight="600" fontSize={16}>
                  {item.outeltName}
                </Typography>
                <Typography color={grayText}>
                  Last updated:{' '}
                  {dayjs(item.latestUpdated, 'YYYY-MM-DD HH:mm:ss').format(
                    'DD MMMM YYYY • HH:mm'
                  )}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  flexWrap: 'wrap',
                  p: 2
                }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    flexWrap: 'wrap'
                  }}>
                  <Box sx={{ width: 280 }}>
                    <Typography fontWeight="600" fontSize={16}>
                      Ratings
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        flexWrap: 'wrap'
                      }}>
                      <Typography color={grayText}>
                        {item.ratingHeader ?? 0}
                      </Typography>
                      <Rating
                        readOnly
                        value={item.ratingHeader ?? 0}
                        precision={0.1}
                      />
                      <Typography color={grayText}>{`(${helpers.formatCurrency(
                        item.totalHeader ?? 0
                      )})`}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ width: 280 }}>
                    <Typography fontWeight="600" fontSize={16}>
                      Ratings with Comments Only
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        flexWrap: 'wrap'
                      }}>
                      <Typography color={grayText}>
                        {item.ratingComment ?? 0}
                      </Typography>
                      <Rating
                        readOnly
                        value={item.ratingComment ?? 0}
                        precision={0.1}
                      />
                      <Typography color={grayText}>{`(${helpers.formatCurrency(
                        item.totalComment ?? 0
                      )})`}</Typography>
                    </Box>
                  </Box>
                </Box>
                <Button
                  variant="outlined"
                  onClick={() =>
                    handleClickDetail(item.outletCode, item.outeltName)
                  }>
                  Detail
                </Button>
              </Box>
              <Divider />
            </Box>
          ))}
        </CardContent>
        <CardContent>
          <Pagination
            enablePagination
            totalData={outlets.totalRecords}
            limit={pagination.limit}
            offset={pagination.offset}
            onChangePagination={setPagination}
          />
        </CardContent>
      </Card>
    ),
    [outlets, grayText, handleChangeSearch, pagination, handleClickDetail]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        {renderBrandDetail}
        {renderPieChart}
        {renderListOutlet}
      </TemplateLayout>
    ),
    [breadcrumbs, renderBrandDetail, renderPieChart, renderListOutlet]
  );

  return renderMain;
};

export default BrandDetailPage;
