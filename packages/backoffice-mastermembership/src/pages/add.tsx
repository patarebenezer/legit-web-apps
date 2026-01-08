import React, { useMemo, useState, useCallback } from 'react'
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
import { get } from 'lodash'
import { Dropzone, EditorControlled } from '../components'
import { ExpandMore } from '@mui/icons-material'
import { useAddMember } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { NumericFormat } from 'react-number-format'
import { EditorState, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html'

type IFormInput = {
  tierName: string | null
  level: number | null
  minSpending: number | null
  minFrequency: number | null
  urlImage: string | null
  specialTier: boolean | null
  birthdayDiscount: number | null
  anniversaryDiscount: number | null
  discMinTransaction: number | null
  discBaseOn: string | null
  discBaseOnValue: number | null
  discMax: number | null
  welcomeCoin: number | null
  specialPartnerBenefit: boolean | null
  monetaryPartnerBenefit: boolean | null
  birthdayTreat: boolean | null
  coinLongevity: number | null
  priorityQueue: boolean | null
  advanceReservation: boolean | null
  valleyParking: boolean | null
  placementPriority: boolean | null
  nonMonetaryPartnerBenefit: boolean | null
  exclusiveInvitation: boolean | null
}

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

export function AddTier() {
  const router = useRouter()
  const mutation = useAddMember()
  const dispatch = useAppDispatch()
  const [specialTierMember, setSpecialTierMember] = useState<boolean>(false)
  const [rewardBasedOption, setRewardBasedOption] = useState<string | undefined | null>(undefined)
  const [birthdayDiscount, setBirthdayDiscount] = useState<boolean>(false)
  const [anniversaryDiscount, setAnniversaryDiscount] = useState<boolean>(false)
  const [discountOngkir, setDiscountOngkir] = useState<boolean>(false)
  const [welcomeCoins, setWelcomeCoins] = useState<boolean>(false)
  const [specialPartnerBenefit, setSpecialPartnerBenefit] = useState<boolean>(false)
  const [exclusivePartners, setExclusicePartners] = useState<boolean>(false)
  const [premiumBirthdayTreat, setPremiumBirhdayTreat] = useState<boolean>(false)
  const [coinsLongevity, setCoinsLongevity] = useState<boolean>(false)
  const [priorityQueue, setPriorityQueue] = useState<boolean>(false)
  const [advanceReservation, setAdvanceReservation] = useState<boolean>(false)
  const [valleyParking, setValleyParking] = useState<boolean>(false)
  const [tablePlacement, setTablePlacement] = useState<boolean>(false)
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
  } = useForm<IFormInput>({
    defaultValues: {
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
    }
  })

  const onSubmit = useCallback(
    (val: IFormInput) => {
      const varDiscMax = maxDiscOptions?.find((x: any) => x?.label === val.discMax)
      const varCoins = maxOptions?.find((x: any) => x?.label === val.coinLongevity)
      const varBasedOnOption = basedOnOptions?.find((x: any) => x?.label === val.discBaseOn)

      const birthdayDiscountObj = {
        name: 'Birthday Discount',
        row: 1,
        isActive: birthdayDiscount,
        imageUrl: birthdayDiscount === false ? null : linkImageBirthdayDisc?.data?.data?.link ?? null,
        description: birthdayDiscount === false ? null : descBirthdayDiscount.htmlValue ?? null,
        value: {
          offDiscount: birthdayDiscount === false ? null : Number(val.birthdayDiscount) ?? null
        }
      }
      const anniversaryDiscountObj = {
        name: 'Surprise Reward',
        row: 2,
        isActive: anniversaryDiscount,
        imageUrl: anniversaryDiscount === false ? null : linkImageAnniversaryDisc?.data?.data?.link ?? null,
        description: anniversaryDiscount === false ? null : descAnniversaryDiscount.htmlValue ?? null,
        value: {
          offDiscount: anniversaryDiscount === false ? null : Number(val.anniversaryDiscount) ?? null
        }
      }
      const discountOngkirObj = {
        name: 'Delivery Discount',
        row: 3,
        isActive: discountOngkir,
        imageUrl: discountOngkir === false ? null : linkImageDiscountOngkir?.data?.data?.link ?? null,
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
        imageUrl: welcomeCoins === false ? null : linkImageWelcomeCoins?.data?.data?.link ?? null,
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
        imageUrl: priorityQueue === false ? null : linkImagePriorityQueue?.data?.data?.link ?? null,
        description: priorityQueue === false ? null : descPriorityQueue.htmlValue ?? null
      }
      const advanceReservationObj = {
        name: 'Advance Reservation Without MC',
        row: 10,
        isActive: advanceReservation,
        imageUrl: advanceReservation === false ? null : linkImageAdvanceReservation?.data?.data?.link ?? null,
        description: advanceReservation === false ? null : descAdvanceReservation.htmlValue ?? null
      }
      const valleyParkingObj = {
        name: 'Vallet Parking',
        row: 11,
        isActive: valleyParking,
        imageUrl: valleyParking === false ? null : linkImageValleyParking?.data?.data?.link ?? null,
        description: valleyParking === false ? null : descValleyParking.htmlValue ?? null
      }
      const tablePlacementObj = {
        name: 'Table Placement Priority',
        row: 12,
        isActive: tablePlacement,
        imageUrl: tablePlacement === false ? null : linkImageTablePlacement?.data?.data?.link ?? null,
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
            urlImage: linkImage?.data?.data?.link ?? null,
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
                    msg: 'Success Add Master Membership'
                  })
                )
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
      exclusivePartners,
      priorityQueue,
      specialPartnerBenefit,
      tablePlacement,
      valleyParking,
      welcomeCoins,
      specialTierMember,
      linkImage,
      exclusivePartnersNonMonetary,
      reset,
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
    return (
      <Card>
        <CardHeader title='Add Tier ' titleTypographyProps={{ variant: 'h6' }} />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={tierOptions || []}
                  fullWidth
                  filterOptions={options => options}
                  renderInput={(params: any) => (
                    <TextField
                      {...params}
                      {...register('tierName', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Tier Name'
                      size='small'
                      label='Tier Name'
                      id='outlined-search'
                      color='error'
                      error={get(errors, 'tierName.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.level && <FormHelperText sx={{ color: 'error.main' }}>{errors.level.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={levelOptions || []}
                  fullWidth
                  filterOptions={options => options}
                  renderInput={(params: any) => (
                    <TextField
                      {...params}
                      {...register('level', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Level'
                      size='small'
                      label='Level'
                      id='outlined-search'
                      color='error'
                      error={get(errors, 'level.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.level && <FormHelperText sx={{ color: 'error.main' }}>{errors.level.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12} sm={6}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Min Spending'
                  placeholder='Enter Min Spending'
                  InputProps={{
                    startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                  }}
                  thousandSeparator='.'
                  decimalSeparator=','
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
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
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
                <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  sx={{ pl: 3 }}
                  control={
                    <Checkbox
                      onChange={() => {
                        setSpecialTierMember(!specialTierMember)
                      }}
                    />
                  }
                  label='Special Tier'
                />
              </Grid>
              <Grid item xs={12}>
                <Accordion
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setBirthdayDiscount(!birthdayDiscount)
                              }}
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
                          disabled={!birthdayDiscount}
                          fullWidth
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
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
                          disabled={!birthdayDiscount}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descBirthdayDiscount.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setAnniversaryDiscount(!anniversaryDiscount)
                              }}
                            />
                          }
                          label='Surprise Reward'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <TextField
                          size='small'
                          className='form-control'
                          disabled={!anniversaryDiscount}
                          label='Off Discount'
                          id='outlined-search'
                          fullWidth
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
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
                          disabled={!anniversaryDiscount}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descAnniversaryDiscount.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setDiscountOngkir(!discountOngkir)
                              }}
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
                          customInput={TextField}
                          label='Min. Transaction'
                          placeholder='Enter Min. Transaction'
                          thousandSeparator='.'
                          decimalSeparator=','
                          onValueChange={(val: any) => setValue('discMinTransaction', val.floatValue)}
                          {...register('discMinTransaction', {
                            required: discountOngkir
                          })}
                          color='error'
                          error={get(errors, 'discMinTransaction.message', '') === '' ? false : true}
                          disabled={!discountOngkir}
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
                          disabled={!discountOngkir}
                          options={basedOnOptions || []}
                          filterOptions={options => options}
                          fullWidth
                          onChange={(e, values: any) => {
                            setRewardBasedOption(values?.label)
                          }}
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('discBaseOn', {
                                required: discountOngkir
                              })}
                              className='form-control'
                              placeholder='Choose Based On'
                              size='small'
                              label='Based On'
                              id='outlined-search'
                              color='error'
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
                          disabled={discountOngkir ? false : true}
                          error={get(errors, 'discBaseOnValue.message', '') === '' ? false : true}
                        />
                        {errors?.discBaseOnValue && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            <>{errors?.discBaseOnValue?.message}</>
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={maxDiscOptions || []}
                          fullWidth
                          filterOptions={options => options}
                          disabled={discountOngkir ? false : true}
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('discMax', {
                                required: discountOngkir
                              })}
                              className='form-control'
                              placeholder='Choose Disc Max'
                              size='small'
                              label='Disc Max'
                              id='outlined-search'
                              color='error'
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
                          disabled={!discountOngkir}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descDiscountOngkir.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setWelcomeCoins(!welcomeCoins)
                              }}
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
                          disabled={!welcomeCoins}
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
                          disabled={!welcomeCoins}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descWelcomeCoin.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setSpecialPartnerBenefit(!specialPartnerBenefit)
                              }}
                            />
                          }
                          label='Special Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descSpecialPartnersBenefit.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setExclusicePartners(!exclusivePartners)
                              }}
                            />
                          }
                          label='Exclusive Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descExclusivePartners.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setPremiumBirhdayTreat(!premiumBirthdayTreat)
                              }}
                            />
                          }
                          label='Premium Birthday Treat Delivery'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descPremiumBirthdayTreat.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setCoinsLongevity(!coinsLongevity)
                              }}
                            />
                          }
                          label='Coins Longevity'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={maxOptions || []}
                          fullWidth
                          filterOptions={options => options}
                          disabled={!coinsLongevity}
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              {...register('coinLongevity', {
                                required: coinsLongevity
                              })}
                              className='form-control'
                              placeholder='Enter Expired'
                              size='small'
                              label='Expired'
                              id='outlined-search'
                              color='error'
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setPriorityQueue(!priorityQueue)
                              }}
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
                          disabled={!priorityQueue}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descPriorityQueue.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setAdvanceReservation(!advanceReservation)
                              }}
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
                          disabled={!advanceReservation}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descAdvanceReservation.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setValleyParking(!valleyParking)
                              }}
                            />
                          }
                          label='Valley Parking'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <Typography variant='body1'>Image</Typography>
                        <Dropzone
                          setLinkImage={setLinkImageValleyParking}
                          linkImage={linkImageValleyParking}
                          disabled={!valleyParking}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descValleyParking.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setTablePlacement(!tablePlacement)
                              }}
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
                          disabled={!tablePlacement}
                        />
                      </Grid>
                      <Grid item md={3} display={{ xs: 'none', md: 'block' }}></Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
                          editorState={descTablePlacement.editorState}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setExclusicePartnersNonMonetary(!exclusivePartnersNonMonetary)
                              }}
                            />
                          }
                          label='Exclusive Partners Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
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
                          control={
                            <Checkbox
                              onChange={() => {
                                setExclusiveInvitation(!exclusiveInvitation)
                              }}
                            />
                          }
                          label='Exclusive Invitation for First Released Benefit'
                        />
                      </Grid>
                      <Grid item xs={12} md={9}>
                        <EditorControlled
                          toolbarHidden={false}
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
                  <Button color='primary' type='submit' disabled={mutation?.isLoading} variant='contained'>
                    Submit
                  </Button>
                  <Button
                    variant='outlined'
                    color='secondary'
                    disabled={mutation?.isLoading}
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
    errors,
    mutation?.isLoading,
    register,
    reset,
    router,
    specialTierMember,
    rewardBasedOption,
    handleSubmit,
    onSubmit,
    advanceReservation,
    anniversaryDiscount,
    birthdayDiscount,
    coinsLongevity,
    discountOngkir,
    premiumBirthdayTreat,
    exclusiveInvitation,
    exclusivePartners,
    priorityQueue,
    specialPartnerBenefit,
    tablePlacement,
    valleyParking,
    welcomeCoins,
    exclusivePartnersNonMonetary,
    linkImage,
    setValue,
    linkImageAdvanceReservation,
    linkImageAnniversaryDisc,
    linkImageBirthdayDisc,
    linkImageDiscountOngkir,
    linkImagePriorityQueue,
    linkImageTablePlacement,
    linkImageValleyParking,
    linkImageWelcomeCoins,
    descBirthdayDiscount?.editorState,
    descAdvanceReservation?.editorState,
    descAnniversaryDiscount?.editorState,
    descDiscountOngkir?.editorState,
    descExclusiveInvitation?.editorState,
    descExclusivePartnersNonMonetary?.editorState,
    descExclusivePartners?.editorState,
    descPremiumBirthdayTreat?.editorState,
    descPriorityQueue?.editorState,
    descTablePlacement?.editorState,
    descValleyParking?.editorState,
    descWelcomeCoin?.editorState,
    descSpecialPartnersBenefit?.editorState,
    onEditorStateChange
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm1}</>
  }, [RenderForm1])
  return RenderMain
}

export default AddTier
