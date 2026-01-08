//* React
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { useRouter } from 'next/router';

//* Layout and Components
import LayoutV1 from '@src/layouts/LayoutV1';
import { ModalTask } from './components/ModalTask/ModalTask';
import { FloatTaskCard } from './components/FloatTaskCard/FloatTaskCard';
import { Header } from './components/Header/Header';
import { CampaignList } from './components/CampaignList/CampaignList';
import { ModalFilter } from './components/ModalFilter/ModalFilter';
import { FilterHeader } from './components/FilterHeader/FilterHeader';
import { ModalCalendar } from './components/ModalCalendar/ModalCalendar';

//* Third Party Imports
import dayjs from 'dayjs';
import PullToRefresh from 'react-simple-pull-to-refresh';
import { useInView } from 'react-intersection-observer';
import { useDebounce } from '@uidotdev/usehooks';

//* Utils
import useGetCampaignList from '@src/hooks/useGetCampaignList';
import { CampaignParamsType } from '@src/types/campaign';
import useGetInProgressTaskList from '@src/hooks/useGetInProgressTaskList';
import useGetCompletedTaskList from '@src/hooks/useGetCompletedTaskList';

function HomePage() {
  //* Router
  const router = useRouter();
  const isReady = router.isReady;
  const { qrcode } = router.query;

  //* Refs
  const toTop = useRef(null);
  const { ref: bottomOfListRef, inView: isViewBottomOfList } = useInView();

  //* Variables
  const defaultParamCampaignList = {
    search: '',
    orderBy: '',
    sortBy: '',
    pageSize: 5,
    pageIndex: 0,
    date: dayjs(new Date()).format('YYYY-MM-DD'),
    qr: '',
    status: ''
  };

  const defaultParamTaskList = {
    pageSize: 5,
    pageIndex: 0
  };

  const defaultHeaderInfo = {
    brands: ['-'],
    outlet: {
      outletId: 0,
      outletName: ''
    }
  };

  const defaultListResponse = {
    data: [],
    total: 0,
    pageIndex: 0,
    numberOfPages: 0
  };

  //* Show component state
  const [showModalCalendar, setShowModalCalendar] = useState(false);
  const [showModalFilter, setShowModalFilter] = useState(false);
  const [showModalTask, setShowModalTask] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  //* Queries Campaign List
  const [isRefreshPullCampaign, setIsRefreshPullCampaign] = useState(false);
  const [filterCampaignList, setFilterCampaignList] =
    useState<CampaignParamsType>(defaultParamCampaignList);

  const debouncedSearch = useDebounce(filterCampaignList.search, 1300);

  const {
    data: dataCampaignList,
    refetch: refetchCampaignList,
    isError: isErrorCampaignList,
    isLoading: isLoadingCampaignList,
    fetchNextPage: fetchNextPageCampaignList,
    hasNextPage: hasNextPageCampaignList = false,
    isFetchingNextPage: isFetchingNextPageCampaignList
  } = useGetCampaignList({
    filterCampaignList,
    debouncedSearch,
    qrcode: qrcode as string,
    isReady
  });

  const campaignList = useMemo(() => {
    if (!dataCampaignList) {
      return {
        ...defaultHeaderInfo,
        ...defaultListResponse
      };
    }

    const combinedData = dataCampaignList?.pages?.reduce(
      (acc, page) => {
        acc.total += page?.total;
        acc.numberOfPages = page?.numberOfPages;
        acc.pageIndex = page?.pageIndex;
        acc.outlet = page?.outlet;
        acc.brands = page?.brands;
        if (dataCampaignList?.pages?.length > 1) {
          acc.data = [...acc.data, ...(page?.data || [])];
        } else {
          acc.data = page?.data;
        }
        return acc;
      },
      {
        ...defaultHeaderInfo,
        ...defaultListResponse
      }
    );

    return combinedData;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCampaignList]);

  const outletInfo = useMemo(() => {
    return {
      brands: campaignList?.brands,
      outlet: campaignList?.outlet
    };
  }, [campaignList?.brands, campaignList?.outlet]);

  //* Queries Task List In Progress
  const {
    data: dataInProgressTaskList,
    refetch: refetchInProgressTaskList,
    isError: isErrorInProgressTaskList,
    isLoading: isLoadingInProgressTaskList,
    fetchNextPage: fetchNextPageInProgressTaskList,
    hasNextPage: hasNextPageInProgressTaskList = false,
    isFetchingNextPage: isFetchingNextPageInProgressTaskList
  } = useGetInProgressTaskList({
    defaultParamTaskList,
    outletId: outletInfo?.outlet?.outletId,
    isLoadingCampaignList
  });

  const taskListInprogress = useMemo(() => {
    if (!dataInProgressTaskList) {
      return {
        ...defaultListResponse
      };
    }

    const combinedData = dataInProgressTaskList?.pages?.reduce(
      (acc, page) => {
        acc.total = page?.total;
        acc.numberOfPages = page?.numberOfPages;
        acc.pageIndex = page?.pageIndex;
        if (dataInProgressTaskList?.pages?.length > 1) {
          acc.data = [...acc.data, ...(page?.data || [])];
        } else {
          acc.data = page?.data;
        }

        return acc;
      },
      {
        ...defaultListResponse
      }
    );

    return combinedData;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataInProgressTaskList]);

  //* Queries Task List Completed
  const {
    data: dataCompletedTaskList,
    refetch: refetchCompletedTaskList,
    isError: isErrorCompletedTaskList,
    isLoading: isLoadingCompletedTaskList,
    fetchNextPage: fetchNextPageCompletedTaskList,
    hasNextPage: hasNextPageCompletedTaskList = false,
    isFetchingNextPage: isFetchingNextPageCompletedTaskList
  } = useGetCompletedTaskList({
    defaultParamTaskList,
    outletId: outletInfo?.outlet?.outletId,
    isLoadingCampaignList,
    showModalTask
  });

  const taskListCompleted = useMemo(() => {
    if (!dataCompletedTaskList) {
      return {
        ...defaultListResponse
      };
    }

    const combinedData = dataCompletedTaskList?.pages?.reduce(
      (acc, page) => {
        acc.total = page?.total;
        acc.numberOfPages = page?.numberOfPages;
        acc.pageIndex = page?.pageIndex;
        if (dataCompletedTaskList?.pages?.length > 1) {
          acc.data?.push(
            ...page?.data?.map((item) => ({
              ...item
            }))
          );
        } else {
          acc.data = page?.data;
        }
        return acc;
      },
      {
        ...defaultListResponse
      }
    );

    return combinedData;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCompletedTaskList]);

  //* Functions
  const scrollToTop = () => {
    (toTop.current as any)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePullRefreshCampaignList = useCallback(async () => {
    setIsRefreshPullCampaign(true);
    setFilterCampaignList((prev) => ({
      ...prev,
      pageIndex: 0
    }));
    try {
      await refetchCampaignList();
    } finally {
      await refetchInProgressTaskList();
    }
    setIsRefreshPullCampaign(false);
  }, [refetchCampaignList, refetchInProgressTaskList]);

  //* Infinite Scroll

  useEffect(() => {
    if (isViewBottomOfList && hasNextPageCampaignList) {
      fetchNextPageCampaignList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isViewBottomOfList, hasNextPageCampaignList]);

  const renderHeader = useMemo(() => {
    return (
      <Header
        outletInfo={outletInfo}
        isError={isErrorCampaignList}
        isLoading={isLoadingCampaignList}
        showSearchInput={showSearchInput}
        setShowSearchInput={setShowSearchInput}
        filterCampaignList={filterCampaignList}
        setFilterCampaignList={setFilterCampaignList}
      />
    );
  }, [
    outletInfo,
    showSearchInput,
    setShowSearchInput,
    filterCampaignList,
    setFilterCampaignList,
    isErrorCampaignList,
    isLoadingCampaignList
  ]);

  const renderFilter = useMemo(() => {
    return (
      <FilterHeader
        isLoading={isLoadingCampaignList}
        filterCampaignList={filterCampaignList}
        setShowModalCalendar={setShowModalCalendar}
        setShowModalFilter={setShowModalFilter}
      />
    );
  }, [
    filterCampaignList,
    setShowModalCalendar,
    setShowModalFilter,
    isLoadingCampaignList
  ]);

  const renderCampaign = useMemo(() => {
    return (
      <PullToRefresh onRefresh={handlePullRefreshCampaignList}>
        <CampaignList
          // ref={bottomOfListRef}
          hasNextPageCampaignList={hasNextPageCampaignList}
          onScrollToTop={scrollToTop}
          isError={isErrorCampaignList}
          handleRefresh={refetchCampaignList}
          isLoadingMore={isFetchingNextPageCampaignList}
          isLoading={
            isLoadingCampaignList &&
            !isRefreshPullCampaign &&
            !isFetchingNextPageCampaignList
          }
          campaignList={campaignList}
          onNavigateToDetail={(id: string) =>
            router.push({
              pathname: `/staff_pintar/campaign-detail/${qrcode}/${id}`,
              query: {
                date: filterCampaignList.date,
                outletId: outletInfo?.outlet?.outletId
              }
            })
          }
        />
      </PullToRefresh>
    );
  }, [
    // bottomOfListRef,
    outletInfo?.outlet?.outletId,
    isFetchingNextPageCampaignList,
    hasNextPageCampaignList,
    isRefreshPullCampaign,
    filterCampaignList,
    qrcode,
    router,
    campaignList,
    isErrorCampaignList,
    isLoadingCampaignList,
    refetchCampaignList,
    handlePullRefreshCampaignList
  ]);

  const renderFloatTaskCard = useMemo(() => {
    return (
      <FloatTaskCard
        handleRefresh={() => {
          refetchInProgressTaskList();
          refetchCompletedTaskList();
        }}
        isLoading={isLoadingInProgressTaskList}
        inCompleteTaskCount={taskListInprogress.total}
        isHidden={
          showModalTask ||
          showModalFilter ||
          showModalCalendar ||
          !outletInfo?.outlet?.outletId
        }
        setShowModalTask={setShowModalTask}
      />
    );
  }, [
    refetchInProgressTaskList,
    refetchCompletedTaskList,
    showModalTask,
    showModalFilter,
    showModalCalendar,
    taskListInprogress.total,
    isLoadingInProgressTaskList,
    outletInfo?.outlet?.outletId
  ]);

  const renderModalCalendar = useMemo(() => {
    if (showModalCalendar) {
      return (
        <ModalCalendar
          visible={showModalCalendar}
          selected={new Date(filterCampaignList?.date || new Date())}
          onClose={() => setShowModalCalendar(false)}
          onSelect={(selectedDate) => {
            setFilterCampaignList((prev) => ({
              ...prev,
              date: dayjs(selectedDate).format('YYYY-MM-DD')
            }));
            setShowModalCalendar(false);
          }}
        />
      );
    }

    return null;
  }, [filterCampaignList, showModalCalendar]);

  const renderModalFilter = useMemo(() => {
    return (
      <ModalFilter
        showModalFilter={showModalFilter}
        onDismissModalFilter={() => setShowModalFilter(false)}
        onSelect={(status) => {
          setFilterCampaignList((prev) => ({
            ...prev,
            status
          }));
          setShowModalFilter(false);
        }}
        selected={filterCampaignList.status}
      />
    );
  }, [filterCampaignList, showModalFilter]);

  const renderModalTask = useMemo(() => {
    return (
      <ModalTask
        showModalTask={showModalTask}
        taskListInprogress={taskListInprogress}
        taskListCompleted={taskListCompleted}
        onDismissModalTask={() => setShowModalTask(false)}
        handleRefreshInprogress={() => refetchInProgressTaskList()}
        handleRefreshCompleted={() => refetchCompletedTaskList()}
        isError={isErrorInProgressTaskList || isErrorCompletedTaskList}
        isLoading={isLoadingInProgressTaskList || isLoadingCompletedTaskList}
        fetchNextPageInProgressTaskList={fetchNextPageInProgressTaskList}
        hasNextPageInProgressTaskList={hasNextPageInProgressTaskList}
        isFetchingNextPageInProgressTaskList={
          isFetchingNextPageInProgressTaskList
        }
        fetchNextPageCompletedTaskList={fetchNextPageCompletedTaskList}
        hasNextPageCompletedTaskList={hasNextPageCompletedTaskList}
        isFetchingNextPageCompletedTaskList={
          isFetchingNextPageCompletedTaskList
        }
      />
    );
  }, [
    showModalTask,
    isErrorInProgressTaskList,
    isErrorCompletedTaskList,
    isLoadingInProgressTaskList,
    taskListInprogress,
    taskListCompleted,
    isLoadingCompletedTaskList,
    refetchInProgressTaskList,
    refetchCompletedTaskList,
    fetchNextPageInProgressTaskList,
    hasNextPageInProgressTaskList,
    isFetchingNextPageInProgressTaskList,
    fetchNextPageCompletedTaskList,
    hasNextPageCompletedTaskList,
    isFetchingNextPageCompletedTaskList
  ]);

  return (
    <LayoutV1>
      <div ref={toTop} className="drop-shadow-lg pt-6">
        {/* Header (Search and Title) */}
        {renderHeader}
        {/* filter */}
        {renderFilter}
        {/* list */}
        {renderCampaign}
      </div>
      {!isLoadingCampaignList && !isFetchingNextPageCampaignList && (
        <div ref={bottomOfListRef} className="pb-8"></div>
      )}
      {/* FloatTaskCard */}
      {renderFloatTaskCard}
      {/* Modal */}
      {renderModalCalendar}
      {renderModalFilter}
      {renderModalTask}
    </LayoutV1>
  );
}

export default HomePage;
