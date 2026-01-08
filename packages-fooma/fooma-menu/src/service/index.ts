import { CoreUtilsHttpClient } from '@fooma/utils'
import * as TYPE from '../types'

// /core/brand/{brandId}
export const getBrandInfo = (params: TYPE.IPayloadGetBrandInfo) => {
  return CoreUtilsHttpClient.getData(`/core/brand/${params?.brandId}`, {
    ...params
  })
}
// core/outlet/homepage/{outletCode}/{companyCode}/{dataTransId}/DineIn
export const getListDineInMenu = (params: TYPE.IPayloadGetListDineInMenu) => {
  return CoreUtilsHttpClient.getData(
    `core/outlet/homepage/${params.outletCode}/${params.companyCode}/${params.dataTransId}/DineInV2`
  )
}
// core/outlet/{outletCode}/payments
export const getListPayment = (params: TYPE.IPayloadGetListPayment) => {
  return CoreUtilsHttpClient.getData(`/core/outlet/${params.outletCode}/payments`)
}
// core/outlet/code/{outletCode}
export const getOutletId = (params: TYPE.IPayloadGetOutletId) => {
  return CoreUtilsHttpClient.getData(`core/outlet/code/${params.outletCode}`)
}
// core/product/{productId}/variant?isDelivery=false&outletId=11834
export const getDetailProductWithVariant = (params: TYPE.IPayloadGetListDineInVariant) => {
  return CoreUtilsHttpClient.getData(
    `core/product/v2/${params.productId}/variant?isDelivery=false&outletId=${params.outletId}&visitPurpose=${params?.visitPurpose}&visitPurposeId=${params?.visitPurposeId}`
  )
}
// core/product/recommendation?outletCode=PBEP&transactionTypeValue=delivery'
export const getRecommendation = (params: TYPE.IPayloadRecommendation) => {
  return CoreUtilsHttpClient.getData(
    `core/product/recommendation/v2?outletCode=${params?.outletCode}&transactionTypeValue=${params?.visitPurpose}&visitPurposeId=${params?.visitPurposeId}`
  )
}
// /order
export const orderMenu = (params: TYPE.IPayloadOrderMenu) => {
  return CoreUtilsHttpClient.postData('/order', { ...params })
}
// /order/{transId}/transId/{companyCode}
export const getStatusTransId = (params: TYPE.IPayloadGetStatusTransId) => {
  return CoreUtilsHttpClient.getData(`/order/${params?.transId}/transId/${params?.companyCode}`)
}
// /order/cart
export const getAllCart = (params: TYPE.IPayloadAllCart) => {
  const query = [
    params.transID ? '?transID=' + params.transID : '',
    params.filterByTransID ? '&filterByTransID=' + params.filterByTransID : '',
    params.transactionTypeValue ? '&transactionTypeValue=' + params.transactionTypeValue : ''
  ]

  return CoreUtilsHttpClient.getData(`/order/cart${query.filter(e => e !== '').join('')}`)
}
// /order/cart/summary
export const getCartSummary = (params: TYPE.IPayloadCartSummary) => {
  const query = [
    params.transID ? '?transID=' + params.transID : '',
    params.filterByTransID ? '&filterByTransID=' + params.filterByTransID : ''
  ]

  return CoreUtilsHttpClient.getData(`/order/cart/summary${query?.join('')}`)
}
// /order/cart/{cartId}/item
export const getDetailCart = (params: TYPE.IPayloadGetDetailCart) => {
  return CoreUtilsHttpClient.getData(`/order/cart/${params.cartId}/item`)
}
// /order/cart/{cartId}/priceTotal
export const getPriceTotal = (params: TYPE.IPayloadGetPriceTotal) => {
  return CoreUtilsHttpClient.getData(`/order/cart/${params.cartId}/priceTotal`)
}

// /order/cart/hangingButton?fetchByTransID=${transId}&filterByTransID=${transId}&mustCalculate=${mustCalculate}&outletId=${outletId}&statuses=${statutesSubmitted}&statuses=${statutesWaiting}&transactionTypeValues=${transactionTypeValues}
export const getHangingData = (params: TYPE.IPayloadHangingData) => {
  if (params.lifestyle) {
    return CoreUtilsHttpClient.getData(
      `/order/cart/hangingButton?fetchByTransID=${params?.transId}&filterByTransID=${params?.transId}&mustCalculate=${params?.mustCalculate}&outletId=${params?.outletId}&statuses=${params?.statutesSubmitted}&transactionTypeValues=${params?.transactionTypeValues}`
    )
  } else {
    return CoreUtilsHttpClient.getData(
      `/order/cart/hangingButton?fetchByTransID=${params?.transId}&filterByTransID=${params?.transId}&mustCalculate=${params?.mustCalculate}&outletId=${params?.outletId}&statuses=${params?.statutesSubmitted}&statuses=${params?.statutesWaiting}&transactionTypeValues=${params?.transactionTypeValues}`
    )
  }
}

