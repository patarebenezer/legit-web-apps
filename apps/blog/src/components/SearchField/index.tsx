import { useState, ChangeEvent, FormEvent, InputHTMLAttributes } from 'react'
import Image from 'next/image'

import { SearchIcon } from '@/configs/Images'

type SearchFieldProps = {
  onSearch?: (_query: string, _event: FormEvent<HTMLFormElement>) => void
} & InputHTMLAttributes<HTMLInputElement>

const SearchField = ({ onSearch, ...rest }: SearchFieldProps): JSX.Element => {
  const [query, setQuery] = useState<string>('')

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
  }

  const handleOnSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(query, e)
    }
  }

  return (
    <form className='relative w-full' onSubmit={handleOnSearch}>
      <input
        type='text'
        className='rounded-full w-full pl-4 pr-10 py-[10px] placeholder-white-50 bg-white-12 focus:outline-none'
        value={query}
        onChange={handleInputChange}
        {...rest}
      />
      <button type='submit' className='absolute inset-y-0 right-0 flex items-center pr-4'>
        <Image src={SearchIcon} alt='Search' className='w-5 h-5 text-gray-400' />
      </button>
    </form>
  )
}

export default SearchField
