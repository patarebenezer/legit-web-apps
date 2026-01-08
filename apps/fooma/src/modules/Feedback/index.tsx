import Image from 'next/image'
import { useRouter } from 'next/router'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import { useState, useEffect } from 'react'
import { CoreHookMenu } from '@fooma/menu'

type PageProps = {
  cartId: string | string[] | undefined
  outletDetail: any
  baseUrl: string
}

type Value = {
  id: string
  tagName: string
}

const Feedback = ({ cartId, outletDetail, baseUrl }: PageProps) => {
  const router = useRouter()

  const [listFeedback, setListFeedback] = useState<any>([])
  const [rating, setRating] = useState<number>(0)
  const [mapSelected, setMapSelected] = useState<{ [key: string]: boolean }>({})

  const SnapshotListFeedbackTag = CoreHookMenu.useGetAllFeedbackTag()
  const MutationSubmitFeedback = CoreHookMenu.useSubmitFeedback()

  const disabledSubmit = Object.keys(mapSelected).length === 0

  const onSelect = (selected: Value) => {
    const exist = mapSelected[selected.id]
    setMapSelected(prev => {
      const cloned = { ...prev }
      if (exist) {
        delete cloned[selected.id]
        return cloned
      }

      cloned[selected.id] = true
      return cloned
    })
  }

  const submitFeedback = () => {
    MutationSubmitFeedback.mutate(
      {
        cartId: cartId as string,
        rateValue: rating,
        isSatisfied: rating >= 3,
        tagIds: Object.keys(mapSelected)
      },
      {
        onSuccess() {
          router.push({ pathname: `${baseUrl}/thankyou` }, undefined, { shallow: true })
        }
      }
    )
  }

  // Snapshot
  useEffect(() => {
    SnapshotListFeedbackTag.mutate(undefined as void, {
      onSuccess(response: any) {
        setListFeedback(response?.data?.data || [])
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <COMPONENT.BaseContainer className='flex flex-col'>
      <div className='px-5'>
        <div className='flex flex-col space-y-12 items-center text-center mt-16 mb-24'>
          <div>
            <COMPONENT.TextLL variant='white/80' type='medium'>
              How was your dine-in
            </COMPONENT.TextLL>
            <COMPONENT.TextLL variant='white/80' type='medium'>
              experience with us?
            </COMPONENT.TextLL>
            <COMPONENT.TextL variant='white/50' type='regular'>
              {outletDetail?.outletName}
            </COMPONENT.TextL>
          </div>
          <div className='flex space-x-8'>
            <div className='flex gap-2'>
              {Array(5)
                .fill({})
                .map((_, _idx) => (
                  <button
                    key={_idx}
                    onClick={() => {
                      setRating(_idx + 1)
                      setMapSelected({})
                    }}
                  >
                    <Image src={rating >= _idx + 1 ? SVG.StarFilled : SVG.StarOutline} alt='' width={40} height={40} />
                  </button>
                ))}
            </div>
          </div>
        </div>

        {rating && (
          <div className='space-y-3'>
            <COMPONENT.TextL type='medium' variant='white/80' className='text-center'>
              {rating >= 3 ? 'What did you love best?' : 'We’re sorry, Is there anything we can improve?'}
            </COMPONENT.TextL>
            <div className='flex justify-center items-center space-x-1 flex-wrap'>
              {listFeedback?.map((item: Value) => (
                <button
                  onClick={() => onSelect(item)}
                  className='px-4 py-2 flex items-center rounded-full justify-center mt-2 cursor-pointer space-x-2'
                  style={{
                    border: mapSelected[item.id] ? '' : '1px solid rgba(255, 255, 255, 0.5)',
                    background: mapSelected[item.id] ? 'rgba(34, 195, 145, 0.1)' : '',
                    color: mapSelected[item.id] ? '#22C391' : 'rgba(255, 255, 255, 0.8)'
                  }}
                  key={item.id}
                >
                  <span className='text-sm'>{item.tagName}</span> {mapSelected[item.id] ? <span>&#10003;</span> : ''}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className='fixed bottom-0 z-50 w-full max-w-md bg-gradient-to-t from-[#060D2C]/100 via-[#060D2C]/100 to-[#060D2C]/0 py-6'>
        <div className='px-5'>
          <COMPONENT.Button
            onClick={submitFeedback}
            size='base'
            variant='primary'
            label='Submit'
            disabled={disabledSubmit || MutationSubmitFeedback.isLoading}
            loading={MutationSubmitFeedback.isLoading}
          />
        </div>
      </div>
    </COMPONENT.BaseContainer>
  )
}

export default Feedback
