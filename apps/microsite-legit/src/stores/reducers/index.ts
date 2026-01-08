import { combineReducers } from '@reduxjs/toolkit'
import { reducer as BootstrapReducer } from '@bootstraps/stores'
import { reducer as authReducer } from '@modules/onBoarding/stores'
import { reducer as verifyNumberReducer } from '@modules/verifyNumber/stores'
import { reducer as OtpReducer } from '@modules/verifyOtp/stores'
import { reducer as RegisterReducer } from '@modules/formData/stores'

const rootReducers = combineReducers({
  bootstrap: BootstrapReducer,
  auth: authReducer,
  verify: verifyNumberReducer,
  otp: OtpReducer,
  register: RegisterReducer
})

export default rootReducers
