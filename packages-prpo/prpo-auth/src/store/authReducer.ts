import { createSlice } from '@reduxjs/toolkit'
import initialState from './authInitialState'

import { HYDRATE } from 'next-redux-wrapper'

const AuthSlice = createSlice({
  name: 'PRPO-AUTH',
  initialState,
  reducers: {
    authSetToken: (state, action) => {
      return {
        ...state,
        ...action.payload.data,
        isLogin: true,
        action: action.type
      }
    },
    authSetLogin: (state, action) => {
      return {
        ...state,
        userData: action.payload,
        isLogin: true,
        action: action.type
      }
    },
    authSetRfqToken: (state, action) => {
      return {
        ...state,
        rfq_token: action.payload
      }
    },
    authSetClearRfqToken: state => {
      return {
        ...state,
        rfq_token: {
          token: '',
          key: ''
        }
      }
    },
    authSetWhse: (state, action) => {
      const newMultitab = [
        {
          title: 'Home',
          active: true,
          link: '/home',
          id: 1,
          payload: {}
        }
      ]
      let data: any = {
        user_id: state.userData.user_id,
        user_name: state.userData.user_name,
        user_fullname: state.userData.user_fullname,
        user_email: state.userData.user_email,
        user_role: state.userData.user_role,
        user_menu: state.userData.user_menu,
        token: state.userData.token,
        user_auth_object: state?.userData?.user_auth_object,
        user_whse: action.payload,
        multitab: newMultitab
      }
      return {
        ...state,
        userData: data,
        isLogin: true,
        action: action.type
      }
    },
    authSetMultiTab: (state, action) => {
      let data: any = {
        user_id: state.userData.user_id,
        user_name: state.userData.user_name,
        user_fullname: state.userData.user_fullname,
        user_email: state.userData.user_email,
        user_role: state.userData.user_role,
        user_menu: state.userData.user_menu,
        token: state.userData.token,
        user_auth_object: state?.userData?.user_auth_object,
        user_whse: state.userData.user_whse,
        multitab: [...action.payload]
      }

      return {
        ...state,
        userData: data,
        isLogin: true,
        action: action.type
      }
    },
    authRemoveFormPayload: (state, action) => {
      let tempTab: any = []
      const initPayload = state?.userData?.multitab?.find((e: any) => e?.title === action.payload.page)
      const payloadSet = {
        id: initPayload.id,
        title: initPayload.title,
        active: initPayload.active,
        link: initPayload.link,
        payload: action.payload
      }

      state?.userData?.multitab?.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== action.payload.page ? false : true,
          link: val.link,
          payload: val.title == action.payload.page ? payloadSet : val.payload
        })
      )

      let data: any = {
        user_id: state.userData.user_id,
        user_name: state.userData.user_name,
        user_fullname: state.userData.user_fullname,
        user_email: state.userData.user_email,
        user_role: state.userData.user_role,
        user_menu: state.userData.user_menu,
        token: state.userData.token,
        user_auth_object: state?.userData?.user_auth_object,
        user_whse: state.userData.user_whse,
        multitab: tempTab
      }

      return {
        ...state,
        userData: data,
        isLogin: true,
        action: action.type
      }
    },
    authRemoveTab: (state, action) => {
      const indexOfObject = state.userData.multitab.findIndex((o: any) => {
        return o.id === action.payload.id
      })
      const indexOfTrue = state.userData.multitab.findIndex((o: any) => {
        return o.active === true
      })

      const menuAfterRfqLine = state.userData.multitab.find((o: any) => {
        return o.active === true
      })

      let tempTab: any = []
      state.userData.multitab.map((e: any, idx: number) => {
        if (action.payload.id !== e.id && !action.payload.title.includes('RFQ Line -')) {
          tempTab.push({
            title: e.title,
            active:
              indexOfObject !== state.userData.multitab.length - 1
                ? indexOfObject + 1 == idx
                  ? true
                  : false
                : indexOfObject - 1 == idx
                ? true
                : false,
            link: e.link,
            payload: e.payload ? e.payload : {},
            id: e.id
          })
        } else if (
          action.payload.id !== e.id &&
          action.payload.title.includes('RFQ Line -') &&
          action.payload.title !== e.payload.parentRfqTitle &&
          (indexOfTrue === indexOfObject ||
            (indexOfTrue === indexOfObject + 1 && menuAfterRfqLine.title.includes('RFQ Vendor Selection -')))
        ) {
          tempTab.push({
            title: e.title,
            active: idx == indexOfObject - 1 ? true : false,
            link: e.link,
            payload: e.payload ? e.payload : {},
            id: e.id
          })
        } else if (
          action.payload.id !== e.id &&
          action.payload.title.includes('RFQ Line -') &&
          (indexOfTrue >= indexOfObject + 1 || indexOfTrue < indexOfObject) &&
          (action.payload.title !== e.payload.parentRfqTitle || !e.payload.hasOwnProperty('parentRfqTitle'))
        ) {
          tempTab.push({
            title: e.title,
            active: e.active,
            link: e.link,
            payload: e.payload ? e.payload : {},
            id: e.id
          })
        }
      })

      let data: any = {
        user_id: state.userData.user_id,
        user_name: state.userData.user_name,
        user_fullname: state.userData.user_fullname,
        user_email: state.userData.user_email,
        user_role: state.userData.user_role,
        user_menu: state.userData.user_menu,
        token: state.userData.token,
        user_auth_object: state?.userData?.user_auth_object,
        user_whse: state.userData.user_whse,
        multitab: tempTab
      }

      return {
        ...state,
        userData: data,
        isLogin: true,
        action: action.type
      }
    },
    authLogout: (state, action) => {
      return {
        ...state,
        userData: {
          user_id: null,
          user_name: '',
          user_fullname: '',
          user_email: '',
          user_role: '',
          token: '',
          dept_code: '',
          user_auth_object: [],
          user_menu: [],
          multitab: [],
          user_whse: {
            default_site_code: '',
            default_whse_code: '',
            whse_list: []
          }
        },
        token: {
          refresh_token: '',
          token_type: '',
          access_token: '',
          expires_in: 0,
          error_description: 'null',
          error: 'null'
        },
        isLogin: false,
        action: action.type
      }
    }
  },
  extraReducers: {
    [HYDRATE]: (state, action) => {
      return {
        ...state,
        ...action.payload.auth
      }
    }
  }
})

export const { name, actions, reducer } = AuthSlice
