interface IParams {
  documents: Array<{
    src: string
    file: File | null
    isAlreadyUploaded: boolean
    imageId: string | null
  }>
  uploadFunc: (_param: { file: File; fileName: string }) => Promise<any>
}

const uploadAll = (params: IParams) => {
  const { documents, uploadFunc } = params

  return Promise.all(
    documents.map(async document => {
      if (document.isAlreadyUploaded) {
        return {
          documentUrl: document.imageId || document.src,
          documentType: document.file?.type.split('/')[1].toUpperCase() as string,
          documentThumbnailUrl: document.imageId || document.src
        }
      }
      const response = await uploadFunc({
        file: document.file as File,
        fileName: document.file?.name as string
      })
      if (!response) return Promise.reject('Error Uploading Files')
      return {
        documentUrl: response?.data.data.id as string,
        documentType: document.file?.type.split('/')[1].toUpperCase() as string,
        documentThumbnailUrl: response?.data.data.id as string
      }
    })
  )
}

export default uploadAll
