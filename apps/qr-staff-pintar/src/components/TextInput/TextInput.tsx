//* React
import React, { memo, useState } from 'react';

//* Components
import { TextS } from '@src/components';

//* Third Party Import
import cx from 'classnames';

//* Icons
import { IoIosCloseCircleOutline } from 'react-icons/io';

export interface TextInputProps {
  onChange: (val: string) => void;
  isError: boolean;
  label: string;
  errorMessage?: string;
  value: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

function TextInput(props: TextInputProps) {
  const { value, onChange, isError, label, errorMessage, onFocus, onBlur } =
    props;

  //* State
  const [focused, setIsFocused] = useState(false);

  return (
    <div className="mb-6">
      <div className="flex flex-col h-[50px] bg-white-50 rounded-t-[8px] justify-center px-2 border-b-[1px]">
        <label
          className={cx(
            'floating-label',
            focused || value ? 'active' : 'inactive'
          )}
        >
          {label}
        </label>

        <div className="flex flex-row items-center w-full gap-x-2">
          <input
            value={value}
            type="email"
            onBlur={() => {
              onBlur;
              setIsFocused(false);
            }}
            onFocus={() => {
              onFocus;
              setIsFocused(true);
            }}
            onChange={(ev) => {
              if (onChange) {
                onChange(ev.target.value);
              }
            }}
            className="h-[40px] input-field mb-[-15px] w-full"
            placeholder=""
          />

          <IoIosCloseCircleOutline
            color="white"
            className={cx('cursor-pointer', !!value ? '' : 'hidden')}
            onClick={() => {
              onChange('');
            }}
          />
        </div>
      </div>

      <TextS
        variant="red-monza-tint-shades/300"
        className={cx(
          'absolute mb-3 error-label-field',
          isError ? 'active' : ''
        )}
      >
        {errorMessage}
      </TextS>
    </div>
  );
}

export default memo(TextInput);
