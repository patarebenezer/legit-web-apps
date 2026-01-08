import { NextResponse, NextRequest } from 'next/server';

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export function middleware(request: NextRequest) {
  const isDeviceId = request.cookies.has('deviceIDMiddleware'); // => true
  const response = NextResponse.next();

  if (!isDeviceId) {
    const device_id = uuidv4();

    response.cookies.set('deviceIDMiddleware', device_id);
  }

  const url = request.nextUrl.clone();
  if (url.pathname === '/') {
    url.pathname = '/home';
    return NextResponse.redirect(url);
  }

  return response;
}
