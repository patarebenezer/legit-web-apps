//* React
import React, { forwardRef } from 'react';

//* Third Party Imports
import cx from 'classnames';

//* Icons
import { BsShop } from 'react-icons/bs';
import { FiSearch } from 'react-icons/fi';
import { AiFillCloseCircle } from 'react-icons/ai';

//* Styles
import styles from './Header.module.css';

//* Components
import { TextLL, TextM } from '@src/components';

//* Types
import { CampaignParamsType } from '@src/types/campaign';

type HeaderProps = {
  isError?: boolean;
  outletInfo: {
    brands: string[];
    outlet: {
      outletId: number;
      outletName: string;
    };
  };
  showSearchInput: boolean;
  setShowSearchInput: (show: boolean) => void;
  filterCampaignList: CampaignParamsType;
  setFilterCampaignList: (
    filter: (prev: CampaignParamsType) => CampaignParamsType
  ) => void;
  isLoading?: boolean;
};

export const Header = forwardRef<HTMLDivElement, HeaderProps>(
  (
    {
      isError = false,
      outletInfo,
      showSearchInput,
      setShowSearchInput,
      filterCampaignList,
      setFilterCampaignList,
      isLoading
    }: HeaderProps,
    ref
  ) => {
    return (
      <div ref={ref} className="flex-row items-center flex">
        <div
          className={cx(
            'w-full transition-all duration-500 flex flex-row items-center gap-x-4 mr-6',
            !showSearchInput ? 'opacity-100' : 'opacity-0 hidden'
          )}
        >
          <BsShop size={24} color="white" />
          {isLoading ? (
            <div className="w-full">
              <TextM variant="white/70" type="regular">
                Loading...
              </TextM>
            </div>
          ) : (
            <div className="w-full">
              <TextLL
                variant="white/100"
                type="medium"
                style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  maxWidth: 'calc(100% - 24px)'
                }}
              >
                {isError ? '-' : outletInfo?.brands?.join(', ')}
              </TextLL>
              <TextM variant="white/70" type="regular">
                {outletInfo?.outlet?.outletName ?? ''}
              </TextM>
            </div>
          )}
        </div>
        <div
          className={cx(
            styles['search-cs'],
            'h-12 w-full bg-slate-100 rounded-[64px]  flex-row items-center flex px-4 justify-between transition-all duration-500',
            showSearchInput ? 'opacity-100' : 'opacity-0 hidden'
          )}
        >
          <div className="flex flex-row items-center w-full">
            <div className="flex flex-row items-center w-full">
              <FiSearch size={24} color="white" />
              <input
                className={cx('mr-2 w-full ml-2', styles['search-area'])}
                value={filterCampaignList.search}
                placeholder="Search campaign..."
                onChange={(event) => {
                  setFilterCampaignList((prev: CampaignParamsType) => ({
                    ...prev,
                    pageIndex: 0,
                    search: event.target.value
                  }));
                }}
              />
            </div>

            {!!filterCampaignList.search && (
              <AiFillCloseCircle
                size={22}
                className="cursor-pointer"
                color="white"
                onClick={() => {
                  if (!isLoading) {
                    setFilterCampaignList((prev) => ({
                      ...prev,
                      search: ''
                    }));
                  }
                }}
              />
            )}
          </div>
        </div>
        <TextM
          variant="white/80"
          className={cx(
            'ml-3 transition-all duration-500 cursor-pointer',
            showSearchInput ? 'opacity-100' : 'opacity-0 hidden'
          )}
          onClick={() => {
            setShowSearchInput(false);
          }}
        >
          Cancel
        </TextM>

        <div
          className={cx(
            'h-12 flex flex-row items-center justify-end transition-all duration-500',
            !showSearchInput ? 'cursor-pointer opacity-100' : 'opacity-0 hidden'
          )}
        >
          <FiSearch
            size={24}
            color="white"
            onClick={() => {
              if (!isLoading) {
                setShowSearchInput(true);
              }
            }}
          />
        </div>
      </div>
    );
  }
);

Header.displayName = 'Header';

export default Header;
