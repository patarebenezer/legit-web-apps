export const ArticleCardSkeleton = () => {
  return (
    <div className='animate-pulse flex flex-col space-y-4 w-full cursor-pointer'>
      <div className='relative h-[172px] bg-gray-700 rounded-3xl'></div>
      <div className='text-sm space-y-2'>
        <div className='h-4 bg-gray-700 rounded'></div>
        <div className='h-3 bg-gray-700 rounded'></div>
        <div className='h-3 bg-gray-700 rounded'></div>
      </div>
    </div>
  )
}
