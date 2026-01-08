import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import { CoreAuthActions } from '@prpo/auth'

import { Card } from '@mui/material'
import MaterialReactTable from 'material-react-table'

import columns from './column'
import useReziable from '../../../script'

import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { FormSearchGR, ModalGRInfo, ModalGRSended } from 'src/components'
import { useGetListGR } from 'src/hooks'
import { FormSearchGRType } from 'src/types'

const MainPage: FC<{}> = () => {
  useReziable()

  const dispatch = useAppDispatch()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Check GR')?.payload

  const [formActionSearchTemp, setFormActionSearchTemp] = useState<any>()
  const [openModalGRInfo, setOpenModalGRInfo] = useState<boolean>(false)
  const [openModalGRSended, setOpenModalGRSended] = useState<boolean>(false)
  const [poNumTemp, setPoNumTemp] = useState<string>('')
  const [siteCodeTemp, setSiteCodeTemp] = useState<string>('')

  const [dataGRDetail, setDataGRDetail] = useState<any>(null)
  const [dataBgHist, setDataBgHist] = useState<any>(null)

  const getListGR = useGetListGR({
    po_num: poNumTemp,
    site_code: siteCodeTemp
  })
  const { data, isError, isFetching, isLoading } = getListGR

  const dataGR: any = useMemo(() => {
    const result = data ? [data] : null
    return result
  }, [data])

  const dataparams = useMemo(() => {
    return {
      page: 'Check GR',
      formActionSearch: formActionSearchTemp,
      poNumTemp,
      siteCodeTemp
    }
  }, [formActionSearchTemp, poNumTemp, siteCodeTemp])

  const toggleModalGRInfo = useCallback(
    (data: any) => {
      setDataGRDetail(data)
      setOpenModalGRInfo(!openModalGRInfo)
    },
    [openModalGRInfo]
  )

  const toggleModalGRSended = useCallback(
    (data: any) => {
      setDataBgHist(data)
      setOpenModalGRSended(!openModalGRSended)
    },
    [openModalGRSended]
  )

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setFormActionSearchTemp(activeTabData?.formActionSearch)
      setPoNumTemp(activeTabData?.poNumTemp)
      setSiteCodeTemp(activeTabData?.siteCodeTemp)
    }
  }, [activeTabData?.page, activeTabData?.formActionSearch, activeTabData?.poNumTemp, activeTabData?.siteCodeTemp])

  const actionSearchGR = useCallback((val: FormSearchGRType) => {
    setPoNumTemp(val.po_num)
    setSiteCodeTemp(val.site_code)
    setDataBgHist(null)
    setDataGRDetail(null)
  }, [])

  const actionReset = useCallback(() => {
    setPoNumTemp('')
    setSiteCodeTemp('')

    dataparams.formActionSearch = undefined
    const newDataParams = dataparams

    if (activeTabData?.formActionSearch) {
      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
  }, [activeTabData?.formActionSearch, dataparams, dispatch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ mb: 5 }}>
          <FormSearchGR
            actionSearch={(val: any) => actionSearchGR(val)}
            setActionFormTemp={(val: any) => setFormActionSearchTemp(val)}
            actionReset={actionReset}
          />
        </Card>
        <MaterialReactTable
          columns={columns(toggleModalGRInfo, toggleModalGRSended)}
          data={dataGR ?? []} //data is undefined on first render
          initialState={{
            showColumnFilters: false,
            density: 'compact'
          }}
          manualFiltering
          manualPagination
          enableStickyHeader
          enableStickyFooter
          enableGlobalFilter={false}
          enableColumnFilters={false}
          enableDensityToggle={false}
          enablePagination={false}
          muiToolbarAlertBannerProps={
            isError
              ? {
                  color: 'error',
                  children: 'Error loading data'
                }
              : undefined
          }
          state={{
            isLoading,
            showAlertBanner: isError,
            showProgressBars: isFetching
          }}
          positionToolbarAlertBanner='bottom'
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          muiTableBodyCellProps={{ size: 'small' }}
        />
        <ModalGRInfo toggleModalGRInfo={toggleModalGRInfo} data={dataGRDetail} openModalGRInfo={openModalGRInfo} />
        <ModalGRSended
          toggleModalGRSended={toggleModalGRSended}
          data={dataBgHist}
          openModalGRSended={openModalGRSended}
        />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    actionReset,
    toggleModalGRInfo,
    toggleModalGRSended,
    dataGR,
    isError,
    isLoading,
    isFetching,
    dataGRDetail,
    openModalGRInfo,
    dataBgHist,
    openModalGRSended,
    dataparams,
    actionSearchGR
  ])

  return RenderMain
}

export default MainPage
