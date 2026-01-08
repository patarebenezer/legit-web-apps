import { useMemo } from 'react'

type TComponent = {
  current: number
  total: number
}

const Component: React.FC<TComponent> = ({ current, total }) => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <div className='flex gap-1 px-4 py-3'>
          <p className='text-xs text-white/80 font-medium'>
            <span className='text-green-100'>Question {current}</span> of {total}
          </p>
        </div>

        <div className='w-full h-0.5 bg-white/20 flex'>
          <div className='h-full bg-green-100' style={{ width: `calc(100%/${total / current})` }} />
        </div>
      </>
    )
  }, [current, total])

  return RenderMain
}

export default Component
