export type DateFormatting = {
  localeMatcher?: 'best fit' | 'lookup'
  weekday?: 'long' | 'short' | 'narrow'
  era?: 'long' | 'short' | 'narrow'
  year?: 'numeric' | '2-digit'
  month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow'
  day?: 'numeric' | '2-digit'
  hour?: 'numeric' | '2-digit'
  minute?: 'numeric' | '2-digit'
  second?: 'numeric' | '2-digit'
  timeZoneName?: 'long' | 'short'
  formatMatcher?: 'best fit' | 'basic'
  hour12?: boolean

  /**
   * Timezone string must be one of IANA. UTC is a universally required recognizable value
   */
  timeZone?: 'UTC' | string
  dateStyle?: 'full' | 'long' | 'medium' | 'short'
  timeStyle?: 'full' | 'long' | 'medium' | 'short'
  calendar?:
    | 'buddhist'
    | 'chinese'
    | ' coptic'
    | 'ethiopia'
    | 'ethiopic'
    | 'gregory'
    | ' hebrew'
    | 'indian'
    | 'islamic'
    | 'iso8601'
    | ' japanese'
    | 'persian'
    | 'roc'
  dayPeriod?: 'narrow' | 'short' | 'long'
  numberingSystem?:
    | 'arab'
    | 'arabext'
    | 'bali'
    | 'beng'
    | 'deva'
    | 'fullwide'
    | ' gujr'
    | 'guru'
    | 'hanidec'
    | 'khmr'
    | ' knda'
    | 'laoo'
    | 'latn'
    | 'limb'
    | 'mlym'
    | ' mong'
    | 'mymr'
    | 'orya'
    | 'tamldec'
    | ' telu'
    | 'thai'
    | 'tibt'
  hourCycle?: 'h11' | 'h12' | 'h23' | 'h24'
  fractionalSecondDigits?: 0 | 1 | 2 | 3
}

interface MonthYear {
  year: number
  month: number
}

interface Fns {
  cardType(_cardNumber: string): string
  formatCardNumber(_cardNumber: string): string
  validateCardNumber(_cardNumber: string): boolean
  validateCardCVC(_cvc: string, _type?: string): boolean
  validateCardExpiry(_monthYear: string, _year?: string): boolean
  cardExpiryVal(_monthYear: string | HTMLInputElement): MonthYear
}

export type PaymentTypes = {
  fns: Fns
  formatCardCVC(_elem: HTMLInputElement): HTMLInputElement
  restrictNumeric(_elem: HTMLInputElement): HTMLInputElement
  formatCardNumber(_elem: HTMLInputElement): HTMLInputElement
  formatCardExpiry(_elem: HTMLInputElement): HTMLInputElement
}
