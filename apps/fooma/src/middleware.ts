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
  const isDeviceId = request.cookies.has('deviceID') // => true
  const response = NextResponse.next()

  if (!isDeviceId) {
    const device_id = uuidv4()
    response.cookies.set('deviceID', device_id)
  }

  const url = request.nextUrl.clone()

  if (request.method === 'HEAD' && url.pathname === '/') {
    return new Response(null, { status: 200 })
  }

  if (url.pathname === '/') {
    const uri = decodeURIComponent(url.search.replace(/\/\s*%.*?url=/g, '').replace(/order.*$/, 'order'))
    const uris = uri.replace(/\?af.*?&url=/g, '')
    const urls = uris.replace(/order.*$/, 'order')
    url.pathname = urls
    return NextResponse.rewrite(url)
  }
  return response
}
