import { call, put, takeLatest } from 'redux-saga/effects'
import { actions as RegisterNumberActions } from '@modules/formData/stores'
import { actions as BoostrapActions } from '@bootstraps/stores'
import * as RegisterServices from '@modules/formData/services'
import { RESPONSE_STATUS } from '@configs/Constants'
import { IPayloadRegister } from '../types'
import { get, isEmpty } from 'lodash'
import { event } from 'nextjs-google-analytics'

function* RegisterOnRequestSaga(payload: IPayloadRegister): any {
  try {
    const response = yield call(RegisterServices.RegisterOnRequestServices, payload)
    if (!response) {
      return
    }
    console.log('response>>sagas', response)
    event('RegisterOnRequestSaga', {
      category: 'register_member',
      label: JSON.stringify(response.data)
    })
    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        const objIsEmpty = isEmpty(get(response, 'body.data'))
        console.log('response>objIsEmpty', objIsEmpty)
        yield put(RegisterNumberActions.RegisterOnRequestSucces(response))
        if (!objIsEmpty) {
          yield put(
            BoostrapActions.BootstrapSetStep4({
              name: 'registerMember',
              fullname: payload.payload.fullname,
              email: payload.payload.email,
              dateOfBirth: payload.payload.dateOfBirth,
              pin: get(response, 'body.pin')
            })
          )
          event('RegisterOnRequestSagaSuccess', {
            category: 'register_member',
            label: JSON.stringify(response?.data)
          })
          break
        }

        yield put(RegisterNumberActions.RegisterOnRequestFailed(response))
        break
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response))
        break
      case RESPONSE_STATUS.ERROR:
        event('RegisterOnRequestSagaFailed', {
          category: 'register_member',
          label: JSON.stringify(response?.data)
        })
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response))
        break
      case RESPONSE_STATUS.BAD_REQUEST:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response))
        break
      default:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response))
        break
    }
  } catch (error) {
    console.log('response>>sagas', error)
    yield put(RegisterNumberActions.RegisterOnRequestFailed(error))
  }
}

const sagas = [takeLatest(RegisterNumberActions.RegisterOnRequest.type, RegisterOnRequestSaga)]

export default sagas
