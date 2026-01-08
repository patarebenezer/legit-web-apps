import { NextPageWithLayout } from '@/types'
import { ReactElement, useMemo } from 'react'
import ZendeskPageBase from '@/components/Layouts/ZendeskPageBase'
import Image from 'next/image'
import { AppStore, GooglePlayStore, Facebook, Instagram, Tiktok, Twitter, FoomaLogo } from '@/configs/Images'
import ContainerDeactive from '@/components/Layouts/ContainerDeactive'

export type TDescription = string | React.ReactElement
export type TContent = {
  title: string
  description: TDescription
  lists?: string[]
}
export type TDataContent = {
  title: string
  content: TContent[][]
}

const LandingBlog: NextPageWithLayout = () => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const data: TDataContent[] = [
    {
      title: 'I want to deactivate Fooma account',
      content: [
        [
          {
            title: 'I want to delete this account because I have another one.',
            description: (
              <div key={String(new Date().getTime())}>
                Instead of deleting it, you can change the phone number registered in this account with the phone number
                registered with your other account. Please contact our help center and we can help you with that.
              </div>
            )
          }
        ],
        [
          {
            title: 'I don’t want to use Fooma anymore.',
            description: (
              <>
                <div key={String(new Date().getTime())}>
                  If you currently don`t want to use Fooma services, you can log out of the account without deleting it.
                  But if you are so sure that you want to delete it, you can delete your account by:
                </div>
                <div className='text-xl ml-6'>
                  <ol className='list-decimal space-y-1'>
                    <li>For iOS users, open your Fooma App then go to Profile page → My Account → Delete account</li>
                    <li>For Android users, open your Fooma App then go to Profile → My Account → Delete account</li>
                  </ol>
                </div>
              </>
            )
          }
        ]
      ]
    }
  ]

  const RenderHeader = useMemo(() => {
    return (
      <>
        <div className={`w-full h-full mx-auto overflow-auto space-y-8 mb-8`}>
          {data?.map((_data: TDataContent, _indexData: number) => (
            <div key={_indexData} className='space-y-4'>
              <div className='text-4xl font-normal my-5'>{_data?.title}</div>

              <div className='text-2xl mt-5'>
                <ol className='space-y-5 mt-5'>
                  {_data?.content?.map?.((_languages: TContent[], _indexContent: number) => (
                    <li key={_indexContent} className='space-y-4'>
                      {_languages?.map((_language: TContent, _indexContent: number) => (
                        <div key={_indexContent} className='space-y-6'>
                          {_language?.title && <div className='font-normal text-2xl'>{_language?.title}</div>}

                          {_language?.description && (
                            <div className='font-normal text-xl space-y-3'>{_language?.description}</div>
                          )}

                          {_language?.lists && (
                            <div className='ml-6 text-2xl'>
                              <ul className='list-disc'>
                                {_language?.lists?.map((_list: string, _indexList: number) => (
                                  <li key={_indexList}>{_list}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
          <div className='text-2xl font-normal underline mt-8 font-satoshi'>Important notes</div>
          <div className='text-xl font-satoshi'>Before deleting your account, please make sure:</div>
          <div className='text-xl ml-6 font-satoshi'>
            <ol className='list-disc space-y-1'>
              <li>
                You have no more ongoing transactions or dues in the account you want to delete, So that we can process
                your application
              </li>
              <li>
                Once we process your account delete request, we cannot transfer your Fooma coins balance and vouchers to
                another account. So, make sure to use or spend it all before continuing this request.
              </li>
            </ol>
          </div>
        </div>
      </>
    )
  }, [data])

  const RenderMain = useMemo(() => <>{RenderHeader}</>, [RenderHeader])
  return RenderMain
}

LandingBlog.getLayout = function getLayout(page: ReactElement) {
  return (
    <>
      <ZendeskPageBase>
        <ContainerDeactive>{page}</ContainerDeactive>
      </ZendeskPageBase>
      <footer className='relative'>
        <hr className='my-4 border-1 w-full border-gray-400' />
        <div className='absolute bg-[#060D2C] w-full'>
          <div className=' mx-auto py-8 flex flex-col items-center justify-center'>
            <div className='mt-8 text-center'>
              <Image src={FoomaLogo} alt='' className='object-contain w-[113px] sm:w-[113px]' />
            </div>
            <div className='flex gap-2 items-center mt-5'>
              <Image src={AppStore} alt='' className='object-contain w-[136px] sm:w-[156px]' />
              <Image src={GooglePlayStore} alt='' className='object-contain w-[136px] sm:w-[156px]' />
            </div>
            <div className='flex justify-center items-center mt-5 gap-5 mb-8'>
              <Image src={Facebook} alt='' className='object-contain w-[24px] flex-grow-1' />
              <Image src={Instagram} alt='' className='object-contain w-[24px] flex-grow-1' />
              <Image src={Twitter} alt='' className='object-contain w-[24px] flex-grow-1' />
              <Image src={Tiktok} alt='' className='object-contain w-[24px] flex-grow-1' />
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default LandingBlog
