import { MQ, middlewareImpl } from '@middleware/apis';
import { CustomMenuList, TemplateLayout } from '@middleware/components';
import { PLATFORM_CODE, PerformanceInsightType } from '@middleware/types';
import { helpers, notification } from '@middleware/utils';
import { ArrowBack, DateRange } from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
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
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

type BarChartType = {
  name: string;
  uv: number;
  pv: number;
  amt: number;
};

enum DATE_RANGE_OPTION {
  LAST30D = '30D',
  LAST90D = '90D',
  YTD = 'YTD',
  CUSTOM = 'CTD'
}

const defaultDataBarChart: BarChartType[] = [
  {
    name: '5 Star',
    uv: 5,
    pv: 0,
    amt: 0
  },
  {
    name: '4 Star',
    uv: 4,
    pv: 0,
    amt: 0
  },
  {
    name: '3 Star',
    uv: 3,
    pv: 0,
    amt: 0
  },
  {
    name: '2 Star',
    uv: 2,
    pv: 0,
    amt: 0
  },
  {
    name: '1 Star',
    uv: 1,
    pv: 0,
    amt: 0
  }
];

const OutletDetailPage = (props: { platformCode: string }) => {
  const { platformCode } = props;
  const router = useRouter();
  const { companyCode, brandCode, brandName, outletCode, outletName } =
    router.query;
  const grayText = useMemo(() => helpers.setColorOpacity('#4C4E64', 0.68), []);
  const isCodeValid = useMemo(
    () =>
      !isEmpty(platformCode) &&
      !isEmpty(companyCode) &&
      !isEmpty(brandCode) &&
      !isEmpty(outletCode),
    [platformCode, companyCode, brandCode, outletCode]
  );
  const anchorRefDateRange = React.useRef<HTMLButtonElement>(null);

  // state
  const [outletDetail, setOutletDetail] =
    useState<PerformanceInsightType.ListOutletRatingData>();
  const [avgRating, setAvgRating] = useState<number>(0);
  const [totalComment, setTotalComment] = useState<number>(0);
  const [barChartData, setBarChartData] =
    useState<BarChartType[]>(defaultDataBarChart);
  const [linePlotData, setLinePlotData] = useState<
    PerformanceInsightType.LinePlotData[]
  >([]);
  const [dateRange, setDateRange] = useState<{
    start_date: string;
    end_date: string;
  }>();
  const [labelDate, setLabelDate] = useState<{
    start_date: string;
    end_date: string;
  }>();
  const [openDateRange, setOpenDateRange] = useState<boolean>(false);
  const [filterDateRange, setFilterDateRange] = useState<DATE_RANGE_OPTION>();
  const [customDateRange, setCustomDateRange] = useState<{
    start_date: string;
    end_date: string;
  }>({
    start_date: '',
    end_date: ''
  });

  // query
  const payloadListOutletRating: PerformanceInsightType.GetListOutletRatingParamsType =
    {
      companyCode: companyCode as string,
      platformCode,
      brandCode: brandCode as string,
      limit: 10,
      offset: 0,
      q: outletName as string
    };

  const payloadCommentData: PerformanceInsightType.GetCommentDataParamsType = {
    platform_code: platformCode,
    company_code: companyCode as string,
    brand_code: brandCode as string,
    outlet_code: outletCode as string,
    start_date: dateRange?.start_date,
    end_date: dateRange?.end_date
  };

  const payloadLinePlotData: PerformanceInsightType.GetLinePlotDataParamsType =
    {
      platform_code: platformCode,
      company_code: companyCode as string,
      brand_code: brandCode as string,
      outlet_code: outletCode as string,
      start_date: dateRange?.start_date,
      end_date: dateRange?.end_date
    };

  const getListOutletRatingOpt: UseQueryOptions<PerformanceInsightType.GetListOutletRatingResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListOutletRatingApi(payloadListOutletRating),
      queryKey: [MQ.INQUIRE_LIST_OUTLET_RATING_QUERY, payloadListOutletRating],
      onSuccess: data => setOutletDetail(data.data[0]),
      onError: error => handleErrorApi(error),
      enabled: isCodeValid
    };

  const getCommentDataOpt: UseQueryOptions<PerformanceInsightType.GetCommentDataResponseType> =
    {
      queryFn: () => middlewareImpl.getCommentDataApi(payloadCommentData),
      queryKey: [MQ.INQUIRE_COMMENT_DATA_QUERY, payloadCommentData],
      onSuccess: data => handleSuccessGetCommentData(data),
      onError: error => handleErrorApi(error),
      enabled: isCodeValid
    };

  const getLinePlotDataOpt: UseQueryOptions<PerformanceInsightType.GetLinePlotDataResponseType> =
    {
      queryFn: () => middlewareImpl.getLinePlotDataApi(payloadLinePlotData),
      queryKey: [MQ.INQUIRE_LINEPLOT_DATA_QUERY, payloadLinePlotData],
      onSuccess: data => setLinePlotData(data.payload.lineplot_data),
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

  useQuery<PerformanceInsightType.GetListOutletRatingResponseType>(
    getListOutletRatingOpt
  );
  useQuery<PerformanceInsightType.GetCommentDataResponseType>(
    getCommentDataOpt
  );
  useQuery<PerformanceInsightType.GetLinePlotDataResponseType>(
    getLinePlotDataOpt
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

  const handleSuccessGetCommentData = (
    data: PerformanceInsightType.GetCommentDataResponseType
  ) => {
    data.payload.comment_data.sort((a, b) =>
      a.review_timestamp.localeCompare(b.review_timestamp)
    );
    const totalData = data.payload.comment_data.length;
    const totalRating = data.payload.comment_data.reduce(
      (accum, item) => accum + item.review_rating,
      0
    );
    const oldestDate = data.payload.comment_data[0]?.review_timestamp;
    const newestDate =
      data.payload.comment_data[totalData - 1]?.review_timestamp;
    setTotalComment(totalData);
    setAvgRating(Number((totalRating / totalData).toFixed(2)));
    if (!filterDateRange) {
      setLabelDate({ start_date: oldestDate, end_date: newestDate });
    }

    const tempData = JSON.parse(JSON.stringify(defaultDataBarChart));
    data.payload.comment_data.forEach(comment => {
      tempData.forEach((item: BarChartType, idx: number) => {
        if (item.uv === comment.review_rating) {
          tempData[idx].pv++;
        }
      });
    });
    setBarChartData(tempData);
  };

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Comment_${platformCode}_${companyCode}_${brandCode}_${outletCode}.xlsx`;
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.href = window.URL.createObjectURL(blob);
      link.click();
      link.remove();
    },
    [platformCode, companyCode, brandCode, outletCode]
  );

  const handleClickBack = useCallback(() => {
    router.push({
      pathname: `/home/performance-insights/${platformCode}/${companyCode}/${brandCode}`,
      query: { brandName }
    });
  }, [platformCode, brandCode, brandName, companyCode, router]);

  const handleCloseDateRange = useCallback(
    (event: Event | React.SyntheticEvent) => {
      if (anchorRefDateRange?.current?.contains(event.target as HTMLElement)) {
        return;
      }
      setOpenDateRange(false);
    },
    []
  );

  const handleResetDateRange = useCallback(() => {
    if (filterDateRange) {
      setDateRange(undefined);
      setOpenDateRange(false);
      setFilterDateRange(undefined);
      setCustomDateRange({ start_date: '', end_date: '' });
    }
  }, [filterDateRange]);

  const handleApplyDateRange = useCallback(() => {
    if (filterDateRange === DATE_RANGE_OPTION.LAST30D) {
      const start = dayjs().subtract(30, 'd').format('YYYY-MM-DD');
      const end = dayjs().format('YYYY-MM-DD');
      setDateRange({ start_date: start, end_date: end });
      setLabelDate({ start_date: start, end_date: end });
      setOpenDateRange(false);
      setCustomDateRange({ start_date: '', end_date: '' });
    } else if (filterDateRange === DATE_RANGE_OPTION.LAST90D) {
      const start = dayjs().subtract(90, 'd').format('YYYY-MM-DD');
      const end = dayjs().format('YYYY-MM-DD');
      setDateRange({ start_date: start, end_date: end });
      setLabelDate({ start_date: start, end_date: end });
      setOpenDateRange(false);
      setCustomDateRange({ start_date: '', end_date: '' });
    } else if (filterDateRange === DATE_RANGE_OPTION.YTD) {
      const start = dayjs().startOf('year').format('YYYY-MM-DD');
      const end = dayjs().format('YYYY-MM-DD');
      setDateRange({ start_date: start, end_date: end });
      setLabelDate({ start_date: start, end_date: end });
      setOpenDateRange(false);
      setCustomDateRange({ start_date: '', end_date: '' });
    } else if (
      filterDateRange === DATE_RANGE_OPTION.CUSTOM &&
      customDateRange.start_date &&
      customDateRange.end_date
    ) {
      setDateRange({
        start_date: customDateRange.start_date,
        end_date: customDateRange.end_date
      });
      setLabelDate({
        start_date: customDateRange.start_date,
        end_date: customDateRange.end_date
      });
      setOpenDateRange(false);
    }
  }, [filterDateRange, customDateRange]);

  const handleClickDownload = useCallback(() => {
    const payload: PerformanceInsightType.DownloadCommentDataParamsType = {
      platform_code: platformCode,
      company_code: companyCode as string,
      brand_code: brandCode as string,
      outlet_code: outletCode as string,
      start_date: dateRange?.start_date,
      end_date: dateRange?.end_date,
      fileType: 'xlsx'
    };

    if (isCodeValid) {
      downloadMt.mutate(payload as never);
    }
  }, [
    platformCode,
    companyCode,
    brandCode,
    outletCode,
    isCodeValid,
    downloadMt,
    dateRange
  ]);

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
        key: '3',
        href: `/home/performance-insights/${platformCode}/${companyCode}/${brandCode}?brandName=${brandName}`
      },
      {
        label: outletName as string,
        key: '4'
      }
    ],
    [platformName, platformCode, brandName, companyCode, brandCode, outletName]
  );

  const renderOutletDetail = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardContent>
          <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <IconButton
              sx={{ height: 26, width: 26 }}
              onClick={handleClickBack}>
              <ArrowBack sx={{ height: 24, width: 24 }} />
            </IconButton>
            <Box>
              <Typography fontWeight="600" fontSize={16}>
                {outletDetail?.outeltName}
              </Typography>
              <Typography color={grayText}>
                Last updated:{' '}
                {dayjs(
                  outletDetail?.latestUpdated,
                  'YYYY-MM-DD HH:mm:ss'
                ).format('DD MMMM YYYY • HH:mm')}
              </Typography>
            </Box>
          </Box>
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
                  {outletDetail?.ratingHeader ?? 0}
                </Typography>
                <Rating
                  readOnly
                  value={outletDetail?.ratingHeader ?? 0}
                  precision={0.1}
                />
                <Typography color={grayText}>{`(${helpers.formatCurrency(
                  outletDetail?.totalHeader ?? 0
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
                  {outletDetail?.ratingComment ?? 0}
                </Typography>
                <Rating
                  readOnly
                  value={outletDetail?.ratingComment ?? 0}
                  precision={0.1}
                />
                <Typography color={grayText}>{`(${helpers.formatCurrency(
                  outletDetail?.totalComment ?? 0
                )})`}</Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    ),
    [grayText, handleClickBack, outletDetail]
  );

  const renderDateRange = useMemo(() => {
    return (
      <RadioGroup sx={{ gap: 2, mb: 2 }}>
        <FormControlLabel
          value={DATE_RANGE_OPTION.LAST30D}
          onClick={() => setFilterDateRange(DATE_RANGE_OPTION.LAST30D)}
          control={
            <Radio
              checked={filterDateRange === DATE_RANGE_OPTION.LAST30D}
              size="small"
            />
          }
          label={
            <Box>
              <Typography fontWeight="600">Last 30 Days</Typography>
              <Typography variant="body2">
                {dayjs().subtract(30, 'd').format('D MMMM YYYY')}
                {' - '}
                {dayjs().format('D MMMM YYYY')}
              </Typography>
            </Box>
          }
        />
        <FormControlLabel
          value={DATE_RANGE_OPTION.LAST90D}
          onClick={() => setFilterDateRange(DATE_RANGE_OPTION.LAST90D)}
          control={
            <Radio
              checked={filterDateRange === DATE_RANGE_OPTION.LAST90D}
              size="small"
            />
          }
          label={
            <Box>
              <Typography fontWeight="600">Last 90 Days</Typography>
              <Typography variant="body2">
                {dayjs().subtract(90, 'd').format('D MMMM YYYY')}
                {' - '}
                {dayjs().format('D MMMM YYYY')}
              </Typography>
            </Box>
          }
        />
        <FormControlLabel
          value={DATE_RANGE_OPTION.YTD}
          onClick={() => setFilterDateRange(DATE_RANGE_OPTION.YTD)}
          control={
            <Radio
              checked={filterDateRange === DATE_RANGE_OPTION.YTD}
              size="small"
            />
          }
          label={
            <Box>
              <Typography fontWeight="600">Year to Date</Typography>
              <Typography variant="body2">
                {dayjs().startOf('year').format('D MMMM YYYY')}
                {' - '}
                {dayjs().format('D MMMM YYYY')}
              </Typography>
            </Box>
          }
        />
        <FormControlLabel
          value={DATE_RANGE_OPTION.CUSTOM}
          onClick={() => setFilterDateRange(DATE_RANGE_OPTION.CUSTOM)}
          control={
            <Radio
              checked={filterDateRange === DATE_RANGE_OPTION.CUSTOM}
              size="small"
            />
          }
          label={<Typography fontWeight="600">Custom Date</Typography>}
        />
      </RadioGroup>
    );
  }, [filterDateRange]);

  const renderHeaderData = useMemo(
    () => (
      <CardContent sx={{ mb: 6 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 4,
            flexWrap: 'wrap'
          }}>
          <Box>
            <Typography variant="h6" mb={2}>
              Ratings with Comments Only at {platformName}
            </Typography>
            <Typography mb={2}>
              Last updated:{' '}
              {dayjs(outletDetail?.latestUpdated, 'YYYY-MM-DD HH:mm:ss').format(
                'DD MMMM YYYY • HH:mm'
              )}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                flexWrap: 'wrap'
              }}>
              <Typography variant="body1" fontWeight="600">
                {avgRating}
              </Typography>
              <Rating readOnly value={avgRating} precision={0.1} />
              <Typography color={grayText}>{`(${helpers.formatCurrency(
                totalComment
              )} Reviews with Comments)`}</Typography>
            </Box>
          </Box>
          <Box
            sx={theme => ({
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              gap: 6,
              flexWrap: 'wrap',
              [theme.breakpoints.up('sm')]: { justifyContent: 'flex-end' }
            })}>
            {!isEmpty(labelDate) && (
              <>
                <Button
                  variant="outlined"
                  color="secondary"
                  endIcon={<DateRange />}
                  ref={anchorRefDateRange}
                  onClick={() => setOpenDateRange(!openDateRange)}>
                  {dayjs(labelDate.start_date, 'YYYY-MM-DD').format(
                    'D MMM YYYY'
                  )}
                  {' - '}
                  {dayjs(labelDate.end_date, 'YYYY-MM-DD').format('D MMM YYYY')}
                </Button>
                <CustomMenuList
                  sx={{ mt: 1, p: 4 }}
                  isOpen={openDateRange}
                  anchorRef={anchorRefDateRange}
                  onClose={handleCloseDateRange}>
                  <Typography fontWeight="600" mb={4}>
                    Select Date
                  </Typography>
                  {renderDateRange}
                  <Box
                    sx={{
                      mb: 4,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      flexWrap: 'wrap'
                    }}>
                    <TextField
                      id="startDate"
                      type="date"
                      size="small"
                      disabled={filterDateRange !== DATE_RANGE_OPTION.CUSTOM}
                      value={customDateRange.start_date}
                      onChange={e =>
                        setCustomDateRange(prev => ({
                          ...prev,
                          start_date: e.target.value
                        }))
                      }
                      inputProps={{ max: customDateRange.end_date }}
                    />
                    {' - '}
                    <TextField
                      id="endDate"
                      type="date"
                      size="small"
                      disabled={filterDateRange !== DATE_RANGE_OPTION.CUSTOM}
                      value={customDateRange.end_date}
                      onChange={e =>
                        setCustomDateRange(prev => ({
                          ...prev,
                          end_date: e.target.value
                        }))
                      }
                      inputProps={{ min: customDateRange.start_date }}
                    />
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 2,
                      flexWrap: 'wrap'
                    }}>
                    <Button variant="outlined" onClick={handleResetDateRange}>
                      Reset
                    </Button>
                    <Button variant="contained" onClick={handleApplyDateRange}>
                      Apply
                    </Button>
                  </Box>
                </CustomMenuList>
              </>
            )}
            <Button variant="outlined" onClick={handleClickDownload}>
              Export
            </Button>
          </Box>
        </Box>
      </CardContent>
    ),
    [
      platformName,
      outletDetail?.latestUpdated,
      avgRating,
      grayText,
      totalComment,
      labelDate,
      openDateRange,
      anchorRefDateRange,
      handleCloseDateRange,
      renderDateRange,
      filterDateRange,
      customDateRange,
      handleResetDateRange,
      handleApplyDateRange,
      handleClickDownload
    ]
  );

  const renderChartData = useMemo(
    () => (
      <Grid container columns={2} spacing={6}>
        <Grid item xs={2} md={1}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Outlet ratings to comments
              </Typography>
              {!isEmpty(labelDate) && (
                <Typography color={grayText} mb={6}>
                  {dayjs(labelDate.start_date, 'YYYY-MM-DD').format(
                    'D MMM YYYY'
                  )}
                  {' - '}
                  {dayjs(labelDate.end_date, 'YYYY-MM-DD').format('D MMM YYYY')}
                </Typography>
              )}
              <ResponsiveContainer width="100%" height={300}>
                <BarChart layout="vertical" data={barChartData}>
                  <XAxis type="number" tickMargin={10} />
                  <YAxis type="category" dataKey="name" tickMargin={10} />
                  <Tooltip />
                  <Bar dataKey="pv" fill="#666CFF" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={2} md={1}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Average restaurant rating based on time frame
              </Typography>
              {!isEmpty(labelDate) && (
                <Typography color={grayText} mb={6}>
                  {dayjs(labelDate.start_date, 'YYYY-MM-DD').format(
                    'D MMM YYYY'
                  )}
                  {' - '}
                  {dayjs(labelDate.end_date, 'YYYY-MM-DD').format('D MMM YYYY')}
                </Typography>
              )}
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={linePlotData}>
                  <XAxis dataKey="x" tickMargin={10} />
                  <YAxis
                    ticks={[1, 2, 3, 4, 5]}
                    domain={[0.5, 5.5]}
                    tickMargin={10}
                  />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke="#666CFF"
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    ),
    [barChartData, linePlotData, grayText, labelDate]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        {renderOutletDetail}
        <Divider />
        {renderHeaderData}
        {renderChartData}
      </TemplateLayout>
    ),
    [breadcrumbs, renderOutletDetail, renderHeaderData, renderChartData]
  );

  return renderMain;
};

export default OutletDetailPage;
