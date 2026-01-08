import { UseMutationResult } from '@tanstack/react-query'
import * as odooAuth from '../../../odoo-auth/src/index'

const refreshToken = (mutation: UseMutationResult<any, unknown, string, unknown>, token: string, dispatch: any) => {
  mutation.mutate(token, {
    onSuccess: (data: any) => {
      if (data) {
        dispatch(odooAuth.CoreAuthActions.updateToken(data.access_token))
      }
    },
    onError: (err: any) => {
      console.log(err)
    }
  })
}

export default refreshToken