// /order/addToCart
export const postAddToCartDineIn = async (params: TYPE.IPayloadPostAddToCardDineIn) => {
  return await CoreUtilsHttpClient.postData('/order/addToCart', { ...params })
}
// /order/cart/cartItem/{cartItemId}
export const getDetailCartItem = (params: TYPE.IPayloadGetDetailCartItem) => {
  return CoreUtilsHttpClient.getData(`/order/cart/cartItem/${params.cartItemId}`)
}
// /order/cart/cartItem/{cartItemId}
export const updateCartItem = (params: TYPE.IPayloadUpdateDetailCartItem) => {
  return CoreUtilsHttpClient.putData(`/order/addToCart`, { ...params })
}
// /order/cart/cartItem/{cartItemId}
export const cartDeleteCartItem = (params: TYPE.IPayloadDeleteItemCart) => {
  return CoreUtilsHttpClient.deleteData(`/order/cart/cartItem/${params.cartItemId}`)
}
// /order/cart/cartItem/{cartItemId}/qty
export const cartUpdateCartQty = (params: TYPE.IPayloadUpdateCartQty) => {
  return CoreUtilsHttpClient.putData(`/order/cart/cartItem/${params.cartItemId}/qty`, {
    ...params
  })
}
// /order/{transID}
export const paymentStatus = (params: TYPE.IPayloadPaymentStatus) => {
  return CoreUtilsHttpClient.getData(`/order/${params.transID}`, {
    ...params
  })
}
// /order/pwa/afterPaid?transId}
export const afterPaidLifestyle = (transId: string) => {
  return CoreUtilsHttpClient.getData(`/order/pwa/afterPaid?transId=${transId}`)
}
// /order/payment
export const orderPayment = (params: TYPE.IPayloadOrderPayment) => {
  return CoreUtilsHttpClient.postData('/order/payment', { ...params })
}
// /order/payment/{transId}/status
export const paymentStatusOnline = (params: TYPE.IPayloadPaymentStatus) => {
  return CoreUtilsHttpClient.getData(`/order/payment/${params?.transID}/status`)
}
// /order/payment/{transId}/cancel
export const cancelPaymentOnline = (params: TYPE.IPayloadCancelPayment) => {
  return CoreUtilsHttpClient.postData(`/order/payment/${params?.transId}/cancel`)
}
// /order/payment/{transId}/{mobilePhoneNumber}/ebill
export const sendEBill = (params: TYPE.IPayloadSendEBill) => {
  return CoreUtilsHttpClient.getData(`/order/payment/${params?.transId}/${params?.mobilePhoneNumber}/ebill`)
}
export const getSummaryPotentialCoins = (params: TYPE.IPayloadGetSummaryPotentialCoins) => {
  return CoreUtilsHttpClient.postData('/loyalty/coin/potency/summary-page', {
    ...params
  })
}

export const getPotentialCoins = (params: any) => {
  return CoreUtilsHttpClient.postData('/loyalty/coin/potency/pdp', {
    ...params
  })
}

export const getCalculatePriceTotal = (params: any) => {
  return CoreUtilsHttpClient.postData('/order/calculator/calculatePriceTotal', {
    ...params
  })
}

export const getMyOrderDetail = (cartId: string) => {
  return CoreUtilsHttpClient.getData(`/order/me/${cartId}`)
}

export const getAllFeedbackTag = () => {
  return CoreUtilsHttpClient.getData(`/order/feedback-tag/all`)
}

export const submitFeedback = (params: TYPE.IPayloadSubmitFeedback) => {
  return CoreUtilsHttpClient.postData('/order/feedback', { ...params })
}

export const getOnlinePaymentStatus = (transId: string) => {
  return CoreUtilsHttpClient.getData(`/order/payment/${transId}/status`)
}

export const getCashierPaymentStatus = (transId: string) => {
  return CoreUtilsHttpClient.getData(`/order/${transId}`)
}

export const getCountryCodes = () => {
  return CoreUtilsHttpClient.getData('/core/country')
}

export const getPotencyCoin = (params: { cartId: string }) => {
  return CoreUtilsHttpClient.postData('/loyalty/coin/potency', params)
}

export const getSyncOrder = (params: TYPE.IPayloadGetSyncOrder) => {
  return CoreUtilsHttpClient.postData('/order/scanQr/syncOrder', params)
}

export const postDeleteCart = (params: TYPE.IPayloadDeleteCart) => {
  return CoreUtilsHttpClient.deleteData('/order/cart', { data: params })
}

export function getDownloadTransaction(payload: TYPE.IPayloadDowloadEbill) {
  return CoreUtilsHttpClient.getData(`order/payment/${payload?.transId}/download`)
}

export function getConfig() {
  return CoreUtilsHttpClient.getData('config')
}
export function putMemberLifeStyle(params: TYPE.IPayloadApplyMember) {
  return CoreUtilsHttpClient.putData('order/member', {
    ...params
  })
}

export const getGuestQuestion = (params: TYPE.IParamsGetGuestQuestion) => {
  return CoreUtilsHttpClient.getData(`survey/guest/${params?.companyCode}/${params?.outletCode}/${params?.transId}`)
}

export const getPopUp = (params: TYPE.IParamsGetPopUp) => {
  return CoreUtilsHttpClient.getData(`core/pwa/popUp/${params?.brandId}/${params?.outletId}?invalidate=true`)
}
