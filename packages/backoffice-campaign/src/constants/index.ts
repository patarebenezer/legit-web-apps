import { ButtonCampaignType } from 'src/types'
import { get } from 'lodash'

export const CAMPAIGN_DOMAIN = 'https://campaign.labstech.asia'

export const BUTTON_CAMPAIGN_LIST = [
  ButtonCampaignType.FOOMA,
  ButtonCampaignType.SHOPEFOOD,
  ButtonCampaignType.GOFOOD,
  ButtonCampaignType.GRABFOOD,
  ButtonCampaignType.INSTAGRAM,
  ButtonCampaignType.TIKTOK,
  ButtonCampaignType.CUSTOM
]

export const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export const BUTTON_CAMPAIGN_INITIAL_VALUE = { link: '', type: '', text: '' }
export const isFieldError = (obj: any, path: string) => get(obj, path, '') !== ''
export const getFieldErrorMessage = (obj: any, path: string): string => get(obj, path, ' ')

export const generateRandomString = () => {
  return Math.floor(Math.random() * Date.now()).toString(36)
}
