const formatSentence = (str: string) => {
  let result = str.toLowerCase().replace(/_/g, ' ').split(' ')
  result = result.map(word => word.charAt(0).toUpperCase() + word.slice(1))
  return result.join(' ')
}

export default formatSentence
