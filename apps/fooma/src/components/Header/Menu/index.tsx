import clsx from 'classnames'
import Image from 'next/image'
import { useMemo } from 'react'
import { CoreUtilsCookies } from '@fooma/utils'
import { appVersion } from '@utils/constants'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({
  activeMenu,
  brandLogo,
  outletName,
  isScrolled,
  actionOpenMenu,
  onClickCart,
  onSearch
}) => {
  const isStayDownloadFooma = CoreUtilsCookies.getCookie('isStayDownloadFooma')

  const renderMain = useMemo(() => {
    return (
      <>
        <div
          className={clsx(
            'sticky z-10 bg-scaffold-50 backdrop-blur-md h-full pb-4',
            isStayDownloadFooma ? 'top-14' : 'top-0'
          )}
        >
          <div
            className={clsx(
              'relative w-full h-full flex justify-between items-center px-5 py-2 gap-3',
              isScrolled && 'transition-colors ease-in-out delay-150'
            )}
          >
            <div className='flex items-center'>
              <div>
                <div
                  className={clsx(
                    'flex items-center gap-2 transition-opacity ease-in-out delay-150',
                    isScrolled ? 'opacity-1' : 'opacity-0'
                  )}
                >
                  <Image src={SVG.LocationPoint} alt='' width={24} height={24} />
                  <div>
                    <COMPONENT.TextL variant='white/100' type='medium'>
                      {outletName?.split(',')?.[0]}
                    </COMPONENT.TextL>
                    <COMPONENT.TextM variant='white/50' type='regular'>
                      {outletName?.split(',')?.[1]}
                    </COMPONENT.TextM>
                  </div>
                </div>

                <div
                  className={clsx(
                    'absolute inset-0 ml-5 flex gap-2 items-center transition-opacity ease-in-out delay-150',
                    isScrolled ? 'opacity-0' : 'opacity-1'
                  )}
                >
                  <Image className={clsx('object-contain')} src={SVG.IsmayaXFooma} alt='' width={150} height={32} />
                  <COMPONENT.TextS variant='white/100' type='regular'>
                    v{appVersion}
                  </COMPONENT.TextS>
                </div>
              </div>
            </div>

            <div className='z-10 flex gap-4 flex-none'>
              <div className='flex-none rounded-2xl bg-white-5 p-2'>
                <div className='flex'>
                  <Image src={SVG.SearchIcon} alt='' width={24} height={24} onClick={onSearch} />
                </div>
              </div>
              <div className='flex-none rounded-2xl bg-white-5 p-2'>
                <div className='flex'>
                  <Image src={SVG.CartIcon} alt='' width={24} height={24} onClick={onClickCart} />
                </div>
              </div>
            </div>
          </div>

          <div
            className={clsx(
              'w-full h-12 px-5',
              isScrolled > 128 ? 'transition-colors ease-in-out delay-150' : 'hidden'
            )}
          >
            <button
              className='relative w-full h-full flex justify-between bg-white-5 items-center px-5 rounded-2xl'
              onClick={_e => {
                _e?.preventDefault()
                actionOpenMenu()
              }}
            >
              <div className='text-left'>
                <COMPONENT.TextL variant='white/100' type='bold'>
                  {activeMenu || 'Category Menu'}
                </COMPONENT.TextL>
              </div>
              <Image
                src={SVG.ChevronDown}
                alt=''
                width={24}
                height={24}
                onError={(e: any) => (e.target.style.display = 'none')}
              />
            </button>
          </div>
        </div>

        <div className={clsx('px-5 flex items-center gap-4')}>
          <div className='relative w-14 aspect-square rounded-2xl bg-white-5'>
            {brandLogo && (
              <Image
                layout='fill'
                src={brandLogo}
                className='scale-75 object-contain'
                alt=''
                onError={(e: any) => (e.target.style.display = 'none')}
              />
            )}
          </div>
          <div>
            <COMPONENT.TextL variant='white/100' type='bold'>
              {outletName?.split(',')?.[0]}
            </COMPONENT.TextL>
            <COMPONENT.TextM variant='white/50' type='regular'>
              {outletName?.split(',')?.[1]}
            </COMPONENT.TextM>
          </div>
        </div>

        <Image className='my-4' src={SVG.Divider} alt='' />

        <div className='w-full h-12 px-5'>
          <button
            className='relative w-full h-full flex justify-between items-center bg-white-5 px-5 rounded-2xl'
            onClick={_e => {
              _e?.preventDefault()
              actionOpenMenu()
            }}
          >
            <COMPONENT.TextL variant='white/100' type='bold'>
              {activeMenu || 'Category Menu'}
            </COMPONENT.TextL>
            <Image
              src={SVG.ChevronDown}
              alt=''
              width={24}
              height={24}
              onError={(e: any) => (e.target.style.display = 'none')}
            />
          </button>
        </div>
      </>
    )
  }, [isStayDownloadFooma, isScrolled, outletName, onSearch, onClickCart, activeMenu, brandLogo, actionOpenMenu])

  return renderMain
}

export default Component
