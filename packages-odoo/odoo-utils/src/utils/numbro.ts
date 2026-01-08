import numbro from 'numbro'

function Numbro(locale = 'id') {
  numbro.registerLanguage({
    languageTag: 'id-ID',
    delimiters: {
      thousands: '.',
      decimal: ','
    },
    abbreviations: {
      thousand: 'rb',
      million: 'jt',
      billion: 'm',
      trillion: 't'
    },
    ordinal: number => (number === 1 ? 'pertama' : `ke${number}`),
    currency: {
      symbol: 'Rp',
      position: 'prefix',
      code: 'IDR'
    },
    currencyFormat: {
      thousandSeparated: true
    },
    formats: {
      fourDigits: {
        totalLength: 4,
        spaceSeparated: false,
        average: false
      },
      fullWithTwoDecimals: {
        output: 'currency',
        mantissa: 2,
        thousandSeparated: true,
        spaceSeparated: false
      },
      fullWithTwoDecimalsNoCurrency: {
        optionalMantissa: true,
        mantissa: 2,
        thousandSeparated: true
      },
      fullWithNoDecimals: {
        optionalMantissa: true,
        output: 'currency',
        spaceSeparated: false,
        thousandSeparated: true,
        mantissa: 2
      }
    }
  })

  const defaultTag = locale === 'id' || locale === 'IDR' ? 'id-ID' : 'en-US'
  const fallbackTag = defaultTag === 'id-ID' ? 'en-US' : 'id-ID'

  numbro.setLanguage(defaultTag, fallbackTag)

  return numbro
}

function formatCurrency(value: string, locale = 'id') {
  const val = Numbro(locale)
  if (value == null) {
    return undefined
  }
  try {
    return val(parseFloat(value)).format({
      thousandSeparated: true,
      mantissa: 0
    })
  } catch (e) {
    return value
  }
}

function unformatCurrency(value: string, locale = 'id') {
  const val = Numbro(locale)
  if (value == null) {
    return undefined
  }
  try {
    return val.unformat(value, {
      thousandSeparated: true,
      mantissa: 0
    })
  } catch (e) {
    return value
  }
}

function formatDecimal(value: string, decimal = 2) {
  const val = Numbro('id')
  if (value == null) {
    return undefined
  }
  try {
    return val(parseFloat(value)).format({
      thousandSeparated: true,
      mantissa: decimal
    })
  } catch (e) {
    return value
  }
}

function formatDecimal2(value: any, decimal = 2, locale = 'id', thousandSeparated = true) {
  const val = Numbro(locale)
  if (value == null) {
    return undefined
  }
  try {
    return val(parseFloat(value)).format({
      thousandSeparated,
      mantissa: /\.0+$/.test(value) ? 0 : decimal
    })
  } catch (e) {
    return value
  }
}

const convertToShortForm = (n: number) => {
  if (n < 1e3) return n
  if (n >= 1e3 && n < 1e6) return `${formatDecimal2((n / 1e3).toFixed(1), 1)}K`
  if (n >= 1e6 && n < 1e9) return `${formatDecimal2((n / 1e6).toFixed(1), 1)}M`
  if (n >= 1e9 && n < 1e12) return `${formatDecimal2((n / 1e9).toFixed(1), 1)}B`
  if (n >= 1e12) return `${formatDecimal2((n / 1e12).toFixed(1), 1)}T`
}

export default { formatCurrency, unformatCurrency, formatDecimal, formatDecimal2, convertToShortForm }
