const srcToFile = async (src: string, fileName: string) => {
  const mimeType = src.split(',')[0].split(':')[1].split(';')[0]
  const blobObj = await fetch(src).then(res => res.blob())
  const fileObj = new File([blobObj], fileName, { type: mimeType, lastModified: Date.now() })
  return fileObj
}

export default srcToFile
