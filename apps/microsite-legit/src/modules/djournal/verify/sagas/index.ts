import { call, put, takeLatest } from 'redux-saga/effects'
import { actions as VerifyNumberActions } from '@modules/verifyNumber/stores'
import { actions as BoostrapActions } from '@bootstraps/stores'
import * as VerifyNumberServices from '@modules/verifyNumber/services'
import { RESPONSE_STATUS } from '@configs/Constants'
import { IPayloadVerifyNumberOnRequest } from '../types'
import { get } from 'lodash'

import { event } from 'nextjs-google-analytics'

function* VerifyNumberOnRequestSaga(payload: IPayloadVerifyNumberOnRequest): any {
  try {
    const response = yield call(VerifyNumberServices.VerifyNumberOnRequestServices, payload)
    event('VerifyNumberOnRequestSaga', {
      category: 'verify_number',
      label: JSON.stringify(response.data)
    })
    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        yield put(VerifyNumberActions.VerifyNumberOnRequestSucces(response))
        yield put(
          BoostrapActions.BootstrapSetStep2({
            name: 'verifyMember',
            phoneNumber: payload.payload.phoneNumber,
            token: get(response, 'body.data.checkPhoneNumber.token', ''),
            status: get(response, 'body.data.checkPhoneNumber.status', '')
          })
        )
        event('VerifyNumberOnRequestSucces', {
          category: 'verify_number_success',
          label: payload.payload.phoneNumber
        })
        break
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(VerifyNumberActions.VerifyNumberOnRequestFailed(response))
        break
      case RESPONSE_STATUS.ERROR:
        yield put(VerifyNumberActions.VerifyNumberOnRequestFailed(response))
        break
      case RESPONSE_STATUS.BAD_REQUEST:
        event('VerifyNumberOnRequestFailed', {
          category: 'verify_number_failed',
          label: payload.payload.phoneNumber
        })
        yield put(VerifyNumberActions.VerifyNumberOnRequestFailed(response))
        break
      default:
        yield put(VerifyNumberActions.VerifyNumberOnRequestFailed(response))
        break
    }
  } catch (error) {
    yield put(VerifyNumberActions.VerifyNumberOnRequestFailed(error))
  }
}

const sagas = [takeLatest(VerifyNumberActions.VerifyNumberOnRequest.type, VerifyNumberOnRequestSaga)]

export default sagas
