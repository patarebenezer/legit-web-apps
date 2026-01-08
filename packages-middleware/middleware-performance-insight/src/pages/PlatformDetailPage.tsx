import { Pagination, TemplateLayout } from '@middleware/components';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  CompanyType,
  PLATFORM_CODE,
  PerformanceInsightType,
  TablesType
} from '@middleware/types';
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Rating,
  TextField,
  Typography
} from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { debounce, isEmpty } from 'lodash';
import { helpers, notification } from '@middleware/utils';
import dayjs from 'dayjs';

const PlatformDetailPage = (props: { platformCode: string }) => {
  const { platformCode } = props;
  const router = useRouter();
  const grayText = useMemo(() => helpers.setColorOpacity('#4C4E64', 0.68), []);

  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyType.CompanyData | null>(null);
  const [brandRatingData, setBrandRatingData] =
    useState<PerformanceInsightType.GetListBrandRatingResponseType>({
      totalRecords: 0,
      totalRecordsFiltered: 0,
      data: []
    });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [schedule, setSchedule] = useState<string>('');

  // query
  const payloadListBrandRating: PerformanceInsightType.GetListBrandRatingParamsType =
    {
      companyCode: selectedCompany?.companyCode ?? '',
      platformCode,
      ...pagination,
      q: valueSearch
    };

  const getScheduleOpt: UseQueryOptions<PerformanceInsightType.GetSchedulePlatformRatingResponseType> =
    {
      queryFn: () => middlewareImpl.getSchedulePlatformRatingApi(),
      queryKey: [MQ.INQUIRE_SCHEDULE_PLATFORM_RATING_QUERY],
      onSuccess: data => setSchedule(data.payload.schedule[0].started_at),
      onError: error => handleErrorApi(error)
    };

  const getCompanyQueryOpt: UseQueryOptions<CompanyType.InquireCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getCompanyByUserApi(),
      queryKey: [MQ.INQUIRE_COMPANY_BY_USER_QUERY],
      onSuccess: data => handleSuccessGetCompany(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(schedule)
    };

  const getListBrandRatingOpt: UseQueryOptions<PerformanceInsightType.GetListBrandRatingResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListBrandRatingApi(payloadListBrandRating),
      queryKey: [MQ.INQUIRE_LIST_BRAND_RATING_QUERY, payloadListBrandRating],
      onSuccess: data => setBrandRatingData(data),
      onError: error => handleErrorApi(error),
      enabled:
        !isEmpty(payloadListBrandRating.companyCode) &&
        !isEmpty(payloadListBrandRating.platformCode)
    };

  useQuery<PerformanceInsightType.GetSchedulePlatformRatingResponseType>(
    getScheduleOpt
  );
  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<PerformanceInsightType.GetListBrandRatingResponseType>(
    getListBrandRatingOpt
  );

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

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
    setSelectedCompany(
      data.payload.find(e => e.companyCode === 'ISM') ?? data.payload[0]
    );
  };

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setSelectedCompany(value);
      setPagination(prev => ({ ...prev, offset: 0 }));
    },
    []
  );

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleClickDetail = useCallback(
    (brandCode: string, brandName: string) => {
      router.push({
        pathname: `/home/performance-insights/${platformCode}/${selectedCompany?.companyCode}/${brandCode}`,
        query: { brandName }
      });
    },
    [router, platformCode, selectedCompany?.companyCode]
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
        key: '2'
      }
    ],
    [platformName]
  );

  const renderHeader = useMemo(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 6,
          flexWrap: 'wrap'
        }}>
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
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 320 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
        <TextField
          label="Search brand..."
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
    );
  }, [selectedCompany, listCompany, handleChangeCompany, handleChangeSearch]);

  const renderList = useMemo(() => {
    return (
      <CardContent>
        {brandRatingData.data.map(item => {
          return (
            <Box
              key={item.brandCode}
              sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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
                    gap: 4,
                    flexWrap: 'wrap'
                  }}>
                  <Box
                    sx={{
                      backgroundColor: 'orange',
                      width: 48,
                      height: 48
                    }}>
                    {!isEmpty(item.brandLogo) && (
                      <img
                        src={item.brandLogo}
                        width={48}
                        height={48}
                        alt="Brand Logo"
                      />
                    )}
                  </Box>
                  <Typography fontWeight="600" fontSize={16}>
                    {item.brandName}
                  </Typography>
                </Box>
                <Typography color={grayText}>
                  {item.totalOutlet ?? 0} Outlets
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
                      Overall Ratings
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        flexWrap: 'wrap'
                      }}>
                      <Typography>{item.ratingHeader ?? 0}</Typography>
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
                      <Typography>{item.ratingComment ?? 0}</Typography>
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
                  disabled={item.totalOutlet < 1}
                  onClick={() =>
                    handleClickDetail(item.brandCode, item.brandName)
                  }>
                  Detail
                </Button>
              </Box>
              <Divider />
            </Box>
          );
        })}
      </CardContent>
    );
  }, [brandRatingData.data, grayText, handleClickDetail]);

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <Card>
          <CardContent>{renderHeader}</CardContent>
          {!isEmpty(schedule) && (
            <CardContent>
              <Typography color={grayText} fontSize={16} fontWeight="600">
                Last updated:{' '}
                {dayjs(schedule, 'YYYY-MM-DD HH-mm-ss').format(
                  'DD MMMM YYYY • HH:mm'
                )}
              </Typography>
            </CardContent>
          )}
          {!isEmpty(selectedCompany?.companyCode) && renderList}
          {!isEmpty(selectedCompany?.companyCode) && (
            <Pagination
              enablePagination
              totalData={brandRatingData.totalRecords}
              limit={pagination.limit}
              offset={pagination.offset}
              onChangePagination={setPagination}
            />
          )}
        </Card>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      renderHeader,
      schedule,
      grayText,
      selectedCompany?.companyCode,
      renderList,
      brandRatingData.totalRecords,
      pagination.limit,
      pagination.offset
    ]
  );

  return renderMain;
};

export default PlatformDetailPage;
