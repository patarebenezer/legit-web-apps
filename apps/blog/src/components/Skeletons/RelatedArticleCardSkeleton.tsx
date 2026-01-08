export const RelatedArticleCardSkeleton = () => {
  return (
    <div className='animate-pulse w-full flex space-x-2'>
      <div className='w-1/3 h-[80px] bg-gray-700 rounded'></div>
      <div className='flex flex-col space-y-2 w-2/3'>
        <p className='h-5 bg-gray-700 rounded'></p>
        <p className='h-3 bg-gray-700 rounded'></p>
        <p className='h-3 bg-gray-700 rounded'></p>
      </div>
    </div>
  )
}
