//* React
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';

//* Featching
import { submitTrackingApi } from '@src/api/implementation';
import { QUERY_KEY } from '@src/api/query';
import { UseMutationOptions, useMutation } from '@tanstack/react-query';

//* Thrid Party Imports
import { toast } from 'react-toastify';
import PullToRefresh from 'react-simple-pull-to-refresh';

//* Components
import LayoutV1 from '@src/layouts/LayoutV1';
import { ErrorState } from '@src/components';
import { ModalConfirmation } from './components/ModalConfirmation/ModalConfirmation';
import { Footer } from './components/Footer/Footer';
import { CampaignDetail } from './components/CampaignDetail/CampaignDetail';

//* Utils
import {
  CampaignDetailResponse,
  DetailCampaignParamsType
} from '@src/types/campaign';
import { CAMPAIGN_STATUS, CAMPAIGN_TYPE } from '@src/constants/campaign';
import { getUserAgent } from '@src/utils/helpers';
import useGetCampaignDetail from '@src/hooks/useGetCampaignDetail';
import useGetActualValueVoucher from '@src/hooks/useGetActualValueVoucher';
import useGetActualValueMission from '@src/hooks/useGetActualValueMission';

const DetailCampaignPage = () => {
  //* Router
  const router = useRouter();
  const isReady = router.isReady;
  const { campaignid, qrcode, date, outletId } = router.query;

  //* State
  const [isError, setError] = useState({
    email: false,
    name: false
  });
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [inputValue, setInputValue] = useState({
    email: '',
    name: ''
  });

  //* Query Detail Campaign
  const {
    data: dataCampaignDetail,
    refetch: refetchCampaignDetail,
    isError: isErrorCampaignDetail,
    isLoading: isLoadingCampaignDetail
  } = useGetCampaignDetail({
    id: campaignid,
    deviceId: getUserAgent(),
    outletQr: qrcode,
    date,
    outletId: Number(outletId)
  } as DetailCampaignParamsType);

  //* Variable
  const isVoucher =
    dataCampaignDetail?.campaignProgram === CAMPAIGN_TYPE.VOUCHER;
  const isMission =
    dataCampaignDetail?.campaignProgram === CAMPAIGN_TYPE.MISSION;

  const listVoucherIds = dataCampaignDetail?.vouchers?.map(
    (voucher) => voucher.voucherId ?? ['']
  );

  const listMissionIds = dataCampaignDetail?.missions?.map(
    (mission) => mission.missionId ?? ['']
  );

  const canFetchActualValue =
    !isLoadingCampaignDetail &&
    (!!listVoucherIds?.length || !!listMissionIds?.length);

  const notAvailableYet =
    dataCampaignDetail?.status === CAMPAIGN_STATUS.UPCOMING;

  const isRunning = dataCampaignDetail?.status === CAMPAIGN_STATUS.RUNNING;

  const disabledSubmit =
    dataCampaignDetail?.isAlreadyRead ||
    !isRunning ||
    dataCampaignDetail?.isDisableButton;

  //* Query Actual Value Voucher and Mission
  const {
    data: dataActualValueVoucher,
    refetch: refetchActualValueVoucher,
    isError: isErrorActualValueVoucher,
    isLoading: isLoadingActualValueVoucher
  } = useGetActualValueVoucher(
    {
      listVoucherIds: listVoucherIds as string[],
      startDate:
        `${dataCampaignDetail?.startDate} ${dataCampaignDetail?.startTime}` ||
        '',
      endDate:
        `${dataCampaignDetail?.endDate} ${dataCampaignDetail?.endTime}` || ''
    },
    campaignid as string,
    Number(outletId),
    canFetchActualValue,
    isVoucher
  );

  const {
    data: dataActualValueMission,
    refetch: refetchActualValueMission,
    isError: isErrorActualValueMission,
    isLoading: isLoadingActualValueMission
  } = useGetActualValueMission(
    {
      listMissionIds: listMissionIds as string[],
      startDate:
        `${dataCampaignDetail?.startDate} ${dataCampaignDetail?.startTime}` ||
        '',
      endDate:
        `${dataCampaignDetail?.endDate} ${dataCampaignDetail?.endTime}` || ''
    },
    campaignid as string,
    Number(outletId),
    canFetchActualValue,
    isMission
  );

  //* Mutation Submit Tracking
  const querySubmitTrackingOpt: UseMutationOptions<never> = {
    onError: (err: any) => {
      if (err?.message) {
        showErrorToast();
      }
    },
    mutationFn: () =>
      submitTrackingApi({
        outletQr: qrcode as string,
        campaignId: campaignid as string,
        staffName: inputValue.name,
        staffEmail: inputValue.email,
        deviceId: getUserAgent()
      }),
    mutationKey: [QUERY_KEY.CAMPAIGN_SUBMIT_TRACK],
    onSuccess: () => {
      closeMaskArea();
      refetchCampaignDetail();
      saveInputToLocalStorage();
      setInputValue({ email: inputValue.email, name: inputValue.name });
    }
  };

  const querySubmitTracking = useMutation<never>(querySubmitTrackingOpt);

  //* Function

  const reFecthAll = async () => {
    const { data } = await refetchCampaignDetail();
    if (data?.campaignProgram === CAMPAIGN_TYPE.VOUCHER) {
      refetchActualValueVoucher();
    } else if (data?.campaignProgram === CAMPAIGN_TYPE.MISSION) {
      refetchActualValueMission();
    }
  };

  const saveInputToLocalStorage = () => {
    const input = {
      email: inputValue.email,
      name: inputValue.name
    };
    localStorage.setItem(`staff_pintar_${qrcode}`, JSON.stringify(input));
  };

  const closeMaskArea = () => {
    setShowBottomSheet(false);
    setInputValue({ email: '', name: '' });
    setError({ email: false, name: false });
  };

  const showErrorToast = () => {
    toast('There is an error, please try again later', {
      type: 'error',
      autoClose: 1200,
      position: 'top-center',
      style: {
        backgroundColor: 'red',
        marginRight: 20,
        marginLeft: 20,
        marginBottom: 20,
        textAlign: 'center',
        maxHeight: 10,
        padding: 0,
        borderRadius: 10
      }
    });
  };

  const onSubmitData = useCallback(() => {
    if (!querySubmitTracking.isLoading) {
      setError({
        email: inputValue.email === '',
        name: inputValue.name === ''
      });
      if (inputValue.email && inputValue.name) {
        querySubmitTracking.mutate();
      }
    }
  }, [inputValue.email, inputValue.name, querySubmitTracking]);

  //* Get Local Storage (nextjs issue if do not use useEffect)
  useEffect(() => {
    const localInput = localStorage.getItem(`staff_pintar_${qrcode}`);
    const localInputParsed = localInput ? JSON.parse(localInput) : null;
    if (localInputParsed) {
      setInputValue(localInputParsed);
    }
  }, [isReady, qrcode]);

  //* Render
  const renderCampaignDetail = useMemo(() => {
    return (
      <CampaignDetail
        data={dataCampaignDetail as CampaignDetailResponse}
        actualValue={
          isVoucher
            ? dataActualValueVoucher?.data ?? 0
            : isMission
            ? dataActualValueMission?.data ?? 0
            : 0
        }
      />
    );
  }, [
    dataCampaignDetail,
    dataActualValueVoucher,
    dataActualValueMission,
    isVoucher,
    isMission
  ]);

  const renderFooter = useMemo(() => {
    return (
      <Footer
        disabledSubmit={disabledSubmit}
        setShowBottomSheet={setShowBottomSheet}
        data={dataCampaignDetail as CampaignDetailResponse}
        notAvailableYet={notAvailableYet}
      />
    );
  }, [dataCampaignDetail, disabledSubmit, notAvailableYet]);

  const renderModalBottomSheet = useMemo(() => {
    return (
      <ModalConfirmation
        showBottomSheet={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
        inputValue={inputValue}
        setInputValue={setInputValue}
        isError={isError}
        setError={setError}
        onSubmitData={onSubmitData}
        querySubmitTracking={querySubmitTracking as never}
      />
    );
  }, [inputValue, isError, onSubmitData, querySubmitTracking, showBottomSheet]);

  return (
    <LayoutV1
      headerVisible
      headerTitle="Campaign Detail"
      loadingVisible={
        isLoadingCampaignDetail ||
        (isVoucher && isLoadingActualValueVoucher) ||
        (isMission && isLoadingActualValueMission)
      }
      customBackPath={`/staff_pintar/${qrcode}`}
    >
      <div className="drop-shadow-lg">
        {isErrorCampaignDetail ||
        (isVoucher && isErrorActualValueVoucher) ||
        (isMission && isErrorActualValueMission) ? (
          <ErrorState onClick={reFecthAll} />
        ) : (
          <div>
            <PullToRefresh onRefresh={reFecthAll}>
              <>
                {renderCampaignDetail}
                {renderFooter}
              </>
            </PullToRefresh>
          </div>
        )}
      </div>

      {renderModalBottomSheet}
    </LayoutV1>
  );
};

export default DetailCampaignPage;
