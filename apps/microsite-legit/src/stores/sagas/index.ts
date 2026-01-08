import { all } from 'redux-saga/effects'

import AuthSaga from '@modules/onBoarding/sagas'
import verifyNumbersagas from '@modules/verifyNumber/sagas'
import Otpsagas from '@modules/verifyOtp/sagas'
import RegisterSagas from '@modules/formData/sagas'

function* rootSagas() {
  yield all([...AuthSaga, ...verifyNumbersagas, ...Otpsagas, ...RegisterSagas])
}

export default rootSagas
