import React, { useMemo, useCallback, useEffect, useState, useContext } from 'react'
import {
  Button,
  DialogActions,
  Grid,
  TextField,
  Card,
  CardHeader,
  Box,
  CardContent,
  DialogContent,
  FormHelperText,
  FormControlLabel,
  Typography,
  FormControl,
  Radio,
  RadioGroup,
  Tooltip,
  IconButton,
  Checkbox,
  InputAdornment,
  LinearProgress
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { startCase, camelCase } from 'lodash'
import {
  useUpdateWidget,
  useGetListType,
  useGetDetailWidget,
  useGetWidgetTable,
  useGetWidgetPreferences,
  useAddWidgetPreferences,
  useAddDetailWidget,
  useGetDetailWidgetList,
  useUpdateWidgetDetail,
  useGetListProduct,
  useGetListBrand,
  useGetListCategory,
  useGetListMealTime,
  useGetListCustomerGroup,
  useGetListGroupCategory,
  useGetPreferencesList,
  useGetPreferencesDetail,
  useUpdatePreferences,
  useGetListMenuCategoryOutlet,
  useGetListHierarkiCategoryGeneral,
  useGetListReservationBrand,
  useGetDropdownContent,
  useDeleteWidgetItem,
  useGetDropdownPosition,
  useGetDropdownView,
  useGetDropdownTicket,
  useGetListEvent,
  useGetListScreen
} from '../hooks'
import * as Utils from '@backoffice/utils'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { get, isEmpty, toString } from 'lodash'
import { IListWidgetDetail, IProsUpdateWidget } from 'src/types'
import columns from './columnItem'
import columnsItemBrand from './columnItemBrand'
import columnsItemTicket from './columnItemTicket'
import columnsItemBanner from './columnItemBanner'
import columnsCategory from './columnItemCategory'
import columnsFlashSale from './columnItemFlashSale'
import columnsImage from './columnItemImage'
import columnsVideo from './columnItemVideo'
import MaterialReactTable from 'material-react-table'
import moment from 'moment'
import {
  ModalAddItemBanner,
  ModalAddItemIC,
  ModalAddItemCategory,
  ModalAddItem,
  ModalAdd,
  ModalAddItemPopUp,
  ModalAddItemBrand,
  ModalAddPreferences,
  ModalEditPreferences,
  ModalEdit,
  ModalAddItemVideo,
  ModalViewVideo,
  ModalAddItemFS,
  ModalDelete,
  ModalAddItemTicket,
  Dropzone
} from 'src/components'
import { Refresh } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { styled } from '@mui/material/styles'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
// import draftToHtml from 'draftjs-to-html'
// import { EditorState, convertToRaw } from 'draft-js'

type IProps = {
  widgetId: number
}

type IFormValues = {
  widgetId: number | null
  preferenceItems: any
  categoryGenerals: any
  categoryGroups: any
  categoryOutlets: any
  maximalItem: number | null
}
type IFormValuesUpdatePreferences = {
  widgetId: number | null
  preferenceItems: any | null
  categoryGenerals: any | null
  maximalItem: any | null
  categoryGroups: any | null
  categoryOutlets: any | null
  widgetPreferenceId: any | null
}
type IFormValuesUpdate = {
  widgetId: number | null
  name: any
  url?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  urlImage?: string | null
  urlVideo?: string | null
  linkUrl?: string | null
  lineUpName: any
  customerGroup?: string | null
  ctaButton?: string | null
  description?: string | null
  position?: string | null
  itemId?: any
  validFrom: string
  validTo: string
  widgetDetailId: number | null
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

const ImgStyled = styled('img')(({ theme }) => ({
  width: 24,
  height: 24,
  borderRadius: 12,
  marginTop: theme.spacing(-1.5)
}))

type IFormValuesItem = {
  itemId: any
  widgetId: number | null
  name: any
  lineUpName: any
  description?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  url?: string | null
  urlImage?: string | null
  urlVideo?: string | null
  linkUrl?: string | null
  listImages?: any
  customerGroup?: string | null
  ctaButton?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionTypeCustomerGroup {
  id: string
  groupDescription: string
  groupName: string
  sourceData: Date
  status: Date
  generateGroup: any
}

const positionOptions = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 },
  { label: '10', value: 10 }
]

const typeViewOptions = [
  { label: 'Preferences View', value: 'Preferences View' },
  { label: 'Default View', value: 'Default View' }
]

const typeViewOptionsFavorite = [
  { label: 'Preferences View', value: 'Preferences View' },
  { label: 'Default View', value: 'Default View' }
  // { label: 'Favorite', value: 'Favorite' }
]

interface IAdditionalObj {
  screen?: string
  position?: number
  brandId?: number | null
  eventId?: string | null
}

interface IAdditionalSplash {
  linkUrlImage: string | null
}

const showOnOptions = [
  { label: 'Delivery', value: 'DELIVERY' },
  { label: 'Home Page', value: 'HOME_SCREEN' },
  { label: 'Explore', value: 'EXPLORE' },
  { label: 'Reservation', value: 'RESERVATION' },
  { label: 'Pickup', value: 'PICKUP' }
]

export function EditWidget(props: IProps) {
  const { widgetId } = props
  const router = useRouter()
  const [widgetDetailId, setWidgetDetailId] = useState<number>(-99)
  const [widgetDetailIdDelete, setWidgetDetailIdDelete] = useState<number>(-99)
  const [categoryGroupsList, setCategoryGroupsList] = useState<any>([])
  const { data: dataDetailWidgetDetail } = useGetDetailWidgetList({
    widgetDetailId: Number(widgetDetailId)
  })
  const { data: dataListMealTime } = useGetListMealTime()
  const { data: dataListGroupCategory } = useGetListGroupCategory()
  const { data: dataListMenuCategoryOutlet } = useGetListMenuCategoryOutlet()
  const { data: dataListReservationBrand } = useGetListReservationBrand()
  const { data: dataDropdownContent } = useGetDropdownContent()
  const { data: dataListHierarkiCategoryGeneral } = useGetListHierarkiCategoryGeneral({
    categoryGroups: categoryGroupsList
  })
  const { data: listScreen } = useGetListScreen()
  const { data: listEvent } = useGetListEvent()
  const [linkImageSplashScreen, setLinkImageSplashScreen] = useState<any>(null)
  const [linkImagePopUp, setLinkImagePopUp] = useState<any>(null)
  const [linkImageSmallBanner, setLinkImageSmallBanner] = useState<any>(null)
  const mutation = useUpdateWidget()
  const mutationAddDetail = useAddDetailWidget()
  const mutationPreferences = useAddWidgetPreferences()
  const mutationUpdateDetail = useUpdateWidgetDetail()
  const mutationDelete = useDeleteWidgetItem()
  const mutationUpdateWidgetPreferences = useUpdatePreferences()
  const dispatch = useAppDispatch()
  const { data: listType } = useGetListType()
  const [widgetCategory, setWidgetCategory] = useState<string>('')
  const [viewType, setViewType] = useState<string>('')
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkVideo, setLinkVideo] = useState<any>(null)
  const [linkImageThumbnail, setLinkImageThumbnail] = useState<any>(null)
  const [linkImageThumbnailEdit, setLinkImageThumbnailEdit] = useState<any>(null)
  const [linkVideoEdit, setLinkVideoEdit] = useState<any>(null)
  const [linkImageBackground, setLinkImageBackground] = useState<any>(null)
  const [linkImageEdit, setLinkImageEdit] = useState<any>(null)
  const [validFromPage, setValidFromPage] = useState<any>(null)
  const [validToPage, setValidToPage] = useState<any>(null)
  const { data: listBrand } = useGetListBrand()
  const { data: listCategory } = useGetListCategory()
  const { data: dataListProduct } = useGetListProduct()
  const { data: dataListTicket } = useGetDropdownTicket()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<IListWidgetDetail>()
  const [dataSelectedDelete, setDataSelectedDelete] = useState<IListWidgetDetail>()

  const ability = useContext(AbilityContext)
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [customerGroupValueItem, setCustomerGroupValueItem] = useState<any>([])
  const [customerGroupValueUpdateItem, setCustomerGroupValueUpdateItem] = useState<any>([])
  const [exCustomerGroupValue, setExCustomerGroupValue] = useState<any>([])

  const { data: dataListPreferences, refetch: refetchListPref } = useGetPreferencesList({
    widgetId: Number(viewType === 'PREFERENCE_VIEW' ? widgetId : -99)
  })

  const { data: dataListDetailPreferences, refetch: refetchDetailPref } = useGetPreferencesDetail({
    widgetId: Number(
      dataListPreferences?.data
        ? dataListPreferences?.data?.length > 0 && viewType === 'PREFERENCE_VIEW'
          ? dataListPreferences?.data?.[0]?.widgetPreferenceId
          : -99
        : -99
    )
  })

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const [openModalViewVideo, setOpenModalViewVideo] = useState<boolean>(false)

  const toggleModalViewVideo = useCallback(() => {
    setOpenModalViewVideo(!openModalViewVideo)
  }, [openModalViewVideo])

  const [openModalAddPref, setOpenModalAddPref] = useState<boolean>(false)

  const toggleModalAddPref = useCallback(() => {
    setOpenModalAddPref(!openModalAddPref)
  }, [openModalAddPref])

  const [openModalEditPref, setOpenModalEditPref] = useState<boolean>(false)

  const toggleModalEditPref = useCallback(() => {
    setOpenModalEditPref(!openModalEditPref)
  }, [openModalEditPref])

  const [sortPreferences, setSortPreferences] = useState<boolean>(false)
  const [reservation, setReservation] = useState<boolean>(false)
  const [isDineInMode, setIsdineInMode] = useState<boolean>(false)

  const [openModalAddItem, setOpenModalAddItem] = useState<boolean>(false)

  const toggleModalAddItem = useCallback(() => {
    setOpenModalAddItem(!openModalAddItem)
  }, [openModalAddItem])

  const [openModalAddItemTicket, setOpenModalAddItemTicket] = useState<boolean>(false)

  const toggleModalAddItemTicket = useCallback(() => {
    setOpenModalAddItemTicket(!openModalAddItemTicket)
  }, [openModalAddItemTicket])

  const [openModalAddItemFS, setOpenModalAddItemFS] = useState<boolean>(false)

  const toggleModalAddItemFS = useCallback(() => {
    setOpenModalAddItemFS(!openModalAddItemFS)
  }, [openModalAddItemFS])

  const [openModalAddItemIC, setOpenModalAddItemIC] = useState<boolean>(false)

  const toggleModalAddItemIC = useCallback(() => {
    setOpenModalAddItemIC(!openModalAddItemIC)
  }, [openModalAddItemIC])

  const [openModalAddItemCategory, setOpenModalAddItemCategory] = useState<boolean>(false)

  const toggleModalAddItemCategory = useCallback(() => {
    setOpenModalAddItemCategory(!openModalAddItemCategory)
  }, [openModalAddItemCategory])

  const [openModalAddItemBanner, setOpenModalAddItemBanner] = useState<boolean>(false)

  const toggleModalAddItemBanner = useCallback(() => {
    setOpenModalAddItemBanner(!openModalAddItemBanner)
  }, [openModalAddItemBanner])

  const [openModalAddItemVideo, setOpenModalAddItemVideo] = useState<boolean>(false)

  const toggleModalAddItemVideo = useCallback(() => {
    setOpenModalAddItemVideo(!openModalAddItemVideo)
  }, [openModalAddItemVideo])

  const [openModalAddItemPopUp, setOpenModalAddItemPopUp] = useState<boolean>(false)

  const toggleModalAddItemPopUp = useCallback(() => {
    setOpenModalAddItemPopUp(!openModalAddItemPopUp)
  }, [openModalAddItemPopUp])

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const [openModalAddItemBrand, setOpenModalAddItemBrand] = useState<boolean>(false)

  const toggleModalAddItemBrand = useCallback(() => {
    setOpenModalAddItemBrand(!openModalAddItemBrand)
  }, [openModalAddItemBrand])

  const { data: dataDetailWidget, refetch: refetchDetail } = useGetDetailWidget({
    widgetId: widgetId
  })
  const [additionalDatas, setAdditionalDatas] = useState<IAdditionalObj[]>([
    {
      screen: '',
      position: 0,
      brandId: null,
      eventId: null
    }
  ])
  const [additionalImageSplash, setAdditionalImageSplash] = useState<IAdditionalSplash[]>([
    {
      linkUrlImage: null
    }
  ])

  const [fetchingSubmitData, setFetchingSubmitData] = useState<boolean>(false)
  const [fetchingSubmitDataUpdate, setFetchingSubmitDataUpdate] = useState<boolean>(false)
  const [fetchingSubmitEdit, setFetchingSubmitEdit] = useState<boolean>(false)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const { data: dataListWidgetPreferences } = useGetWidgetPreferences()
  const [pagePosition, setPagePosition] = useState<string>('')
  const { data: listPosition } = useGetDropdownPosition({ page: pagePosition })
  const { data: listView } = useGetDropdownView()
  const [dataOptions, setDataOptions] = useState<any>([])
  const [positionDelivery, setPositionDelivery] = useState<any>([])
  const [positionReservation, setPositionReservation] = useState<any>([])
  const [positionPickup, setPositionPickup] = useState<any>([])
  const [positionHome, setPositionHome] = useState<any>([])
  const [positionExplore, setPositionExplore] = useState<any>([])
  const [dataOptionsScreen, setDataOptionsScreen] = useState<any>([])
  const [dataOptionsSplashScreen, setDataOptionsSplashScreen] = useState<any>([])
  const [dataOptionsPopUp, setDataOptionsPopUp] = useState<any>([])
  const [dataOptionsSmallBanner, setDataOptionsSmallBanner] = useState<any>([])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const style = {
    '& .MuiInputBase-input.Mui-disabled': {
      WebkitTextFillColor: '#9A9CB2'
    },
    '& .MuiFormLabel-root.Mui-disabled': {
      color: '#9A9CB2'
    },
    '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
      opacity: '0.70'
    },
    '&, &.Mui-checked': {
      color: '#9A9CB2'
    }
  }

  const toPascalCase = (str: any) => {
    return startCase(camelCase(str)).replace(/ /g, ' ')
  }

  useEffect(() => {
    if (!isEmpty(listView?.data)) {
      let view = []
      for (let key4 in listView?.data) {
        view.push({ id: key4, value: listView?.data[key4], label: toPascalCase(listView?.data[key4]) })
      }
      setDataOptions(view)
    }
  }, [listView?.data])

  useEffect(() => {
    if (!isEmpty(listScreen?.data)) {
      let screen: any = []
      let splashScreen: any = []
      let popUp: any = []
      let smallBanner: any = []
      for (let key in listScreen?.data) {
        if (key < '5') {
          screen.push({ key: key, value: listScreen?.data[key], label: toPascalCase(listScreen?.data[key]) })
        }
        if (key === '0') {
          splashScreen.push({ key: key, value: listScreen?.data[key], label: toPascalCase(listScreen?.data[key]) })
        }
        if (key === '0' || key === '5' || key === '6') {
          popUp.push({ key: key, value: listScreen?.data[key], label: toPascalCase(listScreen?.data[key]) })
        }
        if (key === '0' || key === '1' || key === '3' || key === '4' || key === '5' || key === '7' || key === '8') {
          smallBanner.push({ key: key, value: listScreen?.data[key], label: toPascalCase(listScreen?.data[key]) })
        }
      }
      setDataOptionsScreen(screen)
      setDataOptionsSplashScreen(splashScreen)
      setDataOptionsPopUp(popUp)
      setDataOptionsSmallBanner(smallBanner)
    }
  }, [listScreen?.data])

  const {
    data: listItemWidget,
    isError,
    isFetching,
    isLoading,
    refetch
  } = useGetWidgetTable({
    widgetId: widgetId
  })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IProsUpdateWidget>()

  const watchState = watch()

  useEffect(() => {
    if (!isEmpty(dataDetailWidget?.data) && !isEmpty(listCustomerGroup)) {
      setValue('widgetType', dataDetailWidget?.data?.widgetType)
      setValue('widgetDescription', dataDetailWidget?.data?.widgetDescription)
      setValue('widgetTitle', dataDetailWidget?.data?.widgetTitle)
      setValue('view', dataDetailWidget?.data?.view)
      setValue('ctaButton', dataDetailWidget?.data?.ctaButton)
      setValue('linkUrl', dataDetailWidget?.data?.linkUrl)
      setValue('listImages', dataDetailWidget?.data?.listImages)
      setAdditionalImageSplash(
        dataDetailWidget?.data?.listImages?.length > 0
          ? dataDetailWidget?.data?.listImages?.map((linkUrlImage: any) => ({
              linkUrlImage
            }))
          : [{ linkUrlImage: null }]
      )
      setValue('validFrom', dataDetailWidget?.data?.validFrom)
      setValue('validTo', dataDetailWidget?.data?.validTo)
      setValue('isActive', dataDetailWidget?.data?.isActive)
      setValue(
        'customerGroup',
        dataDetailWidget?.data?.customerGroup === '' ? null : dataDetailWidget?.data?.customerGroup
      )
      setValue('backgroundImage', dataDetailWidget?.data?.urlBackgroundImage ?? null)
      setValue('mealTime', dataDetailWidget?.data?.mealTime)
      setValue('duration', dataDetailWidget?.data?.duration)
      setValue('show', dataDetailWidget?.data?.show)
      setValue('splashImage', dataDetailWidget?.data?.splashImage)
      setValue('popupImage', dataDetailWidget?.data?.popupImage)
      setValue('limitShowPopup', dataDetailWidget?.data?.limitShowPopup)
      setValue('smallBannerImage', dataDetailWidget?.data?.smallBannerImage)
      setLinkImageSplashScreen(dataDetailWidget?.data?.splashImage === '' ? null : dataDetailWidget?.data?.splashImage)
      setLinkImagePopUp(dataDetailWidget?.data?.popupImage === '' ? null : dataDetailWidget?.data?.popupImage)
      setLinkImageSmallBanner(
        dataDetailWidget?.data?.smallBannerImage === '' ? null : dataDetailWidget?.data?.smallBannerImage
      )
      setWidgetCategory(dataDetailWidget?.data?.widgetType?.toUpperCase())
      setViewType(dataDetailWidget?.data?.view)
      setValidFromPage(dataDetailWidget?.data?.validFrom)
      setLinkImageBackground(
        dataDetailWidget?.data?.urlBackgroundImage === '' ? null : dataDetailWidget?.data?.urlBackgroundImage
      )
      setCustomerGroupValue(
        dataDetailWidget?.data?.customerGroup
          ? dataDetailWidget?.data?.customerGroup?.[0] === 'ALL'
            ? ['Select All']
            : listCustomerGroup?.filter((_e: { id: string }) =>
                !dataDetailWidget?.data?.customerGroup
                  ? []
                  : dataDetailWidget?.data?.customerGroup?.find((_f: string) => _f === _e?.id)
              )
          : []
      )
      setExCustomerGroupValue(
        dataDetailWidget?.data?.excludeCustomerGroup
          ? listCustomerGroup?.filter(
              (e: any) => dataDetailWidget?.data?.excludeCustomerGroup?.find((f: any) => e?.id === f)
            )
          : []
      )
      setValidToPage(dataDetailWidget?.data?.validTo)
      setSortPreferences(dataDetailWidget?.data?.isSortPreference)
      setAdditionalDatas(dataDetailWidget?.data?.show)
      setTimeout(() => {
        setPagePosition('reservation')
      }, 1000)
      setIsdineInMode(dataDetailWidget?.data?.dineInMode)
      setTimeout(() => {
        setPagePosition('delivery')
      }, 2000)
      setTimeout(() => {
        setPagePosition('home')
      }, 3000)
      setTimeout(() => {
        setPagePosition('explore')
      }, 4000)
      setTimeout(() => {
        setPagePosition('pickup')
      }, 5000)
    }
  }, [setValue, dataDetailWidget?.data, listCustomerGroup, dataDetailWidget?.data?.show])

  useEffect(() => {
    if (pagePosition === 'delivery') {
      setPositionDelivery(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'pickup') {
      setPositionPickup(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'home') {
      setPositionHome(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'explore') {
      setPositionExplore(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'reservation') {
      setPositionReservation(listPosition?.data?.map((e: any) => e))
    }
  }, [listPosition?.data, reservation, pagePosition])

  useEffect(() => {
    if (dataListPreferences?.data && dataListPreferences?.data?.length > 0) {
      setViewType('PREFERENCE_VIEW')
    }
  }, [dataListPreferences, setViewType])

  useEffect(() => {
    setFetchingSubmitData(mutationPreferences?.isLoading)
  }, [mutationPreferences, setFetchingSubmitData])

  useEffect(() => {
    setFetchingSubmitDataUpdate(mutationUpdateWidgetPreferences?.isLoading)
  }, [mutationUpdateWidgetPreferences, setFetchingSubmitDataUpdate])

  useEffect(() => {
    setFetchingSubmitEdit(mutationUpdateDetail?.isLoading)
  }, [mutationUpdateDetail, setFetchingSubmitEdit])

  useEffect(() => {
    setFetchingSubmit(mutationAddDetail?.isLoading)
  }, [mutationAddDetail, setFetchingSubmit])

  const filter = createFilterOptions()

  const filterOptionsCustomerGroup = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeCustomerGroup) => option.groupName
  })

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerGroupValue(['Select All'])
        setValue('customerGroup', 'Select All')
      } else {
        setCustomerGroupValue(values?.map((e: any) => e))
        setValue('customerGroup', values?.map((e: any) => e?.id))
      }
    },
    [setValue]
  )

  const onSubmit = useCallback(
    (val: IProsUpdateWidget) => {
      var dataMeal = val?.mealTime !== null || val?.mealTime !== '' ? val?.mealTime?.split(',', 1) : ''
      var images: (string | null)[] = []
      if (additionalImageSplash && additionalImageSplash.every(item => item && item.linkUrlImage !== null)) {
        images = additionalImageSplash.map(item => item.linkUrlImage)
      }
      if (openModalAdd !== true && openModalEditPref !== true) {
        if (moment(val?.validTo).format('YYYY-MM-DD HH:mm') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm')) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Valid to cannot be less than the valid from date'
            })
          )
        } else if (val?.widgetType?.toUpperCase() === 'SPLASH SCREEN' && !linkImageSplashScreen) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Splash Screen Required'
            })
          )
        } else if (val?.widgetType?.toUpperCase() === 'POP UP BANNER' && !linkImagePopUp) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Pop Up Banner Required'
            })
          )
        } else if (val?.widgetType?.toUpperCase() === 'SMALL BANNER' && !linkImageSmallBanner) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Small Banner Banner Required'
            })
          )
        } else {
          try {
            mutation.mutate(
              {
                widgetId: Number(widgetId),
                widgetType: val.widgetType,
                widgetDescription: val.widgetDescription,
                widgetTitle:
                  widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                  widgetCategory === 'IMAGE CAROUSEL' ||
                  widgetCategory === 'GRID THUMBNAIL' ||
                  widgetCategory === 'TICKET' ||
                  widgetCategory === 'VIDEO'
                    ? val.widgetTitle
                    : '',
                view: val.view,
                ctaButton: val.ctaButton,
                linkUrl: val.linkUrl,
                listImages: images,
                duration: Number(val.duration),
                validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
                validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm'),
                show: additionalDatas,
                isActive: toString(val.isActive) === 'true',
                mealTime: val?.mealTime !== null || val?.mealTime !== '' ? toString(dataMeal) : '',
                backgroundImage: linkImageBackground?.data?.data?.link
                  ? linkImageBackground?.data?.data?.link
                  : val.backgroundImage ?? '',
                customerGroup: customerGroupValue?.some((e: any) => e?.groupName === 'Select All' || e === 'Select All')
                  ? ['ALL']
                  : customerGroupValue.map((e: any) => e?.id || e) ?? [],
                excludeCustomerGroup: val?.excludeCustomerGroup,
                isSortPreference: sortPreferences ?? false,
                dineInMode: isDineInMode,
                splashImage: linkImageSplashScreen?.data?.data?.link
                  ? linkImageSplashScreen?.data?.data?.link
                  : val.splashImage ?? '',
                popupImage: linkImagePopUp?.data?.data?.link ? linkImagePopUp?.data?.data?.link : val.popupImage ?? '',
                smallBannerImage: linkImageSmallBanner?.data?.data?.link
                  ? linkImageSmallBanner?.data?.data?.link
                  : val.smallBannerImage ?? '',
                limitShowPopup: Number(val.limitShowPopup)
              },
              {
                //set  success this event
                onSuccess(data) {
                  if (data) {
                    refetchDetail()
                    router.push(`/widget`)
                    reset({
                      widgetType: '',
                      widgetDescription: '',
                      view: 'DEFAULT_VIEW',
                      validFrom: '',
                      validTo: '',
                      isActive: null,
                      ctaButton: '',
                      linkUrl: '',
                      listImages: [],
                      duration: null,
                      backgroundImage: '',
                      mealTime: '',
                      customerGroup: '',
                      widgetTitle: '',
                      isSortPreference: false
                    })
                    setAdditionalDatas([
                      {
                        screen: '',
                        position: 0,
                        brandId: null,
                        eventId: null
                      }
                    ])
                    //set notif success and middleware listen this event
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Update Widget'
                      })
                    )
                  }
                },
                onError(err: any) {
                  console.log('<<err', err)
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'error',
                      msg: err?.response?.data?.message ?? 'Error Update Widget'
                    })
                  )
                }
              }
            )
          } catch (error: any) {
            console.log('<<error', error)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: error?.response?.data?.message ?? 'Error Update Widget'
              })
            )
          }
        }
      }
    },
    [
      additionalImageSplash,
      openModalAdd,
      openModalEditPref,
      linkImageSplashScreen,
      linkImagePopUp,
      linkImageSmallBanner,
      dispatch,
      mutation,
      widgetId,
      widgetCategory,
      additionalDatas,
      linkImageBackground?.data?.data?.link,
      customerGroupValue,
      sortPreferences,
      isDineInMode,
      refetchDetail,
      router,
      reset
    ]
  )

  const addAdditionalDatas = useCallback(() => {
    setAdditionalDatas([
      ...additionalDatas,
      {
        screen: '',
        position: 0,
        brandId: null,
        eventId: null
      }
    ])
  }, [additionalDatas])

  const removeAdditionalData = useCallback(
    (index: number) => {
      const fields = [...additionalDatas]
      fields.splice(index, 1)
      setAdditionalDatas(fields)
    },
    [additionalDatas]
  )

  const addAdditionalSplash = useCallback(() => {
    setAdditionalImageSplash([
      ...additionalImageSplash,
      {
        linkUrlImage: null
      }
    ])
  }, [additionalImageSplash])

  const removeAdditionalSplash = useCallback(
    (index: number) => {
      const fields = [...additionalImageSplash]
      fields.splice(index, 1)
      setAdditionalImageSplash(fields)
    },
    [additionalImageSplash]
  )

  const handleChange = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.value, ['position']: 0, brandId: null, eventId: null }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
      if (from === 'screen' && value?.value === 'DELIVERY') {
        setPagePosition('delivery')
      }
      if (from === 'screen' && value?.value === 'HOME_SCREEN') {
        setPagePosition('home')
      }
      if (from === 'screen' && value?.value === 'EXPLORE') {
        setPagePosition('explore')
      }
      if (from === 'screen' && value?.value === 'PICKUP') {
        setPagePosition('pickup')
      }
      if (from === 'screen' && value?.value === 'RESERVATION') {
        setPagePosition('reservation')
      }
    },
    [additionalDatas]
  )

  const handleChangePosition = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const handleChangeImage = useCallback(
    (index: number, image: any) => {
      const newAdditionalDatas = additionalImageSplash.map((item, i) => {
        if (index === i) {
          return { ...item, linkUrlImage: image?.data?.data?.link ? image?.data?.data?.link : image }
        }
        return item
      })
      setAdditionalImageSplash(newAdditionalDatas)
    },
    [additionalImageSplash]
  )

  const handleChangeBrand = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.brandId }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const handleChangeEvent = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.id }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      let newDataPreferences = [...new Set(val.preferenceItems)]
      let newDataCategory = [...new Set(val.categoryGenerals)]
      let newDataCategoryGroup = [...new Set(val.categoryGroups)]
      let newDataCategoryOutlet = [...new Set(val.categoryOutlets)]
      try {
        mutationPreferences.mutate(
          {
            ...val,
            widgetId: Number(widgetId),
            preferenceItems: newDataPreferences,
            categoryGenerals: newDataCategory,
            categoryGroups: newDataCategoryGroup,
            categoryOutlets: newDataCategoryOutlet,
            maximalItem: widgetCategory !== 'MAIN BANNER' ? Number(val.maximalItem) : 5
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                refetchListPref()
                setTimeout(() => {
                  refetchDetailPref()
                }, 100)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Preferences Widget'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Add Preferences Widget'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Add Preferences Widget'
          })
        )
      }
      setViewType('PREFERENCE_VIEW')
    },
    [
      dispatch,
      mutationPreferences,
      toggleModalAdd,
      widgetId,
      setViewType,
      refetchDetailPref,
      refetchListPref,
      widgetCategory
    ]
  )

  const onSubmitFormDataUpdatePreferences = useCallback(
    (val: IFormValuesUpdatePreferences) => {
      let newDataPreferences = [...new Set(val.preferenceItems)]
      let newDataCategory = [...new Set(val.categoryGenerals)]
      let newDataCategoryGroup = [...new Set(val.categoryGroups)]
      let newDataCategoryOutlet = [...new Set(val.categoryOutlets)]
      try {
        mutationUpdateWidgetPreferences.mutate(
          {
            widgetId: Number(widgetId),
            preferenceItems: newDataPreferences,
            categoryGenerals: newDataCategory,
            categoryGroups: newDataCategoryGroup,
            categoryOutlets: newDataCategoryOutlet,
            maximalItem: widgetCategory !== 'MAIN BANNER' ? Number(val.maximalItem) : 5,
            widgetPreferenceId: dataListPreferences?.data?.[0]?.widgetPreferenceId
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEditPref()
                refetchListPref()
                setTimeout(() => {
                  refetchDetailPref()
                }, 100)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Preferences Widget'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<error', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Edit Preferences Widget'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Edit Preferences Widget'
          })
        )
      }
      setViewType('PREFERENCE_VIEW')
    },
    [
      dispatch,
      refetchListPref,
      refetchDetailPref,
      dataListPreferences,
      mutationUpdateWidgetPreferences,
      toggleModalEditPref,
      widgetId,
      setViewType,
      widgetCategory
    ]
  )

  const onSubmitFormDataAddItem = useCallback(
    (val: IFormValuesItem) => {
      if (widgetCategory === 'LISTING CATEGORY') {
        var varId = []
        for (let key in val.name) {
          varId.push(1)
        }
      } else if (widgetCategory === 'LISTING BRAND') {
        var varId = []
        for (let key2 in val.name) {
          varId.push(toString(val.name[key2].brandId))
        }
        var varName = []
        for (let key3 in val.name) {
          varName.push(val.name[key3].brandName)
        }
      } else if (widgetCategory === 'VIDEO' || widgetCategory === 'PROMO / EVENT' || widgetCategory === 'PROMO EVENT') {
        var varId = []
        varId.push(1)
        var varName = [val.name]
      } else {
        var varId = []
        for (let key4 in val.name) {
          varId.push(toString(val.name[key4].productId))
        }
        var varName = []
        for (let key5 in val.name) {
          varName.push(val.name[key5].productName)
        }
      }
      if (widgetCategory === 'VIDEO') {
        var urlImagesSubmit = linkImageThumbnail?.data?.data?.link
          ? linkImageThumbnail?.data?.data?.link
          : val.urlImage ?? ''
      } else {
        var urlImagesSubmit = linkImage?.data?.data?.link ? linkImage?.data?.data?.link : val.urlImage ?? ''
      }
      if (moment(val?.validTo).format('YYYY-MM-DD HH:mm') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm')) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Valid to cannot be less than the valid from date'
          })
        )
      } else {
        try {
          mutationAddDetail.mutate(
            {
              itemId: widgetCategory === 'TICKET' ? [val.itemId] : varId,
              widgetId: Number(widgetId),
              name:
                widgetCategory === 'LISTING CATEGORY' ? val.name : widgetCategory === 'TICKET' ? [val.name] : varName,
              urlImage: urlImagesSubmit ?? '',
              description: val?.description ?? '',
              readMoreDesc: val?.readMoreDesc ?? '',
              readMoreTitle: val?.readMoreTitle ?? '',
              lineUpName: val.lineUpName ?? '',
              urlVideo: linkVideo?.data?.data?.link ? linkVideo?.data?.data?.link : '',
              linkUrl: val.linkUrl ?? '',
              customerGroup: customerGroupValueItem?.some(
                (e: any) => e?.groupName === 'Select All' || e === 'Select All'
              )
                ? []
                : customerGroupValueItem.map((e: any) => e?.id || e) ?? [],
              position: val.position ?? '',
              contentId: val.contentId ?? '',
              ctaButton: val.ctaButton ?? '',
              brandsId: val.brandsId ?? [],
              brandsName: val.brandsName ?? [],
              validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
              validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm')
            },
            {
              onSuccess(data) {
                if (data) {
                  if (openModalAddItemBrand === true) {
                    toggleModalAddItemBrand()
                  } else if (openModalAddItemBanner === true) {
                    toggleModalAddItemBanner()
                  } else if (openModalAddItemIC) {
                    toggleModalAddItemIC()
                  } else if (openModalAddItemCategory === true) {
                    toggleModalAddItemCategory()
                  } else if (openModalAddItemPopUp === true) {
                    toggleModalAddItemPopUp()
                  } else if (openModalAddItemVideo === true) {
                    toggleModalAddItemVideo()
                  } else if (openModalAddItemFS === true) {
                    toggleModalAddItemFS()
                  } else if (openModalAddItemTicket === true) {
                    toggleModalAddItemTicket()
                  }
                  setCustomerGroupValueItem([])
                  refetch()
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Item'
                    })
                  )
                }
              },
              onError(err: any) {
                console.log('<<error', err)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'error',
                    msg: err?.response?.data?.message ?? 'Error Add Item'
                  })
                )
              }
            }
          )
        } catch (error: any) {
          console.log('<<error', error)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: error?.response?.data?.message ?? 'Error Add Item'
            })
          )
        }
      }
    },
    [
      refetch,
      dispatch,
      customerGroupValueItem,
      mutationAddDetail,
      openModalAddItemTicket,
      toggleModalAddItemTicket,
      toggleModalAddItemBrand,
      widgetId,
      linkImageThumbnail,
      openModalAddItemBrand,
      openModalAddItemCategory,
      openModalAddItemBanner,
      openModalAddItemIC,
      openModalAddItemPopUp,
      toggleModalAddItemBanner,
      toggleModalAddItemCategory,
      toggleModalAddItemIC,
      toggleModalAddItemPopUp,
      widgetCategory,
      linkImage,
      openModalAddItemVideo,
      toggleModalAddItemVideo,
      toggleModalAddItemFS,
      openModalAddItemFS,
      linkVideo
    ]
  )

  const onSubmitFormDataUpdateItem = useCallback(
    (val: IFormValuesUpdate) => {
      if (widgetCategory === 'LISTING BRAND') {
        var varBrand = listBrand?.data?.find((x: any) => x?.brandName === val?.name)
        var varId = varBrand.brandId
        var varName = varBrand.brandName
      } else if (
        widgetCategory === 'LISTING CATEGORY' ||
        widgetCategory === 'VIDEO' ||
        widgetCategory === 'PROMO / EVENT' ||
        widgetCategory === 'PROMO EVENT'
      ) {
        var varName = val.name
      } else if (widgetCategory !== 'TICKET') {
        var varProduct = dataListProduct?.data?.find((x: any) => x?.productName === val?.name)
        var varId = val?.itemId
        var varName = varProduct.productName
      }
      if (widgetCategory === 'VIDEO') {
        var urlImagesSubmit = linkImageThumbnailEdit?.data?.data?.link
          ? linkImageThumbnailEdit?.data?.data?.link
          : val.urlImage ?? ''
      } else {
        var urlImagesSubmit = linkImageEdit?.data?.data?.link ? linkImageEdit?.data?.data?.link : linkImageEdit ?? ''
      }
      if (moment(val?.validTo).format('YYYY-MM-DD HH:mm') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm')) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Valid to cannot be less than the valid from date'
          })
        )
      } else {
        try {
          mutationUpdateDetail.mutate(
            {
              itemId:
                widgetCategory === 'LISTING CATEGORY' ||
                widgetCategory === 'VIDEO' ||
                widgetCategory === 'PROMO EVENT' ||
                widgetCategory === 'PROMO / EVENT'
                  ? 1
                  : widgetCategory === 'TICKET'
                  ? val.itemId
                  : toString(varId),
              widgetId: Number(widgetId),
              contentId: val.contentId ?? '',
              lineUpName: val.lineUpName,
              readMoreDesc: val?.readMoreDesc ?? '',
              readMoreTitle: val?.readMoreTitle ?? '',
              widgetDetailId: Number(dataSelected?.widgetDetailId),
              name: widgetCategory === 'LISTING CATEGORY' ? val.name : widgetCategory === 'TICKET' ? val.name : varName,
              urlImage: urlImagesSubmit ?? '',
              urlVideo: linkVideoEdit?.data?.data?.link ? linkVideoEdit?.data?.data?.link : linkVideoEdit ?? '',
              linkUrl: val.linkUrl ?? '',
              ctaButton: val.ctaButton ?? '',
              description: val?.description ?? '',
              customerGroup: customerGroupValueUpdateItem?.some(
                (e: any) => e?.groupName === 'Select All' || e === 'Select All'
              )
                ? []
                : customerGroupValueUpdateItem.map((e: any) => e?.id || e) ?? [],
              brandsId: val.brandsId ?? [],
              brandsName: val.brandsName ?? [],
              position: val.position ?? '',
              validFrom: moment(val.validFrom).format('YYYY-MM-DD HH:mm'),
              validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm')
            },
            {
              onSuccess(data) {
                if (data) {
                  toggleModalEdit()
                  refetch()
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update Item'
                    })
                  )
                }
              },
              onError(err: any) {
                console.log('<<error', err)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'error',
                    msg: err?.response?.data?.message ?? 'Error Update Item'
                  })
                )
              }
            }
          )
        } catch (error: any) {
          console.log('<<error', error)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: error?.response?.data?.message ?? 'Error Update Item'
            })
          )
        }
      }
    },
    [
      dispatch,
      mutationUpdateDetail,
      customerGroupValueUpdateItem,
      toggleModalEdit,
      widgetId,
      refetch,
      dataListProduct,
      linkImageThumbnailEdit,
      listBrand,
      widgetCategory,
      dataSelected,
      linkImageEdit,
      linkVideoEdit
    ]
  )

  const RenderForm1 = useMemo(() => {
    if (
      !dataDetailWidget?.data ||
      !dataOptions ||
      !listType?.data ||
      !listCustomerGroup ||
      !dataListMealTime?.data ||
      !listEvent?.data ||
      !listBrand?.data
    ) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Card>
          <CardHeader title={dataDetailWidget?.data?.widgetType} titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    {(widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                      widgetCategory === 'IMAGE CAROUSEL' ||
                      widgetCategory === 'GRID THUMBNAIL' ||
                      widgetCategory === 'TICKET' ||
                      widgetCategory === 'VIDEO') && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Widget Title'
                          fullWidth
                          placeholder='Enter Widget Title'
                          {...register('widgetTitle', {
                            required:
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'TICKET' ||
                              widgetCategory === 'VIDEO'
                          })}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          error={get(errors, 'widgetTitle.message', '') === '' ? false : true}
                        />
                        {errors.widgetTitle && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetTitle.message}</FormHelperText>
                        )}
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Widget Description'
                        fullWidth
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        placeholder='Enter Widget Description'
                        {...register('widgetDescription', {
                          required: 'This is required'
                        })}
                        color='error'
                        InputLabelProps={{ shrink: true }}
                        error={get(errors, 'widgetDescription.message', '') === '' ? false : true}
                      />
                      {errors.widgetDescription && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetDescription.message}</FormHelperText>
                      )}
                    </Grid>
                    {(widgetCategory === 'MAIN BANNER' ||
                      widgetCategory === 'IMAGE CAROUSEL' ||
                      widgetCategory === 'LANDING PAGE' ||
                      widgetCategory === 'GRID THUMBNAIL' ||
                      widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND') && (
                      <Grid item xs={12}>
                        <Box className='demo-space-x' sx={{ display: 'flex' }}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={
                              (widgetCategory === 'MAIN BANNER'
                                ? dataOptions
                                    ?.filter((e: any) => e?.value !== 'TOP_PLU')
                                    ?.filter((e: any) => e?.value !== 'EVENT')
                                    ?.filter((e: any) => e?.value !== 'PREFERENCE_PROMO')
                                : widgetCategory === 'IMAGE CAROUSEL' ||
                                  widgetCategory === 'GRID THUMBNAIL' ||
                                  widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND'
                                ? dataOptions
                                : dataOptions?.filter((e: any) => e?.value !== 'EVENT')) || []
                            }
                            fullWidth
                            value={
                              watchState?.view ? dataOptions?.find((e: any) => e?.value === watchState?.view) : null
                            }
                            defaultValue={
                              dataOptions &&
                              dataOptions[
                                dataOptions?.findIndex((x: any) => x?.value === dataDetailWidget?.data?.view) ?? 0
                              ]
                            }
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            getOptionLabel={(options: any) => options.label}
                            {...register('view', {
                              required:
                                (widgetCategory === 'MAIN BANNER' ||
                                  widgetCategory === 'IMAGE CAROUSEL' ||
                                  widgetCategory === 'GRID THUMBNAIL' ||
                                  widgetCategory === 'LANDING PAGE' ||
                                  widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND') &&
                                'This is required.'
                            })}
                            onChange={(event, value) => {
                              setValue('view', value?.value), setViewType(value?.value ?? '')
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Choose View Type'
                                size='small'
                                label='View Type'
                                color='error'
                                InputLabelProps={{ shrink: true }}
                              />
                            )}
                          />
                          {viewType === 'PREFERENCE_VIEW' && (
                            <Button
                              size='small'
                              variant='contained'
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              sx={{ height: '5vh', width: '20vw' }}
                              onClick={
                                dataListPreferences?.data && dataListPreferences?.data?.length < 1
                                  ? toggleModalAdd
                                  : toggleModalEditPref
                              }
                            >
                              Set Preferences
                            </Button>
                          )}
                        </Box>
                      </Grid>
                    )}
                    {widgetCategory === 'LISTING CATEGORY' && (
                      <Grid item xs={12}>
                        <Box className='demo-space-x' sx={{ display: 'flex' }}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={[]}
                            fullWidth
                            defaultValue={'Default View'}
                            disabled
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Choose View Type'
                                sx={style}
                                size='small'
                                label='View Type'
                                color='error'
                                InputLabelProps={{ shrink: true }}
                              />
                            )}
                          />
                          <FormControlLabel
                            control={
                              <Checkbox
                                onChange={() => {
                                  setSortPreferences(!sortPreferences)
                                }}
                                disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                sx={style}
                                checked={sortPreferences}
                              />
                            }
                            label='Sort by Preference'
                          />
                        </Box>
                      </Grid>
                    )}
                    <Grid item sm={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={listType?.data || []}
                        fullWidth
                        defaultValue={
                          listType?.data &&
                          listType?.data[
                            listType?.data?.findIndex((x: any) => x === dataDetailWidget?.data?.widgetType) ?? 0
                          ]
                        }
                        onChange={(event, value) => {
                          setAdditionalDatas([{}])
                          setWidgetCategory(value?.toUpperCase())
                          setValue('view', '')
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('widgetType', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Widget Category'
                            size='small'
                            label='Widget Category'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                            error={get(errors, 'widgetType.message', '') === '' ? false : true}
                          />
                        )}
                      />
                      {errors.widgetType && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetType.message}</FormHelperText>
                      )}
                    </Grid>
                    {widgetCategory === 'SPLASH SCREEN' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Duration'
                          fullWidth
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position='end'>
                                <Typography
                                  sx={{
                                    color: '#9ea0ab',
                                    marginRight: 3
                                  }}
                                >
                                  Second
                                </Typography>
                              </InputAdornment>
                            )
                          }}
                          placeholder='Enter Duration'
                          {...register('duration', {
                            required: 'This is required'
                          })}
                          color='error'
                          error={get(errors, 'duration.message', '') === '' ? false : true}
                        />
                        {errors.duration && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.duration.message}</FormHelperText>
                        )}
                      </Grid>
                    )}
                    {widgetCategory === 'POP UP BANNER' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Show Per Day'
                          fullWidth
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                          placeholder='Enter Show Per Day'
                          {...register('limitShowPopup', {
                            required: 'This is required'
                          })}
                          color='error'
                          error={get(errors, 'limitShowPopup.message', '') === '' ? false : true}
                        />
                        {errors.limitShowPopup && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.limitShowPopup.message}</FormHelperText>
                        )}
                      </Grid>
                    )}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        value={moment(validFromPage).format('YYYY-MM-DDTHH:mm')}
                        id='datetime-local'
                        label='Valid From'
                        type='datetime-local'
                        size='small'
                        fullWidth
                        {...register('validFrom', {
                          required: 'This is required.'
                        })}
                        onChange={(e: any) => {
                          setValue('validFrom', e.target.value)
                          setValidFromPage(e.target.value)
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validFrom.message', '') === '' ? false : true}
                      />
                      {errors.validFrom && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.validFrom.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        value={moment(validToPage).format('YYYY-MM-DDTHH:mm')}
                        {...register('validTo', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        inputProps={{ min: moment(validFromPage).format('YYYY-MM-DD') }}
                        onChange={(e: any) => {
                          setValue('validTo', e.target.value)
                          setValidToPage(e.target.value)
                        }}
                        label='Valid To'
                        type='datetime-local'
                        size='small'
                        fullWidth
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validTo.message', '') === '' ? false : true}
                      />
                      {errors.validTo && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.validTo.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        id='combo-box-demo'
                        options={listCustomerGroup || []}
                        value={customerGroupValue}
                        onChange={(e, values) => onChangeCustomerGroup(values)}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return [{ groupName: 'Select All' }, ...filtered]
                        }}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.id}>
                              {option.groupName}
                            </li>
                          )
                        }}
                        getOptionLabel={(options: any) => options.groupName || options}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('customerGroup', {})}
                            className='form-control'
                            placeholder='Enter Customer Group'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Customer Group'
                            color='error'
                            error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disablePortal
                        multiple
                        id='combo-box-demo'
                        options={listCustomerGroup || []}
                        onChange={(_, values) => {
                          setValue('excludeCustomerGroup', values?.map((e: any) => e?.id) ?? []),
                            setExCustomerGroupValue(values?.map((e: any) => e))
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.id}>
                              {option.groupName}
                            </li>
                          )
                        }}
                        getOptionLabel={(options: any) => options.groupName || options}
                        fullWidth
                        value={exCustomerGroupValue}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Exclude Customer Group'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Exclude Customer Group'
                            color='error'
                            error={get(errors, 'excludeCustomerGroup.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    {(widgetCategory === 'MAIN BANNER' ||
                      widgetCategory === 'IMAGE CAROUSEL' ||
                      widgetCategory === 'GRID THUMBNAIL' ||
                      widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                      widgetCategory === 'LISTING CATEGORY') && (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={dataListMealTime?.data || []}
                          defaultValue={dataDetailWidget?.data?.mealTime}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          fullWidth
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('mealTime', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              InputLabelProps={{ shrink: true }}
                              placeholder='Choose Meal Time'
                              size='small'
                              color='error'
                              label='Meal Time'
                              error={get(errors, 'mealTime.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.mealTime && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.mealTime.message}</FormHelperText>
                        )}
                      </Grid>
                    )}
                    {widgetCategory === 'TICKET' && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='CTA Button Name'
                            fullWidth
                            defaultValue={dataDetailWidget?.data?.ctaButton}
                            placeholder='Enter CTA Button Name'
                            {...register('ctaButton', {
                              required: 'This is required'
                            })}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            color='error'
                            error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                          />
                          {errors.ctaButton && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.ctaButton.message}</FormHelperText>
                          )}
                        </Grid>
                      </>
                    )}
                    {(widgetCategory === 'SMALL BANNER' || widgetCategory === 'POP UP BANNER') && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Link URL'
                            fullWidth
                            defaultValue={dataDetailWidget?.data?.linkUrl}
                            placeholder='Enter Link URL'
                            {...register('linkUrl', {})}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            color='error'
                            error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                          />
                          {errors.linkUrl && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                          )}
                        </Grid>
                      </>
                    )}
                    {(widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' || widgetCategory === 'TICKET') && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Image Background</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageBackground}
                          linkImage={linkImageBackground}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                    )}
                    {widgetCategory === 'SPLASH SCREEN' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Link URL / Event Id'
                          fullWidth
                          defaultValue={dataDetailWidget?.data?.linkUrl}
                          placeholder='Enter Link URL / Event Id'
                          {...register('linkUrl', {})}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          color='error'
                          error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                        />
                        {errors.linkUrl && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                        )}
                      </Grid>
                    )}
                    {widgetCategory === 'SPLASH SCREEN' && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Splash Image</Typography>
                        <Dropzone setLinkImage={setLinkImageSplashScreen} linkImage={linkImageSplashScreen} />
                      </Grid>
                    )}
                    {widgetCategory === 'POP UP BANNER' && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Pop Up Banner</Typography>
                        <Dropzone setLinkImage={setLinkImagePopUp} linkImage={linkImagePopUp} />
                      </Grid>
                    )}
                    {widgetCategory === 'SMALL BANNER' && (
                      <Grid item xs={12}>
                        <Typography variant='body1'>Small Banner Image</Typography>
                        <Dropzone setLinkImage={setLinkImageSmallBanner} linkImage={linkImageSmallBanner} />
                      </Grid>
                    )}
                    {widgetCategory === 'SPLASH SCREEN' && (
                      <Grid item xs={12}>
                        {additionalImageSplash?.map((field: any, index: any) => (
                          <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                            <Grid item xs={12} sm={10}>
                              <Typography variant='body1'>{`Image ${index + 1}`}</Typography>
                              <Dropzone
                                setLinkImage={(linkUrlImage: any) => {
                                  handleChangeImage(index, linkUrlImage)
                                }}
                                linkImage={field.linkUrlImage}
                              />
                            </Grid>
                            <Grid
                              item
                              xs={12}
                              sm={2}
                              style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                            >
                              <Box className='demo-space-x'>
                                {additionalImageSplash &&
                                  additionalImageSplash?.length > 1 &&
                                  ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                                    <ImgStyled
                                      sx={{ mr: 1 }}
                                      src={'/images/icon/icon-remove-group.png'}
                                      alt='Icon Remove'
                                      onClick={() => removeAdditionalSplash(index)}
                                    />
                                  )}
                                {additionalImageSplash?.length - 1 === index && (
                                  <ImgStyled
                                    src={'/images/icon/icon-add-group.png'}
                                    alt='Icon Add'
                                    onClick={addAdditionalSplash}
                                  />
                                )}
                              </Box>
                            </Grid>
                          </Grid>
                        ))}
                      </Grid>
                    )}
                    {widgetCategory === 'SPLASH SCREEN' && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='CTA Last Image'
                            fullWidth
                            defaultValue={dataDetailWidget?.data?.ctaButton}
                            placeholder='Enter CTA Last Image'
                            {...register('ctaButton', {})}
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                            color='error'
                            error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                          />
                          {errors.ctaButton && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.ctaButton.message}</FormHelperText>
                          )}
                        </Grid>
                      </>
                    )}
                    <Grid item xs={12}>
                      {additionalDatas?.map((field: any, index: any) => (
                        <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                          <Grid
                            item
                            xs={12}
                            sm={
                              widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'TICKET' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT' ||
                              (widgetCategory === 'SMALL BANNER' && field?.screen === 'DELIVERY') ||
                              (widgetCategory === 'SMALL BANNER' && field?.screen === 'HOME_SCREEN') ||
                              (widgetCategory === 'SMALL BANNER' && field?.screen === 'RESERVATION') ||
                              (widgetCategory === 'SMALL BANNER' && field?.screen === 'PICKUP')
                                ? 6
                                : 10
                            }
                          >
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={
                                widgetCategory === 'SPLASH SCREEN'
                                  ? additionalDatas[0]?.screen === ''
                                    ? dataOptionsSplashScreen
                                    : dataOptionsSplashScreen?.filter(
                                        (ad: any) => additionalDatas?.every((fd: any) => fd.screen !== ad.value)
                                      ) || []
                                  : widgetCategory === 'POP UP BANNER'
                                  ? additionalDatas[0]?.screen === ''
                                    ? dataOptionsPopUp
                                    : dataOptionsPopUp?.filter(
                                        (ad: any) => additionalDatas?.every((fd: any) => fd.screen !== ad.value)
                                      ) || []
                                  : widgetCategory === 'SMALL BANNER'
                                  ? additionalDatas[0]?.screen === ''
                                    ? dataOptionsSmallBanner
                                    : dataOptionsSmallBanner?.filter((ad: any) =>
                                        additionalDatas.every((fd: any) => fd.screen !== ad.value)
                                      ) || []
                                  : additionalDatas[0]?.screen === ''
                                  ? dataOptionsScreen
                                  : dataOptionsScreen?.filter(
                                      (ad: any) => additionalDatas?.every((fd: any) => fd.screen !== ad.value)
                                    ) || []
                              }
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              sx={style}
                              onChange={(_e, value) => handleChange(_e, value, index, 'screen')}
                              fullWidth
                              value={toPascalCase(field?.screen)}
                              filterOptions={options => options}
                              renderInput={(params: any) => (
                                <TextField
                                  {...params}
                                  className='form-control'
                                  placeholder='Choose Show On'
                                  required
                                  size='small'
                                  label='Show On'
                                  id='outlined-search'
                                  color='error'
                                />
                              )}
                            />
                          </Grid>
                          {field?.screen === 'DELIVERY' &&
                            (widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'SMALL BANNER' ||
                              widgetCategory === 'TICKET' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={positionDelivery || []}
                                  fullWidth
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                  sx={style}
                                  onChange={(_e, value) => {
                                    handleChangePosition(_e, value, index, 'position')
                                  }}
                                  value={field?.position}
                                  filterOptions={options => options}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Position Delivery'
                                      size='small'
                                      color='error'
                                      label='Position Delivery'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          {field?.screen === 'HOME_SCREEN' &&
                            (widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'TICKET' ||
                              widgetCategory === 'SMALL BANNER' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={positionHome || []}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                  sx={style}
                                  fullWidth
                                  onChange={(_e, value) => {
                                    handleChangePosition(_e, value, index, 'position')
                                  }}
                                  value={field?.position}
                                  filterOptions={options => options}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Position Home'
                                      size='small'
                                      color='error'
                                      label='Position Home'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          {field?.screen === 'EXPLORE' &&
                            (widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'TICKET' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={positionExplore || []}
                                  onChange={(_e, value) => {
                                    handleChangePosition(_e, value, index, 'position')
                                  }}
                                  value={field?.position}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                  sx={style}
                                  fullWidth
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Position Explore'
                                      size='small'
                                      color='error'
                                      label='Position Explore'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          {field?.screen === 'PICKUP' &&
                            (widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'SMALL BANNER' ||
                              widgetCategory === 'TICKET' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='cozmbo-box-demo'
                                  options={positionPickup || []}
                                  onChange={(_e, value) => {
                                    handleChangePosition(_e, value, index, 'position')
                                  }}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                  sx={style}
                                  fullWidth
                                  value={field?.position}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Position Pickup'
                                      size='small'
                                      color='error'
                                      label='Position Pickup'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          {field?.screen === 'RESERVATION' &&
                            (widgetCategory === 'IMAGE CAROUSEL' ||
                              widgetCategory === 'GRID THUMBNAIL' ||
                              widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                              widgetCategory === 'LISTING CATEGORY' ||
                              widgetCategory === 'MAIN BANNER' ||
                              widgetCategory === 'LISTING BRAND' ||
                              widgetCategory === 'PROMO / EVENT' ||
                              widgetCategory === 'PROMO EVENT' ||
                              widgetCategory === 'VIDEO' ||
                              widgetCategory === 'SMALL BANNER' ||
                              widgetCategory === 'TICKET' ||
                              field?.screen === 'BRAND' ||
                              field?.screen === 'EVENT') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={positionReservation || []}
                                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                                  sx={style}
                                  fullWidth
                                  onChange={(_e, value) => {
                                    handleChangePosition(_e, value, index, 'position')
                                  }}
                                  value={field?.position}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Position Reservation'
                                      size='small'
                                      color='error'
                                      label='Position Reservation'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          {field?.screen === 'BRAND' && widgetCategory === 'POP UP BANNER' && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={listBrand?.data || []}
                                onChange={(_e, value) => {
                                  handleChangeBrand(_e, value, index, 'brandId')
                                }}
                                fullWidth
                                defaultValue={listBrand?.data?.find(
                                  (_e: { brandId: number }) => field?.brandId === _e?.brandId
                                )}
                                getOptionLabel={(options: any) => options.brandName}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Brand'
                                    size='small'
                                    color='error'
                                    label='Brand'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                          {field?.screen === 'EVENT' &&
                            (widgetCategory === 'POP UP BANNER' || widgetCategory === 'SMALL BANNER') && (
                              <Grid item xs={12} sm={4}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={listEvent?.data || []}
                                  onChange={(_e, value) => {
                                    handleChangeEvent(_e, value, index, 'eventId')
                                  }}
                                  defaultValue={listEvent?.data?.find(
                                    (_e: { id: string }) => field?.eventId === _e?.id
                                  )}
                                  fullWidth
                                  getOptionLabel={(options: any) => options.name}
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Choose Event'
                                      size='small'
                                      color='error'
                                      label='Event'
                                    />
                                  )}
                                />
                              </Grid>
                            )}
                          <Grid item xs={12} sm={2}>
                            <Box className='demo-space-x'>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {additionalDatas &&
                                  additionalDatas?.length > 1 &&
                                  ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                                    <ImgStyled
                                      sx={{ mr: 1 }}
                                      src={'/images/icon/icon-remove-group.png'}
                                      alt='Icon Remove'
                                      onClick={() => removeAdditionalData(index)}
                                    />
                                  )}
                                {widgetCategory === 'POP UP BANNER'
                                  ? additionalDatas?.length - 1 === index &&
                                    dataOptionsPopUp?.length !== additionalDatas?.length && (
                                      <ImgStyled
                                        src={'/images/icon/icon-add-group.png'}
                                        alt='Icon Add'
                                        onClick={addAdditionalDatas}
                                      />
                                    )
                                  : widgetCategory === 'SPLASH SCREEN'
                                  ? additionalDatas?.length - 1 === index &&
                                    dataOptionsSplashScreen?.length !== additionalDatas?.length && (
                                      <ImgStyled
                                        src={'/images/icon/icon-add-group.png'}
                                        alt='Icon Add'
                                        onClick={addAdditionalDatas}
                                      />
                                    )
                                  : widgetCategory === 'SMALL BANNER'
                                  ? additionalDatas?.length - 1 === index &&
                                    dataOptionsSmallBanner?.length !== additionalDatas?.length && (
                                      <ImgStyled
                                        src={'/images/icon/icon-add-group.png'}
                                        alt='Icon Add'
                                        onClick={addAdditionalDatas}
                                      />
                                    )
                                  : additionalDatas?.length - 1 === index &&
                                    dataOptionsScreen?.length !== additionalDatas?.length && (
                                      <ImgStyled
                                        src={'/images/icon/icon-add-group.png'}
                                        alt='Icon Add'
                                        onClick={addAdditionalDatas}
                                      />
                                    )}
                              </Box>
                            </Box>
                          </Grid>
                        </Grid>
                      ))}
                    </Grid>
                    {((widgetCategory === 'IMAGE CAROUSEL' && viewType === 'PREFERENCE_VIEW') ||
                      (widgetCategory === 'GRID THUMBNAIL' && viewType === 'PREFERENCE_VIEW') ||
                      (widgetCategory === 'MAIN BANNER' && viewType === 'PREFERENCE_VIEW')) && (
                      <Grid item xs={12}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              onChange={() => {
                                setIsdineInMode(!isDineInMode)
                              }}
                              checked={isDineInMode}
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              sx={style}
                            />
                          }
                          label='Dine In Mode'
                        />
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <Typography variant='body2' sx={{ mt: 2 }}>
                        Status
                      </Typography>
                      <FormControl fullWidth>
                        <RadioGroup
                          aria-labelledby='demo-controlled-radio-buttons-group'
                          name='controlled-radio-buttons-group'
                          row
                          defaultValue={dataDetailWidget?.data?.isActive}
                        >
                          <FormControlLabel
                            value={true}
                            control={
                              <Radio
                                {...register('isActive', {})}
                                disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              />
                            }
                            label='Active'
                          />
                          <FormControlLabel
                            value={false}
                            control={
                              <Radio
                                {...register('isActive', {})}
                                disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              />
                            }
                            label='InActive'
                          />
                        </RadioGroup>
                      </FormControl>
                    </Grid>
                  </Grid>
                </DialogContent>
              </Grid>
              <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'left' }}>
                <Box className='demo-space-x'>
                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button
                      onClick={handleSubmit(onSubmit)}
                      disabled={mutation?.isLoading}
                      color='primary'
                      size='large'
                      variant='contained'
                    >
                      Save Changes
                    </Button>
                  )}
                  <Button
                    size='large'
                    disabled={mutation?.isLoading}
                    color='secondary'
                    variant='outlined'
                    onClick={() => {
                      reset({
                        widgetType: '',
                        widgetDescription: '',
                        view: 'DEFAULT_VIEW',
                        validFrom: '',
                        validTo: '',
                        isActive: null,
                        ctaButton: '',
                        linkUrl: '',
                        duration: null,
                        backgroundImage: '',
                        mealTime: '',
                        customerGroup: '',
                        widgetTitle: '',
                        isSortPreference: false
                      })
                      setAdditionalDatas([
                        {
                          screen: '',
                          position: 0,
                          brandId: null,
                          eventId: null
                        }
                      ])
                      router.push(`/widget`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </DialogActions>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    dataDetailWidget?.data,
    dataOptions,
    listType?.data,
    listCustomerGroup,
    dataListMealTime?.data,
    listEvent?.data,
    listBrand?.data,
    widgetCategory,
    register,
    ability,
    router,
    style,
    errors,
    watchState?.view,
    viewType,
    dataListPreferences?.data,
    toggleModalAdd,
    toggleModalEditPref,
    sortPreferences,
    validFromPage,
    validToPage,
    customerGroupValue,
    exCustomerGroupValue,
    linkImageBackground,
    linkImageSplashScreen,
    linkImagePopUp,
    linkImageSmallBanner,
    additionalImageSplash,
    additionalDatas,
    isDineInMode,
    handleSubmit,
    onSubmit,
    mutation?.isLoading,
    setValue,
    onChangeCustomerGroup,
    filter,
    addAdditionalSplash,
    handleChangeImage,
    removeAdditionalSplash,
    dataOptionsSplashScreen,
    dataOptionsPopUp,
    dataOptionsSmallBanner,
    dataOptionsScreen,
    positionDelivery,
    positionHome,
    positionExplore,
    positionPickup,
    positionReservation,
    addAdditionalDatas,
    handleChange,
    handleChangePosition,
    handleChangeBrand,
    handleChangeEvent,
    removeAdditionalData,
    reset
  ])

  const renderToolbar = useCallback(() => {
    if (widgetCategory === 'PROMO / EVENT' || widgetCategory === 'PROMO EVENT') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemFS}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'VIDEO') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemVideo}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (
      widgetCategory === 'IMAGE CAROUSEL' ||
      widgetCategory === 'GRID THUMBNAIL' ||
      widgetCategory === 'PICTURE SLIDER' ||
      widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND'
    ) {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemIC}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'LISTING CATEGORY') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemCategory}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'MAIN BANNER') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemBanner}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'POP UP MENU') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemPopUp}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'LISTING BRAND') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemBrand}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else if (widgetCategory === 'TICKET') {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItemTicket}>
              Add Item
            </Button>
          )}
        </Box>
      )
    } else {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button color='primary' variant='contained' onClick={toggleModalAddItem}>
              Add Item
            </Button>
          )}
        </Box>
      )
    }
  }, [
    toggleModalAddItem,
    toggleModalAddItemFS,
    widgetCategory,
    ability,
    router,
    toggleModalAddItemIC,
    toggleModalAddItemCategory,
    toggleModalAddItemBanner,
    toggleModalAddItemPopUp,
    toggleModalAddItemTicket,
    toggleModalAddItemBrand,
    refetch,
    toggleModalAddItemVideo
  ])

  const toggleModalEditDetails = useCallback(
    (data: IListWidgetDetail) => {
      setDataSelected(data)
      setWidgetDetailId(data.widgetDetailId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const toggleModalViewVideoDetails = useCallback(
    (data: IListWidgetDetail) => {
      setDataSelected(data)
      setLinkVideo(data?.urlVideo)
      toggleModalViewVideo()
    },
    [toggleModalViewVideo]
  )

  const toggleBundle = useCallback(
    (data: IListWidgetDetail) => {
      router.push(`/widget/bundle/${data?.widgetId}/${data?.widgetDetailId}`)
    },
    [router]
  )

  const toggleModalDeleteWidget = useCallback(
    (data: IListWidgetDetail) => {
      setDataSelectedDelete(data)
      setWidgetDetailIdDelete(data.widgetDetailId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          widgetDetailId: widgetDetailIdDelete
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Widget Item'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Delete Widget'
              })
            )
          }
        }
      )
    } catch (error: any) {
      console.log('<<error', error)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: error?.response?.data?.message ?? 'Error Delete Widget'
        })
      )
    }
  }, [dispatch, mutationDelete, toggleModalDelete, widgetDetailIdDelete, refetch])

  const RenderMainTable = useMemo(() => {
    if (!dataDetailWidget?.data) {
      return null
    }
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Items' />
          <MaterialReactTable
            columns={
              widgetCategory === 'LISTING BRAND'
                ? columnsItemBrand(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'MAIN BANNER'
                ? columnsItemBanner(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'LISTING CATEGORY'
                ? columnsCategory(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'PROMO / EVENT' || widgetCategory === 'PROMO / EVENT'
                ? columnsFlashSale(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' ||
                  widgetCategory === 'IMAGE CAROUSEL' ||
                  widgetCategory === 'GRID THUMBNAIL'
                ? columnsImage(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'VIDEO'
                ? columnsVideo(
                    toggleModalEditDetails,
                    toggleModalViewVideoDetails,
                    toggleModalDeleteWidget,
                    toggleBundle,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : widgetCategory === 'TICKET'
                ? columnsItemTicket(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
                : columns(
                    toggleModalEditDetails,
                    toggleModalDeleteWidget,
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  )
            }
            data={listItemWidget?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
            enableSorting={false}
            muiToolbarAlertBannerProps={
              listItemWidget?.data
                ? isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF',
                cursor: 'pointer'
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            enableRowSelection={false}
            enablePagination={false}
            enableColumnFilters={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={listItemWidget?.data ? listItemWidget?.data?.length : 0}
            state={{
              isLoading,
              showAlertBanner: listItemWidget?.data ? isError : undefined,
              showProgressBars: isFetching
            }}
          />
          <Grid item xs={12} md={6}>
            <ModalEdit
              openModal={openModalEdit}
              toggle={toggleModalEdit}
              data={dataSelected ?? dataDetailWidgetDetail?.data}
              widgetCategory={widgetCategory}
              optionsCustomerGroup={listCustomerGroup}
              customerGroupValue={customerGroupValueUpdateItem}
              setCustomerGroupValue={setCustomerGroupValueUpdateItem}
              optionsContent={dataDropdownContent}
              options={dataListProduct?.data}
              optionsBrand={listBrand?.data}
              optionsTicket={dataListTicket?.data}
              setLinkImage={setLinkImageEdit}
              linkImage={linkImageEdit}
              optionsCategory={dataListGroupCategory?.data}
              validFromPage={validFromPage}
              reservation={reservation}
              optionsReservation={dataListReservationBrand?.data}
              validToPage={validToPage}
              setLinkVideo={setLinkVideoEdit}
              fetchingSubmitEdit={fetchingSubmitEdit}
              linkVideo={linkVideoEdit}
              setLinkImageThumbnail={setLinkImageThumbnailEdit}
              linkImageThumbnail={linkImageThumbnailEdit}
              setFormData={(val: IFormValuesUpdate) => onSubmitFormDataUpdateItem(val)}
            />
            <ModalViewVideo
              openModal={openModalViewVideo}
              toggle={toggleModalViewVideo}
              linkVideo={dataSelected?.urlVideo ?? linkVideo}
            />
          </Grid>
          <ModalAddItem
            openModal={openModalAddItem}
            toggle={toggleModalAddItem}
            options={dataListProduct?.data}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            fetchingSubmit={fetchingSubmit}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemTicket
            openModal={openModalAddItemTicket}
            toggle={toggleModalAddItemTicket}
            options={dataListTicket?.data}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            fetchingSubmit={fetchingSubmit}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemIC
            openModal={openModalAddItemIC}
            toggle={toggleModalAddItemIC}
            fetchingSubmit={fetchingSubmit}
            options={dataListProduct?.data}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemCategory
            openModal={openModalAddItemCategory}
            toggle={toggleModalAddItemCategory}
            fetchingSubmit={fetchingSubmit}
            options={dataListGroupCategory?.data}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemBanner
            openModal={openModalAddItemBanner}
            toggle={toggleModalAddItemBanner}
            fetchingSubmit={fetchingSubmit}
            options={dataListProduct?.data}
            optionsCustomerGroup={listCustomerGroup}
            customerGroupValue={customerGroupValueItem}
            setCustomerGroupValue={setCustomerGroupValueItem}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemVideo
            openModal={openModalAddItemVideo}
            toggle={toggleModalAddItemVideo}
            options={dataListProduct?.data}
            fetchingSubmit={fetchingSubmit}
            optionsCustomerGroup={listCustomerGroup}
            customerGroupValue={customerGroupValueItem}
            setCustomerGroupValue={setCustomerGroupValueItem}
            setLinkVideo={setLinkVideo}
            setLinkImageThumbnail={setLinkImageThumbnail}
            linkImageThumbnail={linkImageThumbnail}
            linkVideo={linkVideo}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemFS
            openModal={openModalAddItemFS}
            toggle={toggleModalAddItemFS}
            options={dataListProduct?.data}
            fetchingSubmit={fetchingSubmit}
            optionsContent={dataDropdownContent}
            customerGroupValue={customerGroupValueItem}
            setCustomerGroupValue={setCustomerGroupValueItem}
            optionsCustomerGroup={listCustomerGroup}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            optionsBrand={listBrand?.data}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemPopUp
            openModal={openModalAddItemPopUp}
            toggle={toggleModalAddItemPopUp}
            options={dataListProduct?.data}
            setLinkImage={setLinkImage}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <ModalAddItemBrand
            openModal={openModalAddItemBrand}
            toggle={toggleModalAddItemBrand}
            fetchingSubmit={fetchingSubmit}
            options={listBrand?.data}
            setLinkImage={setLinkImage}
            reservation={reservation}
            optionsReservation={dataListReservationBrand?.data}
            linkImage={linkImage}
            validFromPage={validFromPage}
            validToPage={validToPage}
            setFormData={(val: IFormValuesItem) => onSubmitFormDataAddItem(val)}
          />
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    dataDetailWidget?.data,
    widgetCategory,
    toggleModalEditDetails,
    toggleModalDeleteWidget,
    ability,
    router.pathname,
    toggleModalViewVideoDetails,
    toggleBundle,
    listItemWidget?.data,
    isError,
    renderToolbar,
    isLoading,
    isFetching,
    openModalEdit,
    toggleModalEdit,
    dataSelected,
    dataDetailWidgetDetail?.data,
    listCustomerGroup,
    customerGroupValueUpdateItem,
    dataDropdownContent,
    dataListProduct?.data,
    listBrand?.data,
    dataListTicket?.data,
    linkImageEdit,
    dataListGroupCategory?.data,
    validFromPage,
    reservation,
    dataListReservationBrand?.data,
    validToPage,
    fetchingSubmitEdit,
    linkVideoEdit,
    linkImageThumbnailEdit,
    openModalViewVideo,
    toggleModalViewVideo,
    linkVideo,
    openModalAddItem,
    toggleModalAddItem,
    linkImage,
    fetchingSubmit,
    openModalAddItemTicket,
    toggleModalAddItemTicket,
    openModalAddItemIC,
    toggleModalAddItemIC,
    openModalAddItemCategory,
    toggleModalAddItemCategory,
    openModalAddItemBanner,
    toggleModalAddItemBanner,
    customerGroupValueItem,
    openModalAddItemVideo,
    toggleModalAddItemVideo,
    linkImageThumbnail,
    openModalAddItemFS,
    toggleModalAddItemFS,
    openModalAddItemPopUp,
    toggleModalAddItemPopUp,
    openModalAddItemBrand,
    toggleModalAddItemBrand,
    openModalDelete,
    toggleModalDelete,
    onDeleteData,
    onSubmitFormDataUpdateItem,
    onSubmitFormDataAddItem
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        {(widgetCategory === 'MAIN BANNER' && viewType === 'PREFERENCE_VIEW') ||
        (widgetCategory === 'MAIN BANNER' && viewType === 'PROMO_ITEM') ||
        (widgetCategory === 'MAIN BANNER' && viewType === 'REDEEM_ITEM') ||
        (widgetCategory === 'MAIN BANNER' && viewType === 'STORY_VIDEO') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'PREFERENCE_VIEW') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'Favorite') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'PROMO_ITEM') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'REDEEM_ITEM') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'STORY_VIDEO') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'PREFERENCE_PROMO') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'TOP_PLU') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'PREFERENCE_VIEW') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'Favorite') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'PROMO_ITEM') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'REDEEM_ITEM') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'STORY_VIDEO') ||
        (widgetCategory === 'GRID THUMBNAIL' && viewType === 'PREFERENCE_PROMO') ||
        (widgetCategory === 'IMAGE CAROUSEL' && viewType === 'TOP_PLU') ||
        (widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' && viewType === 'PREFERENCE_VIEW') ||
        (widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' && viewType === 'REDEEM_ITEM') ||
        (widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' && viewType === 'STORY_VIDEO') ||
        (widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' && viewType === 'PROMO_ITEM') ||
        (widgetCategory === 'IMAGE CAROUSEL WITH BACKGROUND' && viewType === 'TOP_PLU') ||
        widgetCategory === 'SPLASH SCREEN' ||
        viewType === 'EVENT' ||
        widgetCategory === 'VOUCHER' ||
        widgetCategory === 'MISSION' ||
        viewType === 'PREFERENCE_PROMO' ||
        widgetCategory === 'POP UP BANNER' ||
        widgetCategory === 'SMALL BANNER'
          ? null
          : RenderMainTable}
        <Grid>
          <ModalAdd
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            options={dataListWidgetPreferences?.data}
            optionsHierarkyCategoryGeneral={dataListHierarkiCategoryGeneral?.data}
            optionsMenuCategory={dataListMenuCategoryOutlet?.data?.data}
            optionsCategoryGroup={dataListGroupCategory?.data}
            categoryGroupsList={categoryGroupsList}
            fetchingSubmitData={fetchingSubmitData}
            setCategoryGroupsList={setCategoryGroupsList}
            widgetCategory={widgetCategory}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
          <ModalAddPreferences
            openModal={openModalAddPref}
            toggle={toggleModalAddPref}
            fetchingSubmitData={fetchingSubmitData}
            options={dataListWidgetPreferences?.data}
            optionsHierarkyCategoryGeneral={dataListHierarkiCategoryGeneral?.data}
            optionsMenuCategory={dataListMenuCategoryOutlet?.data?.data}
            optionsCategoryGroup={dataListGroupCategory?.data}
            categoryGroupsList={categoryGroupsList}
            setCategoryGroupsList={setCategoryGroupsList}
            widgetCategory={widgetCategory}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
          <ModalEditPreferences
            openModal={openModalEditPref}
            toggle={toggleModalEditPref}
            optionsCategoryGroup={dataListGroupCategory?.data}
            optionsHierarkyCategoryGeneral={dataListHierarkiCategoryGeneral?.data}
            optionsMenuCategory={dataListMenuCategoryOutlet?.data?.data}
            options={dataListWidgetPreferences?.data}
            categoryGroupsList={categoryGroupsList}
            fetchingSubmitDataUpdate={fetchingSubmitDataUpdate}
            setCategoryGroupsList={setCategoryGroupsList}
            widgetCategory={widgetCategory}
            setFormData={(val: IFormValuesUpdatePreferences) => onSubmitFormDataUpdatePreferences(val)}
            data={
              dataListPreferences?.data
                ? dataListPreferences?.data?.length > 0
                  ? dataListDetailPreferences?.data
                  : null
                : null
            }
          />
        </Grid>
      </>
    )
  }, [
    RenderForm1,
    categoryGroupsList,
    fetchingSubmitDataUpdate,
    RenderMainTable,
    viewType,
    openModalAddPref,
    widgetCategory,
    dataListMenuCategoryOutlet?.data?.data,
    dataListWidgetPreferences,
    toggleModalAddPref,
    toggleModalEditPref,
    openModalEditPref,
    dataListPreferences,
    dataListDetailPreferences,
    onSubmitFormDataUpdatePreferences,
    onSubmitFormData,
    fetchingSubmitData,
    openModalAdd,
    toggleModalAdd,
    dataListGroupCategory?.data,
    dataListHierarkiCategoryGeneral?.data
  ])
  return RenderMain
}

export default EditWidget
