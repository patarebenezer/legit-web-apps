import { call, put, takeLatest } from 'redux-saga/effects'
import { actions as AuthActions } from '@modules/onBoarding/stores'
import { actions as BoostrapActions } from '@bootstraps/stores'
import * as AuthServices from '@modules/onBoarding/services'
import { RESPONSE_STATUS } from '@configs/Constants'
import { IPayloadAuthOnRequestToken } from '../types'

function* OnRequestOtpSaga(payload: IPayloadAuthOnRequestToken): any {
  try {
    const response = yield call(AuthServices.AuthOnRequestTokenServices, payload)

    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        yield put(AuthActions.AuthOnRequestTokenSucces(response))
        // yield put(AuthActions.AuthSetToken(response));
        yield put(
          BoostrapActions.BootstrapSetStep1({
            name: 'onBoarding',
            token: response.body
          })
        )
        break
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(AuthActions.AuthOnRequestTokenFailed(response))
        break
      case RESPONSE_STATUS.BAD_REQUEST:
        yield put(AuthActions.AuthOnRequestTokenFailed(response))
        break
      case RESPONSE_STATUS.ERROR:
        yield put(AuthActions.AuthOnRequestTokenFailed(response))
        break
      default:
    }
  } catch (error) {
    yield put(AuthActions.AuthOnRequestTokenFailed(error))
  } finally {
    // yield put(AuthActions.AuthOnRequestTokenReset({}));
  }
}

const sagas = [takeLatest(AuthActions.AuthOnRequestToken.type, OnRequestOtpSaga)]

export default sagas
