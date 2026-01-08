export const PaginationSkeleton = () => {
  return (
    <div className='w-full flex flex-col sm:flex-row justify-between sm:items-center items-start gap-4 sm:gap-2'>
      <div className='flex gap-2 flex-wrap'>
        <div className='hidden w-8 h-8 bg-gray-700 rounded-full'></div>
        <div className='w-8 h-8 bg-gray-700 rounded-full'></div>
        <div className='w-8 h-8 bg-gray-700 rounded-full'></div>
        <div className='w-8 h-8 bg-gray-700 rounded-full'></div>
        <div className='w-8 h-8 bg-gray-700 rounded-full'></div>
        <div className='hidden w-8 h-8 bg-gray-700 rounded-full sm:block'></div>
      </div>
      <div>
        <p className='bg-gray-700 rounded-md w-32 h-8'></p>
      </div>
    </div>
  )
}
