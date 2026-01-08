/* eslint-disable react/no-unescaped-entities */
import * as COMPONENT from '@components/index'

export default function FourOhFour() {
  return (
    <COMPONENT.BaseContainer>
      <div className='py-3'>
        <div className='flex items-end gap-2 mb-2'>
          <COMPONENT.TextLLL variant='white/100' type='medium'>
            Sorry, we couldn't find the page you were looking for. Either the URL has expired or you scanned the QR the
            bad one. We recommend that you re-scan the QR code provided.
          </COMPONENT.TextLLL>
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}
