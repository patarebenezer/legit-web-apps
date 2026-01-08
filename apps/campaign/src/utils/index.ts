export const validateURL = (urlString: string) => {
  let url: URL
  try {
    url = new URL(urlString)
  } catch (e) {
    return false
  }
  return url.protocol === 'http:' || url.protocol === 'https:'
}

export const handleURL = (urlString: string) => {
  const isValidURL = validateURL(urlString)

  return isValidURL ? urlString : `//${urlString}`
}
