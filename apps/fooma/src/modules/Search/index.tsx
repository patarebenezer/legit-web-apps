import { size, debounce } from 'lodash'
import { useRouter } from 'next/router'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies } from '@fooma/utils'
import { navigation } from '@utils/constants'
import { useCallback, useEffect, useState, useMemo } from 'react'
import { TextField } from '@mui/material'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const SearchPage = ({ baseUrl, branchCode, companyCode, isSuccess, transId }: TYPE.IProps) => {
  const router = useRouter()
  const access_token = CoreUtilsCookies.getCookie('access_token')

  const [dataMenu, setDataMenu] = useState<any>({})
  const [dataAllMenu, setAlldataAllMenu] = useState<any>([])
  const [searchValue, setSearchValue] = useState('')
  const [filteredData, setFilteredData] = useState<TYPE.IItemCategory[]>([])

  const SnapshotMenuDineIn = CoreHookMenu.useDineInMenu()

  const onSearch = useCallback(
    (_val: string) => {
      const tokens = _val
        .split(' ')
        .filter(Boolean)
        .map(token => `(?=.*\\b${token}\\b)`)

      const searchTermRegex = new RegExp(tokens.join(''), 'gim')

      setFilteredData(() => {
        return dataAllMenu.filter((_menu: TYPE.IItemCategory) => {
          const { productName } = _menu
          return productName?.toLowerCase().includes(_val.toLowerCase()) || productName?.match(searchTermRegex)
        })
      })
    },
    [dataAllMenu]
  )

  const debouncedResults = useMemo(() => debounce(onSearch, 500), [onSearch])

  const onActionToAddMenu = useCallback(
    (params: TYPE.IActionToAddMenu) => {
      if (params?.productId && dataMenu?.visitPurpose && dataMenu?.visitPurposeId) {
        router.push(
          {
            pathname: baseUrl + navigation.ADD_MENU,
            query: {
              productId: params?.productId,
              visitPurpose: dataMenu?.visitPurpose,
              visitPurposeId: dataMenu?.visitPurposeId
            }
          },
          undefined,
          { shallow: true }
        )
      }
    },
    [baseUrl, dataMenu?.visitPurpose, dataMenu?.visitPurposeId, router]
  )

  const onChangeText = useCallback(
    (value: string) => {
      setSearchValue(value || '')

      if (size(value) > 3) {
        debouncedResults(value)
      } else if (size(value) === 0) {
        setSearchValue('')
      }
    },
    [debouncedResults]
  )

  // Snapshot
  useEffect(() => {
    if (branchCode && companyCode && transId && isSuccess && size(access_token) > 10) {
      SnapshotMenuDineIn.mutate(
        {
          outletCode: branchCode,
          companyCode: companyCode,
          dataTransId: transId
        },
        {
          onSuccess(response: any) {
            const _allDataCategory: TYPE.IItemCategory[] = []

            response?.data?.dataCategory?.forEach((_category: TYPE.IDataCategory) => {
              _category?.data?.forEach((_menu: TYPE.IItemCategory) => {
                if (!_menu?.isShowOnFooma && !_menu?.isShowOnPwa) {
                  return
                }

                _allDataCategory.push(_menu)
              })
            })

            setDataMenu(response?.data || {})
            setAlldataAllMenu(_allDataCategory || [])
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchCode, companyCode, isSuccess, transId])

  // Will Mount
  useEffect(
    () => () => {
      debouncedResults.cancel()
    },
    [debouncedResults]
  )

  const renderMain = useMemo(() => {
    if (!dataAllMenu?.length) return null

    return (
      <div className='grid grid-cols-1 gap-5 px-5'>
        {dataAllMenu?.map((_section: any, _idx: number) => {
          if (!_section?.isShowOnFooma && !_section?.isShowOnPwa) {
            return null
          }
          return (
            <COMPONENT.CardProduct
              key={_idx}
              data={_section}
              actionToAddMenu={() => {
                onActionToAddMenu({ productId: _section?.productId })
              }}
            />
          )
        })}
      </div>
    )
  }, [dataAllMenu, onActionToAddMenu])

  const renderFiltered = useMemo(() => {
    if (!filteredData?.length) {
      return (
        <>
          <div className='w-full mt-[200px] flex justify-center items-center'>
            <COMPONENT.TextM variant='white/50' type='regular'>
              Search Not Found
            </COMPONENT.TextM>
          </div>
        </>
      )
    }

    return (
      <div className='px-6 mt-4'>
        <div className='grid grid-cols-1 gap-4'>
          {filteredData?.map((_menu: TYPE.IItemCategory, _idx: number) => (
            <COMPONENT.CardProduct
              key={_idx}
              data={_menu}
              actionToAddMenu={() => {
                onActionToAddMenu({ productId: _menu?.productId })
              }}
            />
          ))}
        </div>
      </div>
    )
  }, [filteredData, onActionToAddMenu])

  return (
    <COMPONENT.BaseContainer>
      <COMPONENT.PageHeader>
        <div className='relative w-full'>
          <TextField
            placeholder='Search food in this outlet...'
            type='text'
            variant='standard'
            value={searchValue}
            InputProps={{
              disableUnderline: true
            }}
            onChange={e => onChangeText(e?.target?.value)}
            fullWidth
            sx={{
              input: { color: 'white', paddingRight: '36px' },
              label: { color: 'white' }
            }}
            disabled={SnapshotMenuDineIn?.isLoading}
          />
        </div>
        <div
          role='button'
          onClick={() => {
            setSearchValue('')
          }}
          className='right-0 flex justify-end top-5'
        >
          <div className='grid w-11 place-content-center aspect-square '>
            <Image src={SVG.IconXDelete} alt='' width={24} height={24} />
          </div>
        </div>
      </COMPONENT.PageHeader>

      {SnapshotMenuDineIn?.isLoading ? (
        <Stack spacing={1} className='px-5'>
          <Skeleton variant='text' sx={{ fontSize: '2rem', bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
          <Skeleton
            variant='rounded'
            width='100%'
            height={250}
            className='w-full'
            sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)' }}
          />
          <Skeleton
            variant='rounded'
            width='100%'
            height={250}
            className='w-full'
            sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)' }}
          />
        </Stack>
      ) : searchValue ? (
        renderFiltered
      ) : (
        renderMain
      )}
    </COMPONENT.BaseContainer>
  )
}

export default SearchPage
