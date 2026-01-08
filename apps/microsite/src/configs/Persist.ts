import { encryptTransform } from 'redux-persist-transform-encrypt'
import { createBlacklistFilter } from 'redux-persist-transform-filter'
import storage from 'redux-persist/lib/storage'

const encryptor: any = encryptTransform({
  secretKey: 'ECDB4E66-3D52-4D70-B0DE-D4AA6B7BB591',
  onError: function (error) {
    console.error(`createEncryptor error ${error}`)
  }
})

const saveAuthSubsetBlacklistFilter = createBlacklistFilter('', [])

const PERSIST = {
  active: true,
  reducerVersion: '1.0',
  storeConfig: {
    key: 'root',
    storage,
    whitelist: ['auth', 'verify'],
    transforms: [saveAuthSubsetBlacklistFilter, encryptor]
  }
}

export default PERSIST
