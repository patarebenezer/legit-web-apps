import { useEffect } from 'react'
// import { AppDispatch, AppState } from '@configs/Store'

// export const useAppDispatch: () => AppDispatch = useDispatch
// export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector

export const useCameraPermission = (cb: (_status: string, _args: string) => void) => {
  useEffect(() => {
    const permissionName = 'camera' as PermissionName
    navigator.permissions.query({ name: permissionName }).then(result => {
      if (result?.state === 'granted') {
        cb(result?.state, '')
      }

      result.onchange = evt => {
        const target = evt.currentTarget as PermissionStatus

        cb(target.state, 'STATE_CHANGED')
      }
    })
  }, [cb])
}
