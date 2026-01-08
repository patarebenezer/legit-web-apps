import React, { useMemo, useState, useCallback, useEffect, useContext } from 'react'
import {
  Button,
  Grid,
  TextField,
  CardHeader,
  CardContent,
  FormHelperText,
  Autocomplete,
  InputAdornment,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get, isEmpty } from 'lodash'
import { Dropzone, EditorControlled } from '../components'
import { ExpandMore } from '@mui/icons-material'
import { useUpdateMember, useGetDetailMember } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IData, IPropsUpdateMasterMembership } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const tierOptions = [
  { label: 'Basic', value: 'basic' },
  { label: 'Silver', value: 'silver' },
  { label: 'Gold', value: 'gold' },
  { label: 'Diamond', value: 'diamond' },
  { label: 'Black', value: 'black' },
  { label: 'Black (Shareholder)', value: 'shareholder' }
]

const levelOptions = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 }
]

const maxOptions = [
  { label: '1 Month', value: 1 },
  { label: '2 Month', value: 2 },
  { label: '3 Month', value: 3 },
  { label: '4 Month', value: 4 },
  { label: '5 Month', value: 5 },
  { label: '6 Month', value: 6 },
  { label: '7 Month', value: 7 },
  { label: '8 Month', value: 8 },
  { label: '9 Month', value: 9 },
  { label: '10 Month', value: 10 },
  { label: '11 Month', value: 11 },
  { label: '12 Month', value: 12 }
]

const maxDiscOptions = [
  { label: '1x', value: 1 },
  { label: '2x', value: 2 },
  { label: '3x', value: 3 },
  { label: '4x', value: 4 },
  { label: '5x', value: 5 },
  { label: '6x', value: 6 },
  { label: '7x', value: 7 },
  { label: '8x', value: 8 },
  { label: '9x', value: 9 },
  { label: '10x', value: 10 },
  { label: '11x', value: 11 },
  { label: '12x', value: 12 }
]

const basedOnOptions: { label: string; value: string }[] = [
  { label: 'Amount', value: 'amount' },
  { label: 'Percent (%)', value: 'percentage' }
]

type IProps = {
  id: string
}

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

