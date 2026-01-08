import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function middleware(request: NextRequest) {
  const isDeviceId = request.cookies.has('deviceIDBO') // => true
  const response = NextResponse.next()

  if (!isDeviceId) {
    const device_id = uuidv4()
    console.log('device_id', device_id)
    response.cookies.set('deviceIDBO', device_id)
  }

  const url = request.nextUrl.clone()
  if (url.pathname === '/') {
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return response
}
