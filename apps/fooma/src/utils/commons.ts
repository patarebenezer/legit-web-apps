/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable prefer-regex-literals */
import { useEffect, useRef } from 'react'
import { monthName } from './constants'

export function usePrevious(value: any) {
  const ref = useRef()
  useEffect(() => {
    ref.current = value
  })
  return ref.current
}

export const useMount = (func: any | undefined) => useEffect(() => func(), [])

export function isFacebookApp() {
  const ua = navigator.userAgent || navigator.vendor
  return ua.indexOf('FBAN') > -1 || ua.indexOf('FBAV') > -1
}

export function isMobileBrowser() {
  const toMatch = [/Android/i, /iPhone/i, /BlackBerry/i, /Windows Phone/i]

  return toMatch.some(toMatchItem => {
    return navigator.userAgent.match(toMatchItem)
  })
}

export async function toBase64(file: any) {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = error => reject(error)
  })
}

export function toUpperCaseSentence(words = '') {
  try {
    const finalSentence = words.toLowerCase().replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase())
    return finalSentence
  } catch (e) {
    return ''
  }
}

export function isWhiteSpace(value: string) {
  const reWhiteSpace = new RegExp(/^\s+$/)
  if (reWhiteSpace.test(value)) {
    return true
  }
  return false
}

export function tuncateText(text = '', max = 20) {
  if (text.length > max) {
    return text.substring(0, max) + '...'
  } else {
    return text
  }
}

//= parseOperator("0889014745");
export function parseOperator(phone: string) {
  var OperatorPrefix: any = {
    telkomsel: ['0812', '0813', '0821', '0822', '0852', '0853', '0823', '0851'],
    indosat: ['0814', '0815', '0816', '0855', '0856', '0857', '0858'],
    tri: ['0895', '0896', '0897', '0898', '0899'],
    smartfren: ['0881', '0882', '0883', '0884', '0885', '0886', '0887', '0888', '0889'],
    xl: ['0817', '0818', '0819', '0859', '0877', '0878'],
    axis: ['0838', '0831', '0832', '0833'],
    bolt: ['0999', '0998']
  }

  if (phone.length > 13)
    return {
      operator: null
    }

  for (var name in OperatorPrefix) {
    var _operator = OperatorPrefix[name]

    for (var index in _operator) {
      if (phone.startsWith(_operator[index]))
        return {
          operator: name,
          prefix: _operator[index],
          phone: phone
        }
    }
  }

  return {
    operator: null
  }
}

export function ShowNumberPhoneSplit(phone: string) {
  return phone.slice(0, 3).concat(' ').concat(phone.slice(3, 7)).concat(' ').concat(phone.slice(7, 12))
}

const browserVersion = (userAgent: any, regex: any) => {
  return userAgent.match(regex) ? userAgent.match(regex)[2] : null
}

export const getBrowser: () => string = () => {
  const userAgent = navigator.userAgent
  let browser = 'unkown'
  // Detect browser name
  browser = /ucbrowser/i.test(userAgent) ? 'UCBrowser' : browser
  browser = /edg/i.test(userAgent) ? 'Edge' : browser
  browser = /googlebot/i.test(userAgent) ? 'GoogleBot' : browser
  browser = /chromium/i.test(userAgent) ? 'Chromium' : browser
  browser = /firefox|fxios/i.test(userAgent) && !/seamonkey/i.test(userAgent) ? 'Firefox' : browser
  browser = /; msie|trident/i.test(userAgent) && !/ucbrowser/i.test(userAgent) ? 'IE' : browser
  browser =
    /chrome|crios/i.test(userAgent) && !/opr|opera|chromium|edg|ucbrowser|googlebot/i.test(userAgent)
      ? 'Chrome'
      : browser
  browser =
    /safari/i.test(userAgent) && !/chromium|edg|ucbrowser|chrome|crios|opr|opera|fxios|firefox/i.test(userAgent)
      ? 'Safari'
      : browser
  browser = /opr|opera/i.test(userAgent) ? 'Opera' : browser

  // detect browser version
  switch (browser) {
    case 'UCBrowser':
      return `${browser}/${browserVersion(userAgent, /(ucbrowser)\/([\d]+)/i)}`
    case 'Edge':
      return `${browser}/${browserVersion(userAgent, /(edge|edga|edgios|edg)\/([\d]+)/i)}`
    case 'GoogleBot':
      return `${browser}/${browserVersion(userAgent, /(googlebot)\/([\d]+)/i)}`
    case 'Chromium':
      return `${browser}/${browserVersion(userAgent, /(chromium)\/([\d]+)/i)}`
    case 'Firefox':
      return `${browser}/${browserVersion(userAgent, /(firefox|fxios)\/([\d]+)/i)}`
    case 'Chrome':
      return `${browser}/${browserVersion(userAgent, /(chrome|crios)\/([\d]+)/i)}`
    case 'Safari':
      return `${browser}/${browserVersion(userAgent, /(safari)\/([\d]+)/i)}`
    case 'Opera':
      return `${browser}/${browserVersion(userAgent, /(opera|opr)\/([\d]+)/i)}`
    case 'IE':
      const version = browserVersion(userAgent, /(trident)\/([\d]+)/i)
      // IE version is mapped using trident version
      // IE/8.0 = Trident/4.0, IE/9.0 = Trident/5.0
      return version ? `${browser}/${parseFloat(version) + 4.0}` : `${browser}/7.0`
    default:
      return `unknown/0.0.0.0`
  }
}

export const formatData: (_val: string, _complete?: boolean) => string = (_val: string, _complete?: boolean) => {
  return (
    _val
      ?.split('T')?.[0]
      ?.split('-')
      ?.reverse()
      ?.map((_el: string, _idx: number) => (_idx === 1 ? monthName[+_el - 1] : _el))
      ?.join(' ') ?? '' + (_complete ? _val?.split('T')?.[1]?.slice(0, 5) + ' WIB' : '')
  )
}

export const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}
