const fileReader = (file: Blob): Promise<string> => {
  const fileReader = new FileReader()

  return new Promise((resolve, reject) => {
    fileReader.onerror = () => {
      fileReader.abort()
      reject(new Error('Problem parsing file'))
    }

    fileReader.onload = () => {
      resolve(fileReader.result as string)
    }

    fileReader.readAsText(file)
  })
}

export default fileReader