export function EditTier(props: IProps) {
  const { id } = props
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const mutation = useUpdateMember({ id: id })
  const { data: dataDetailTier, refetch: refetchDetail } = useGetDetailMember({ id: id })
  const dispatch = useAppDispatch()
  const [specialTierMember, setSpecialTierMember] = useState<boolean>(false)
  const [rewardBasedOption, setRewardBasedOption] = useState<string | undefined | null>(undefined)
  const [birthdayDiscount, setBirthdayDiscount] = useState<boolean>(false)
  const [anniversaryDiscount, setAnniversaryDiscount] = useState<boolean>(false)
  const [discountOngkir, setDiscountOngkir] = useState<boolean>(false)
  const [welcomeCoins, setWelcomeCoins] = useState<boolean>(false)
  const [specialPartnerBenefit, setSpecialPartnerBenefit] = useState<boolean>(false)
  const [premiumBirthdayTreat, setPremiumBirhdayTreat] = useState<boolean>(false)
  const [coinsLongevity, setCoinsLongevity] = useState<boolean>(false)
  const [priorityQueue, setPriorityQueue] = useState<boolean>(false)
  const [advanceReservation, setAdvanceReservation] = useState<boolean>(false)
  const [valleyParking, setValleyParking] = useState<boolean>(false)
  const [tablePlacement, setTablePlacement] = useState<boolean>(false)
  const [exclusivePartners, setExclusicePartners] = useState<boolean>(false)
  const [exclusivePartnersNonMonetary, setExclusicePartnersNonMonetary] = useState<boolean>(false)
  const [exclusiveInvitation, setExclusiveInvitation] = useState<boolean>(false)
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkImageBirthdayDisc, setLinkImageBirthdayDisc] = useState<any>(null)
  const [linkImageAnniversaryDisc, setLinkImageAnniversaryDisc] = useState<any>(null)
  const [linkImageDiscountOngkir, setLinkImageDiscountOngkir] = useState<any>(null)
  const [linkImageWelcomeCoins, setLinkImageWelcomeCoins] = useState<any>(null)
  const [linkImagePriorityQueue, setLinkImagePriorityQueue] = useState<any>(null)
  const [linkImageAdvanceReservation, setLinkImageAdvanceReservation] = useState<any>(null)
  const [linkImageValleyParking, setLinkImageValleyParking] = useState<any>(null)
  const [linkImageTablePlacement, setLinkImageTablePlacement] = useState<any>(null)

  const [descBirthdayDiscount, setDescBirthdayDiscount] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descAnniversaryDiscount, setDescAnniversaryDiscount] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descDiscountOngkir, setDescDiscountOngkir] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descWelcomeCoin, setDescWelcomeCoin] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descSpecialPartnersBenefit, setDescSpecialPartnersBenefit] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descExclusivePartners, setDescExclusivePartners] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descPremiumBirthdayTreat, setDescPremiumBirthdayTreat] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descPriorityQueue, setDescPriorityQueue] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descAdvanceReservation, setDescAdvanceReservation] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descValleyParking, setDescValleyParking] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descTablePlacement, setDescTablePlacement] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descExclusivePartnersNonMonetary, setDescExclusivePartnersNonMonetary] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [descExclusiveInvitation, setDescExclusiveInvitation] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })

  const onEditorStateChange = useCallback((editorValue: any, desc: string) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

    switch (desc) {
      case 'birthdayDiscount':
        setDescBirthdayDiscount({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'anniversaryDiscount':
        setDescAnniversaryDiscount({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'discountOngkir':
        setDescDiscountOngkir({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'welcomeCoin':
        setDescWelcomeCoin({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'specialPartnerBenefit':
        setDescSpecialPartnersBenefit({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'exclusivePartners':
        setDescExclusivePartners({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'premiumBirthdayTreat':
        setDescPremiumBirthdayTreat({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'priorityQueue':
        setDescPriorityQueue({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'advanceReservation':
        setDescAdvanceReservation({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'valleyParking':
        setDescValleyParking({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'tablePlacement':
        setDescTablePlacement({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'exclusivePartnersNonMonetary':
        setDescExclusivePartnersNonMonetary({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'exclusiveInvitation':
        setDescExclusiveInvitation({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
    }
  }, [])

  const {
    register,
    reset,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IData>()

  const getInitialState = useCallback((defaultValue: any) => {
    if (defaultValue) {
      const blocksFromHtml = convertFromHTML(defaultValue)
      const { contentBlocks, entityMap } = blocksFromHtml
      const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap)
      return EditorState.createWithContent(contentState)
    } else {
      return EditorState.createEmpty()
    }
  }, [])

  useEffect(() => {
    if (!isEmpty(dataDetailTier?.data)) {
      setValue('tierName', dataDetailTier?.data?.tierName)
      setValue('level', dataDetailTier?.data?.level)
      setValue('minSpending', dataDetailTier?.data?.minSpending)
      setValue('minFrequency', dataDetailTier?.data?.minFrequency)
      setLinkImage(dataDetailTier?.data?.urlImage)
      setSpecialTierMember(dataDetailTier?.data?.specialTier)

      //set default value benefit options

      //birthday discount
      setBirthdayDiscount(dataDetailTier?.data?.benefitOptions[0]?.isActive)
      setValue('birthdayDiscount', dataDetailTier?.data?.benefitOptions[0]?.value?.offDiscount ?? null)
      const initialBirthdayDiscount = getInitialState(dataDetailTier?.data?.benefitOptions[0]?.description)
      setDescBirthdayDiscount({
        htmlValue: dataDetailTier?.data?.benefitOptions[0]?.description ?? null,
        editorState: initialBirthdayDiscount
      })
      setLinkImageBirthdayDisc(dataDetailTier?.data?.benefitOptions[0]?.imageUrl ?? null)
      //anniversaryDiscount
      setAnniversaryDiscount(dataDetailTier?.data?.benefitOptions[1]?.isActive)
      setValue('anniversaryDiscount', dataDetailTier?.data?.benefitOptions[1]?.value?.offDiscount ?? null)
      const initialAnniversaryDiscount = getInitialState(dataDetailTier?.data?.benefitOptions[1]?.description)
      setDescAnniversaryDiscount({
        htmlValue: dataDetailTier?.data?.benefitOptions[1]?.description ?? null,
        editorState: initialAnniversaryDiscount
      })
      setLinkImageAnniversaryDisc(dataDetailTier?.data?.benefitOptions[1]?.imageUrl ?? null)
      //discountOngkit
      setDiscountOngkir(dataDetailTier?.data?.benefitOptions[2]?.isActive)
      setValue('discMinTransaction', dataDetailTier?.data?.benefitOptions[2]?.value?.minTransaction ?? null)
      setValue('discBaseOn', dataDetailTier?.data?.benefitOptions[2]?.value?.basedOn ?? null)
      setValue('discBaseOnValue', dataDetailTier?.data?.benefitOptions[2]?.value?.rewardBasedOn ?? null)
      setValue('discMax', dataDetailTier?.data?.benefitOptions[2]?.value?.max ?? null)
      const initialDiscountOngkir = getInitialState(dataDetailTier?.data?.benefitOptions[2]?.description)
      setDescDiscountOngkir({
        htmlValue: dataDetailTier?.data?.benefitOptions[2]?.description ?? null,
        editorState: initialDiscountOngkir
      })
      setLinkImageDiscountOngkir(dataDetailTier?.data?.benefitOptions[2]?.imageUrl ?? null)
      //welomeCoins
      setWelcomeCoins(dataDetailTier?.data?.benefitOptions[3]?.isActive)
      setValue('welcomeCoin', dataDetailTier?.data?.benefitOptions[3]?.value?.coin ?? null)
      const initialWelcomeCoin = getInitialState(dataDetailTier?.data?.benefitOptions[3]?.description)
      setDescWelcomeCoin({
        htmlValue: dataDetailTier?.data?.benefitOptions[3]?.description ?? null,
        editorState: initialWelcomeCoin
      })
      setLinkImageWelcomeCoins(dataDetailTier?.data?.benefitOptions[3]?.imageUrl ?? null)
      //sprcialPartnerBenfefit
      setSpecialPartnerBenefit(dataDetailTier?.data?.benefitOptions[4]?.isActive)
      const initialSpecialPartnersBenefit = getInitialState(dataDetailTier?.data?.benefitOptions[4]?.description)
      setDescSpecialPartnersBenefit({
        htmlValue: dataDetailTier?.data?.benefitOptions[4]?.description ?? null,
        editorState: initialSpecialPartnersBenefit
      })
      //exclusivePartnerBenfefit
      setExclusicePartners(dataDetailTier?.data?.benefitOptions[5]?.isActive)
      const initialExclusivePartners = getInitialState(dataDetailTier?.data?.benefitOptions[5]?.description)
      setDescExclusivePartners({
        htmlValue: dataDetailTier?.data?.benefitOptions[5]?.description ?? null,
        editorState: initialExclusivePartners
      })
      //premiumBirthdayTreat
      setPremiumBirhdayTreat(dataDetailTier?.data?.benefitOptions[6]?.isActive)
      const initialPremiumBirthdayTreat = getInitialState(dataDetailTier?.data?.benefitOptions[6]?.description)
      setDescPremiumBirthdayTreat({
        htmlValue: dataDetailTier?.data?.benefitOptions[6]?.description ?? null,
        editorState: initialPremiumBirthdayTreat
      })
      //coinLongevity
      setCoinsLongevity(dataDetailTier?.data?.benefitOptions[7]?.isActive)
      setValue('coinLongevity', dataDetailTier?.data?.benefitOptions[7]?.value?.expired ?? null)
      //priorityQueue
      setPriorityQueue(dataDetailTier?.data?.benefitOptions[8]?.isActive)
      const initialPriorityQueue = getInitialState(dataDetailTier?.data?.benefitOptions[8]?.description)
      setDescPriorityQueue({
        htmlValue: dataDetailTier?.data?.benefitOptions[8]?.description ?? null,
        editorState: initialPriorityQueue
      })
      setLinkImagePriorityQueue(dataDetailTier?.data?.benefitOptions[8]?.imageUrl ?? null)
      //advanceReservation
      setAdvanceReservation(dataDetailTier?.data?.benefitOptions[9]?.isActive)
      const initialAdvanceReservation = getInitialState(dataDetailTier?.data?.benefitOptions[9]?.description)
      setDescAdvanceReservation({
        htmlValue: dataDetailTier?.data?.benefitOptions[9]?.description ?? null,
        editorState: initialAdvanceReservation
      })
      setLinkImageAdvanceReservation(dataDetailTier?.data?.benefitOptions[9]?.imageUrl ?? null)
      //valleyParking
      setValleyParking(dataDetailTier?.data?.benefitOptions[10]?.isActive)
      const initialValleyParking = getInitialState(dataDetailTier?.data?.benefitOptions[10]?.description)
      setDescValleyParking({
        htmlValue: dataDetailTier?.data?.benefitOptions[10]?.description ?? null,
        editorState: initialValleyParking
      })
      setLinkImageValleyParking(dataDetailTier?.data?.benefitOptions[10]?.imageUrl ?? null)
      //tablePlacement
      setTablePlacement(dataDetailTier?.data?.benefitOptions[11]?.isActive)
      const initialTablePlacement = getInitialState(dataDetailTier?.data?.benefitOptions[11]?.description)
      setDescTablePlacement({
        htmlValue: dataDetailTier?.data?.benefitOptions[11]?.description ?? null,
        editorState: initialTablePlacement
      })
      setLinkImageTablePlacement(dataDetailTier?.data?.benefitOptions[11]?.imageUrl ?? null)
      //exclusicePartnersNonMonetary
      setExclusicePartnersNonMonetary(dataDetailTier?.data?.benefitOptions[12]?.isActive)
      const initialExclusivePartnersNonMonetary = getInitialState(dataDetailTier?.data?.benefitOptions[12]?.description)
      setDescExclusivePartnersNonMonetary({
        htmlValue: dataDetailTier?.data?.benefitOptions[12]?.description ?? null,
        editorState: initialExclusivePartnersNonMonetary
      })
      // exclusiveInvitation
      setExclusiveInvitation(dataDetailTier?.data?.benefitOptions[13]?.isActive)
      const initialExclusiveInvitation = getInitialState(dataDetailTier?.data?.benefitOptions[13]?.description)
      setDescExclusiveInvitation({
        htmlValue: dataDetailTier?.data?.benefitOptions[13]?.description ?? null,
        editorState: initialExclusiveInvitation
      })
    }
  }, [dataDetailTier?.data, setValue, getInitialState])

  const onSubmit = useCallback(
    (val: IPropsUpdateMasterMembership) => {
      const varDiscMax = maxDiscOptions?.find((x: any) => x?.value === val.discMax || x?.label === val.discMax)
      const varCoins = maxOptions?.find((x: any) => x?.value === val.coinLongevity || x?.label === val.coinLongevity)
      const varBasedOnOption = basedOnOptions?.find(
        (x: any) => x?.value === val.discBaseOn || x?.label === val.discBaseOn
      )

      const birthdayDiscountObj = {
        name: 'Birthday Discount',
        row: 1,
        isActive: birthdayDiscount,
        imageUrl:
          birthdayDiscount === false
            ? null
            : linkImageBirthdayDisc === null
            ? null
            : linkImageBirthdayDisc?.data?.data?.link
            ? linkImageBirthdayDisc?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[0]?.imageUrl ?? null,
        description: birthdayDiscount === false ? null : descBirthdayDiscount.htmlValue ?? null,
        value: {
          offDiscount: birthdayDiscount === false ? null : Number(val.birthdayDiscount) ?? null
        }
      }
      const anniversaryDiscountObj = {
        name: 'Surprise Reward',
        row: 2,
        isActive: anniversaryDiscount,
        imageUrl:
          anniversaryDiscount === false
            ? null
            : linkImageAnniversaryDisc === null
            ? null
            : linkImageAnniversaryDisc?.data?.data?.link
            ? linkImageAnniversaryDisc?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[1]?.imageUrl ?? null,
        description: anniversaryDiscount === false ? null : descAnniversaryDiscount.htmlValue ?? null,
        value: {
          offDiscount: anniversaryDiscount === false ? null : Number(val.anniversaryDiscount) ?? null
        }
      }
      const discountOngkirObj = {
        name: 'Delivery Discount',
        row: 3,
        isActive: discountOngkir,
        imageUrl:
          discountOngkir === false
            ? null
            : linkImageDiscountOngkir === null
            ? null
            : linkImageDiscountOngkir?.data?.data?.link
            ? linkImageDiscountOngkir?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[2]?.imageUrl ?? null,
        description: discountOngkir === false ? null : descDiscountOngkir.htmlValue ?? null,
        value: {
          minTransaction: discountOngkir === false ? null : Number(val.discMinTransaction) ?? null,
          basedOn: discountOngkir === false ? null : varBasedOnOption?.value ?? null,
          rewardBasedOn: discountOngkir === false ? null : Number(val.discBaseOnValue) ?? null,
          max: discountOngkir === false ? null : varDiscMax?.value ?? null
        }
      }
      const welcomeCoinsObj = {
        name: 'Welcome Coins',
        row: 4,
        isActive: welcomeCoins,
        imageUrl:
          welcomeCoins === false
            ? null
            : linkImageWelcomeCoins === null
            ? null
            : linkImageWelcomeCoins?.data?.data?.link
            ? linkImageWelcomeCoins?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[3]?.imageUrl ?? null,
        description: welcomeCoins === false ? null : descWelcomeCoin.htmlValue ?? null,
        value: {
          coin: welcomeCoins === false ? null : Number(val.welcomeCoin) ?? null
        }
      }
      const specialPartnersBenefitObj = {
        name: 'Special Partner Benefit',
        row: 5,
        isActive: specialPartnerBenefit,
        description: specialPartnerBenefit === false ? null : descSpecialPartnersBenefit.htmlValue ?? null
      }
      const exclusivePartnersObj = {
        name: 'Exclusive Partners',
        row: 6,
        isActive: exclusivePartners,
        description: exclusivePartners === false ? null : descExclusivePartners.htmlValue ?? null
      }
      const prmiumBirthdayTreatObj = {
        name: 'Premium Birthday Treat Delivery',
        row: 7,
        isActive: premiumBirthdayTreat,
        description: premiumBirthdayTreat === false ? null : descPremiumBirthdayTreat.htmlValue ?? null
      }
      const coinLongevityObj = {
        name: 'Coin Longevity',
        row: 8,
        isActive: coinsLongevity,
        value: {
          expired: coinsLongevity === false ? null : varCoins?.value ?? null
        }
      }
      const priorityQueueObj = {
        name: 'Priority Queue',
        row: 9,
        isActive: priorityQueue,
        imageUrl:
          priorityQueue === false
            ? null
            : linkImagePriorityQueue === null
            ? null
            : linkImagePriorityQueue?.data?.data?.link
            ? linkImagePriorityQueue?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[8]?.imageUrl ?? null,
        description: priorityQueue === false ? null : descPriorityQueue.htmlValue ?? null
      }
      const advanceReservationObj = {
        name: 'Advance Reservation Without MC',
        row: 10,
        isActive: advanceReservation,
        imageUrl:
          advanceReservation === false
            ? null
            : linkImageAdvanceReservation === null
            ? null
            : linkImageAdvanceReservation?.data?.data?.link
            ? linkImageAdvanceReservation?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[9]?.imageUrl ?? null,
        description: advanceReservation === false ? null : descAdvanceReservation.htmlValue ?? null
      }
      const valleyParkingObj = {
        name: 'Vallet Parking',
        row: 11,
        isActive: valleyParking,
        imageUrl:
          valleyParking === false
            ? null
            : linkImageValleyParking === null
            ? null
            : linkImageValleyParking?.data?.data?.link
            ? linkImageValleyParking?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[10]?.imageUrl ?? null,
        description: valleyParking === false ? null : descValleyParking.htmlValue ?? null
      }
      const tablePlacementObj = {
        name: 'Table Placement Priority',
        row: 12,
        isActive: tablePlacement,
        imageUrl:
          tablePlacement === false
            ? null
            : linkImageTablePlacement === null
            ? null
            : linkImageTablePlacement?.data?.data?.link
            ? linkImageTablePlacement?.data?.data?.link
            : dataDetailTier?.data?.benefitOptions[11]?.imageUrl ?? null,
        description: tablePlacement === false ? null : descTablePlacement.htmlValue ?? null
      }
      const nonMonetaryPartnerBenefitObj = {
        name: 'Non Monetary Partner Benefit',
        row: 13,
        isActive: exclusivePartnersNonMonetary,
        description: exclusivePartnersNonMonetary === false ? null : descExclusivePartnersNonMonetary.htmlValue ?? null
      }
      const exclusiveInvitationObj = {
        name: 'Exclusive Invitation For First Released Items',
        row: 14,
        isActive: exclusiveInvitation,
        description: exclusiveInvitation === false ? null : descExclusiveInvitation.htmlValue ?? null
      }

      try {
        mutation.mutate(
          {
            tierName: val.tierName ?? null,
            level: Number(val.level) ?? null,
            minSpending: Number(val.minSpending) ?? null,
            minFrequency: val.minFrequency ? Number(val.minFrequency) : null,
            urlImage:
              linkImage === null
                ? null
                : linkImage?.data?.data?.link
                ? linkImage?.data?.data?.link
                : dataDetailTier?.data?.urlImage ?? null,
            specialTier: specialTierMember,
            birthdayDiscount: birthdayDiscount === false ? null : Number(val.birthdayDiscount) ?? null,
            anniversaryDiscount: anniversaryDiscount === false ? null : Number(val.anniversaryDiscount) ?? null,
            discMinTransaction: discountOngkir === false ? null : Number(val.discMinTransaction) ?? null,
            discBaseOn: discountOngkir === false ? null : varBasedOnOption?.value ?? null,
            discBaseOnValue: discountOngkir === false ? null : Number(val.discBaseOnValue) ?? null,
            discMax: discountOngkir === false ? null : varDiscMax?.value ?? null,
            welcomeCoin: welcomeCoins === false ? null : Number(val.welcomeCoin) ?? null,
            specialPartnerBenefit: specialPartnerBenefit,
            monetaryPartnerBenefit: exclusivePartners,
            birthdayTreat: premiumBirthdayTreat,
            coinLongevity: coinsLongevity === false ? null : varCoins?.value ?? null,
            priorityQueue: priorityQueue,
            advanceReservation: advanceReservation,
            valleyParking: valleyParking,
            placementPriority: tablePlacement,
            nonMonetaryPartnerBenefit: exclusivePartnersNonMonetary,
            exclusiveInvitation: exclusiveInvitation,
            benefitOptions: [
              birthdayDiscountObj,
              anniversaryDiscountObj,
              discountOngkirObj,
              welcomeCoinsObj,
              specialPartnersBenefitObj,
              exclusivePartnersObj,
              prmiumBirthdayTreatObj,
              coinLongevityObj,
              priorityQueueObj,
              advanceReservationObj,
              valleyParkingObj,
              tablePlacementObj,
              nonMonetaryPartnerBenefitObj,
              exclusiveInvitationObj
            ]
          },
          {
            onSuccess(data) {
              if (data) {
                router.push('/master-membership')
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Master Membership'
                  })
                )
                refetchDetail()
                reset({
                  tierName: null,
                  level: null,
                  minSpending: null,
                  minFrequency: null,
                  urlImage: null,
                  specialTier: null,
                  birthdayDiscount: null,
                  anniversaryDiscount: null,
                  discMinTransaction: null,
                  discBaseOn: null,
                  discBaseOnValue: null,
                  discMax: null,
                  welcomeCoin: null,
                  specialPartnerBenefit: null,
                  monetaryPartnerBenefit: null,
                  birthdayTreat: null,
                  coinLongevity: null,
                  priorityQueue: null,
                  advanceReservation: null,
                  valleyParking: null,
                  placementPriority: null,
                  nonMonetaryPartnerBenefit: null,
                  exclusiveInvitation: null
                })
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      dispatch,
      mutation,
      router,
      advanceReservation,
      anniversaryDiscount,
      birthdayDiscount,
      coinsLongevity,
      discountOngkir,
      premiumBirthdayTreat,
      exclusiveInvitation,
      priorityQueue,
      specialPartnerBenefit,
      tablePlacement,
      valleyParking,
      welcomeCoins,
      specialTierMember,
      linkImage,
      exclusivePartnersNonMonetary,
      exclusivePartners,
      reset,
      dataDetailTier,
      refetchDetail,
      linkImageAdvanceReservation,
      linkImageAnniversaryDisc,
      linkImageBirthdayDisc,
      linkImageDiscountOngkir,
      linkImagePriorityQueue,
      linkImageTablePlacement,
      linkImageValleyParking,
      linkImageWelcomeCoins,
      descAdvanceReservation,
      descAnniversaryDiscount,
      descBirthdayDiscount,
      descDiscountOngkir,
      descExclusiveInvitation,
      descExclusivePartners,
      descExclusivePartnersNonMonetary,
      descPremiumBirthdayTreat,
      descPriorityQueue,
      descSpecialPartnersBenefit,
      descTablePlacement,
      descValleyParking,
      descWelcomeCoin
    ]
  )

  const RenderForm1 = useMemo(() => {
    if (isEmpty(dataDetailTier?.data)) {
      return null
    }
    return (
      <Card>
        <CardHeader title='View Tier ' titleTypographyProps={{ variant: 'h6' }} />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={tierOptions || []}
                  filterOptions={options => options}
                  fullWidth
                  disabled
                  defaultValue={
                    tierOptions &&
                    tierOptions[tierOptions?.findIndex(x => x?.label === dataDetailTier?.data?.tierName) ?? 0]
                  }
                  renderInput={(params: any) => (
                    <TextField
                      {...params}
                      {...register('tierName', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Tier Name'
                      size='small'
                      sx={style}
                      InputLabelProps={{
                        shrink: true
                      }}
                      label='Tier Name'
                      id='outlined-search'
                      color='error'
                      error={get(errors, 'tierName.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.tierName && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.tierName.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  filterOptions={options => options}
                  options={levelOptions || []}
                  fullWidth
                  defaultValue={
                    levelOptions &&
                    levelOptions[levelOptions?.findIndex(x => x?.value === dataDetailTier?.data?.level) ?? 0]
                  }
                  renderInput={(params: any) => (
                    <TextField
                      {...params}
                      {...register('level', {
                        required: 'This is required.'
                      })}
                      sx={style}
                      className='form-control'
                      placeholder='Choose Level'
                      size='small'
                      label='Level'
                      id='outlined-search'
                      color='error'
                      InputLabelProps={{
                        shrink: true
                      }}
                      error={get(errors, 'level.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.level && <FormHelperText sx={{ color: 'error.main' }}>{errors.level.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12} sm={6} sx={{ position: 'relative' }}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Min Spending'
                  placeholder='Enter Min Spending'
                  thousandSeparator='.'
                  decimalSeparator=','
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  InputProps={{
                    startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                  }}
                  value={dataDetailTier?.data?.minSpending ?? ''}
                  InputLabelProps={{
                    shrink: true
                  }}
                  onValueChange={(val: any) => setValue('minSpending', val.floatValue)}
                  {...register('minSpending', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'minSpending.message', '') === '' ? false : true}
                />
                {errors.minSpending && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.minSpending.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Min Frequency'
                  id='outlined-search'
                  fullWidth
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  defaultValue={dataDetailTier?.data?.minFrequency}
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  InputLabelProps={{
                    shrink: true
                  }}
                  placeholder='Enter Min Frequency'
                  {...register('minFrequency', {
                    min: {
                      value: 1,
                      message: 'Minimum Frequency 1'
                    }
                  })}
                  color='error'
                  error={get(errors, 'minFrequency.message', '') === '' ? false : true}
                />
                {errors.minFrequency && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.minFrequency.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Upload Image</Typography>
                <Dropzone
                  setLinkImage={setLinkImage}
                  linkImage={linkImage}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  sx={{ pl: 3 }}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  control={
                    <Checkbox
                      onClick={() => {
                        setSpecialTierMember(!specialTierMember)
                      }}
                      checked={specialTierMember}
                    />
                  }
                  label='Special Tier'
                />
              </Grid>
              <Grid item xs={12}>
                <Accordion
                  defaultExpanded={true}
                  sx={{
                    borderLeft: '1px solid',
                    borderTop: '1px solid',
                    borderRight: '1px solid',
                    borderColor: '#CED4DA'
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore />}
                    sx={{ borderBottom: '1px solid', borderColor: '#CED4DA' }}
                  >
                    <Typography variant='h6'>Benefits</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ marginTop: 5 }}>
                    <Grid container rowSpacing={5} columnSpacing={2}>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setBirthdayDiscount(!birthdayDiscount)
                              }}
                              checked={birthdayDiscount}
                            />
                          }
                          label='Birthday Discount'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Off Discount'
                          id='outlined-search'
                          disabled={!birthdayDiscount || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          fullWidth
                          defaultValue={dataDetailTier?.data?.benefitOptions[0]?.value?.offDiscount}
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                          InputLabelProps={{
                            shrink: true
                          }}
                          InputProps={{
                            endAdornment: <InputAdornment position='end'>%</InputAdornment>
                          }}
                          placeholder='Enter Off Discount'
                          {...register('birthdayDiscount', {
                            required: birthdayDiscount
                          })}
                          color='error'
                          error={get(errors, 'birthdayDiscount.message', '') === '' ? false : true}
                        />
                        {errors.birthdayDiscount && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors.birthdayDiscount.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageBirthdayDisc}
                          linkImage={linkImageBirthdayDisc}
                          disabled={!birthdayDiscount || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descBirthdayDiscount.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'birthdayDiscount')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setAnniversaryDiscount(!anniversaryDiscount)
                              }}
                              checked={anniversaryDiscount}
                            />
                          }
                          label='Surprise Reward'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <TextField
                          size='small'
                          className='form-control'
                          disabled={
                            !anniversaryDiscount || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                          }
                          sx={style}
                          label='Off Discount'
                          id='outlined-search'
                          fullWidth
                          defaultValue={dataDetailTier?.data?.benefitOptions[1]?.value?.offDiscount}
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                          InputLabelProps={{
                            shrink: true
                          }}
                          InputProps={{
                            endAdornment: <InputAdornment position='end'>%</InputAdornment>
                          }}
                          placeholder='Enter Off Discount'
                          {...register('anniversaryDiscount', {
                            required: anniversaryDiscount
                          })}
                          color='error'
                          error={get(errors, 'anniversaryDiscount.message', '') === '' ? false : true}
                        />
                        {errors.anniversaryDiscount && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors.anniversaryDiscount.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageAnniversaryDisc}
                          linkImage={linkImageAnniversaryDisc}
                          disabled={
                            !anniversaryDiscount || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                          }
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descAnniversaryDiscount.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'anniversaryDiscount')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setDiscountOngkir(!discountOngkir)
                              }}
                              checked={discountOngkir}
                            />
                          }
                          label='Discount Ongkir (Delivery Only)'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          fullWidth
                          value={dataDetailTier?.data?.benefitOptions[2]?.value?.minTransaction ?? ''}
                          customInput={TextField}
                          label='Min. Transaction'
                          placeholder='Enter Min. Transaction'
                          thousandSeparator='.'
                          decimalSeparator=','
                          onValueChange={(val: any) => setValue('discMinTransaction', val.floatValue)}
                          {...register('discMinTransaction')}
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='error'
                          error={get(errors, 'discMinTransaction.message', '') === '' ? false : true}
                          disabled={!discountOngkir || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                        />
                        {errors.discMinTransaction && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors.discMinTransaction.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={3}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          filterOptions={options => options}
                          disabled={!discountOngkir || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          options={basedOnOptions || []}
                          onChange={(e, values: any) => {
                            setRewardBasedOption(values?.label)
                            setValue('discBaseOn', values.value)
                          }}
                          fullWidth
                          defaultValue={
                            basedOnOptions &&
                            basedOnOptions[
                              basedOnOptions?.findIndex(
                                x => x?.value === dataDetailTier?.data?.benefitOptions[2]?.value?.basedOn
                              ) ?? 0
                            ]
                          }
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('discBaseOn', {
                                required: discountOngkir
                              })}
                              sx={style}
                              className='form-control'
                              placeholder='Choose Based On'
                              size='small'
                              label='Based On'
                              id='outlined-search'
                              color='error'
                              InputLabelProps={{
                                shrink: true
                              }}
                              error={get(errors, 'discBaseOn.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.discBaseOn && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.discBaseOn.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          fullWidth
                          customInput={TextField}
                          label={rewardBasedOption ? rewardBasedOption : 'Choose Reward Based On'}
                          placeholder={rewardBasedOption ? `Enter ${rewardBasedOption}` : ''}
                          thousandSeparator='.'
                          decimalSeparator=','
                          value={dataDetailTier?.data?.benefitOptions[2]?.value?.rewardBasedOn ?? ''}
                          InputLabelProps={{
                            shrink: true
                          }}
                          onValueChange={(val: any) => setValue('discBaseOnValue', val.floatValue)}
                          {...register('discBaseOnValue')}
                          color='error'
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position='end'>
                                <Typography
                                  sx={{
                                    display: `${rewardBasedOption === 'Percent (%)' ? 'block' : 'none'}`,
                                    color: '#9ea0ab'
                                  }}
                                >
                                  %
                                </Typography>
                              </InputAdornment>
                            )
                          }}
                          disabled={!discountOngkir || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          error={get(errors, 'discBaseOnValue.message', '') === '' ? false : true}
                        />
                        {errors?.discBaseOnValue && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors?.discBaseOnValue?.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          disabled={!discountOngkir || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          filterOptions={options => options}
                          options={maxDiscOptions || []}
                          fullWidth
                          defaultValue={
                            maxDiscOptions &&
                            maxDiscOptions[
                              maxDiscOptions?.findIndex(
                                x => x?.value === dataDetailTier?.data?.benefitOptions[2]?.value?.max
                              ) ?? 0
                            ]
                          }
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('discMax', {
                                required: discountOngkir
                              })}
                              sx={style}
                              className='form-control'
                              placeholder='Choose Disc Max'
                              size='small'
                              label='Disc Max'
                              id='outlined-search'
                              color='error'
                              InputLabelProps={{
                                shrink: true
                              }}
                              error={get(errors, 'discMax.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.discMax && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.discMax.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageDiscountOngkir}
                          linkImage={linkImageDiscountOngkir}
                          disabled={!discountOngkir || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descDiscountOngkir.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'discountOngkir')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setWelcomeCoins(!welcomeCoins)
                              }}
                              checked={welcomeCoins}
                            />
                          }
                          label='Welcome Coins TBD (milestone based 1 time only)'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <NumericFormat
                          size='small'
                          className='form-control'
                          fullWidth
                          customInput={TextField}
                          label='Coin'
                          placeholder='Enter Coin'
                          thousandSeparator='.'
                          decimalSeparator=','
                          onValueChange={(val: any) => setValue('welcomeCoin', val.floatValue)}
                          {...register('welcomeCoin')}
                          color='error'
                          InputLabelProps={{
                            shrink: true
                          }}
                          value={dataDetailTier?.data?.benefitOptions[3]?.value?.coin ?? ''}
                          disabled={!welcomeCoins || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          error={get(errors, 'welcomeCoin.message', '') === '' ? false : true}
                        />
                        {errors.welcomeCoin && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.welcomeCoin.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageWelcomeCoins}
                          linkImage={linkImageWelcomeCoins}
                          disabled={!welcomeCoins || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descWelcomeCoin.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'welcomeCoin')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setSpecialPartnerBenefit(!specialPartnerBenefit)
                              }}
                              checked={specialPartnerBenefit}
                            />
                          }
                          label='Special Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descSpecialPartnersBenefit.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'specialPartnerBenefit')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setExclusicePartners(!exclusivePartners)
                              }}
                              checked={exclusivePartners}
                            />
                          }
                          label='Exclusive Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descExclusivePartners.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'exclusivePartners')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setPremiumBirhdayTreat(!premiumBirthdayTreat)
                              }}
                              checked={premiumBirthdayTreat}
                            />
                          }
                          label='Premium Birthday Treat Delivery'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descPremiumBirthdayTreat.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'premiumBirthdayTreat')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setCoinsLongevity(!coinsLongevity)
                              }}
                              checked={coinsLongevity}
                            />
                          }
                          label='Coins Longevity'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          disabled={!coinsLongevity || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          filterOptions={options => options}
                          options={maxOptions || []}
                          fullWidth
                          defaultValue={
                            maxOptions &&
                            maxOptions[
                              maxOptions?.findIndex(
                                x => x?.value === dataDetailTier?.data?.benefitOptions[7]?.value?.expired
                              ) ?? 0
                            ]
                          }
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('coinLongevity', {
                                required: coinsLongevity
                              })}
                              className='form-control'
                              placeholder='Choose expired'
                              sx={style}
                              size='small'
                              label='expired'
                              id='outlined-search'
                              color='error'
                              InputLabelProps={{
                                shrink: true
                              }}
                              error={get(errors, 'coinLongevity.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.coinLongevity && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.coinLongevity.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setPriorityQueue(!priorityQueue)
                              }}
                              checked={priorityQueue}
                            />
                          }
                          label='Priority Queue'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImagePriorityQueue}
                          linkImage={linkImagePriorityQueue}
                          disabled={!priorityQueue || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descPriorityQueue.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'priorityQueue')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setAdvanceReservation(!advanceReservation)
                              }}
                              checked={advanceReservation}
                            />
                          }
                          label='Advance Reservations
                          Without MC'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageAdvanceReservation}
                          linkImage={linkImageAdvanceReservation}
                          disabled={!advanceReservation || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descAdvanceReservation.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'advanceReservation')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setValleyParking(!valleyParking)
                              }}
                              checked={valleyParking}
                            />
                          }
                          label='Vallet Parking
                          Without MC'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageValleyParking}
                          linkImage={linkImageValleyParking}
                          disabled={!valleyParking || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descValleyParking.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'valleyParking')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setTablePlacement(!tablePlacement)
                              }}
                              checked={tablePlacement}
                            />
                          }
                          label='Table Placement Priority'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageTablePlacement}
                          linkImage={linkImageTablePlacement}
                          disabled={!tablePlacement || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descTablePlacement.editorState}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'tablePlacement')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setExclusicePartnersNonMonetary(!exclusivePartnersNonMonetary)
                              }}
                              checked={exclusivePartnersNonMonetary}
                            />
                          }
                          label='Exclusive Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          editorState={descExclusivePartnersNonMonetary.editorState}
                          onEditorStateChange={(value: any) =>
                            onEditorStateChange(value, 'exclusivePartnersNonMonetary')
                          }
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          sx={{ pl: 3 }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={
                            <Checkbox
                              onClick={() => {
                                setExclusiveInvitation(!exclusiveInvitation)
                              }}
                              checked={exclusiveInvitation}
                            />
                          }
                          label='Exclusive Invitation for First Released Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          editorState={descExclusiveInvitation.editorState}
                          onEditorStateChange={(value: any) => onEditorStateChange(value, 'exclusiveInvitation')}
                          placeholder='Description'
                          editorStyle={{
                            border: '1px solid #CED4DA',
                            paddingLeft: '15px',
                            paddingRight: '15px',
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            borderRadius: '5px',
                            height: '135px'
                          }}
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
              <Grid item xs={12}>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button color='primary' disabled={mutation?.isLoading} type='submit' variant='contained'>
                      Submit
                    </Button>
                  )}
                  <Button
                    variant='outlined'
                    color='secondary'
                    onClick={() => {
                      reset({
                        tierName: null,
                        level: null,
                        minSpending: null,
                        minFrequency: null,
                        urlImage: null,
                        specialTier: null,
                        birthdayDiscount: null,
                        anniversaryDiscount: null,
                        discMinTransaction: null,
                        discBaseOn: null,
                        discBaseOnValue: null,
                        discMax: null,
                        welcomeCoin: null,
                        specialPartnerBenefit: null,
                        monetaryPartnerBenefit: null,
                        birthdayTreat: null,
                        coinLongevity: null,
                        priorityQueue: null,
                        advanceReservation: null,
                        valleyParking: null,
                        placementPriority: null,
                        nonMonetaryPartnerBenefit: null,
                        exclusiveInvitation: null
                      })
                      router.push(`/master-membership`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    )
  }, [
    dataDetailTier?.data,
    handleSubmit,
    onSubmit,
    errors,
    ability,
    router,
    register,
    linkImage,
    specialTierMember,
    birthdayDiscount,
    linkImageBirthdayDisc,
    descBirthdayDiscount.editorState,
    anniversaryDiscount,
    linkImageAnniversaryDisc,
    descAnniversaryDiscount.editorState,
    discountOngkir,
    rewardBasedOption,
    linkImageDiscountOngkir,
    descDiscountOngkir.editorState,
    welcomeCoins,
    linkImageWelcomeCoins,
    descWelcomeCoin.editorState,
    specialPartnerBenefit,
    descSpecialPartnersBenefit.editorState,
    exclusivePartners,
    descExclusivePartners.editorState,
    premiumBirthdayTreat,
    descPremiumBirthdayTreat.editorState,
    coinsLongevity,
    priorityQueue,
    linkImagePriorityQueue,
    descPriorityQueue.editorState,
    advanceReservation,
    linkImageAdvanceReservation,
    descAdvanceReservation.editorState,
    valleyParking,
    linkImageValleyParking,
    descValleyParking.editorState,
    tablePlacement,
    linkImageTablePlacement,
    descTablePlacement.editorState,
    exclusivePartnersNonMonetary,
    descExclusivePartnersNonMonetary.editorState,
    exclusiveInvitation,
    descExclusiveInvitation.editorState,
    mutation?.isLoading,
    setValue,
    onEditorStateChange,
    reset
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm1}</>
  }, [RenderForm1])
  return RenderMain
}

export default EditTier
