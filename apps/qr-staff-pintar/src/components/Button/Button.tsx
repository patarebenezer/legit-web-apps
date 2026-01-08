//* React
import React, { memo, useCallback, useState } from 'react';

//* Third Party Import
import cx from 'classnames';

//* Components
import { Text, LoadingBar } from '@src/components';

//* Styles
import styles from './Button.module.css';

type ButtonProps = {
  isIcon?: boolean;
  size?: 'small' | 'medium' | 'large';
  isFitScreen?: boolean;
  isOutlined?: boolean;
  onClick: () => void;
  leftIcon?: React.ReactNode;
  isCenter?: boolean;
  rightIcon?: React.ReactNode;
  isDisable?: boolean;
  isLoading?: boolean;
  className?: string;
  children: React.ReactNode;
};

const Button = (props: ButtonProps) => {
  const {
    children,
    isIcon = false,
    size = 'large',
    isOutlined = false,
    isFitScreen = true,
    onClick,
    isCenter = false,
    leftIcon = null,
    rightIcon = null,
    isLoading = false,
    isDisable = false,
    className = ''
  } = props;

  const sizeOptions = {
    small: 'h-[32px]',
    medium: 'h-[40px]',
    large: 'h-[48px]'
  };

  //* State
  const [isPressed, setIsPressed] = useState(false);

  //* Function

  const handleMouseDown = useCallback(() => {
    !isDisable && !isLoading && setIsPressed(true);
  }, [isDisable, isLoading]);

  const handleMouseUp = useCallback(() => {
    !isDisable && !isLoading && setIsPressed(false);
  }, [isDisable, isLoading]);

  const getButtonSize = () => sizeOptions[size] || '';

  const getBackground = () => {
    if (isDisable) {
      return 'bg-white-5';
    } else if (isOutlined || isIcon) {
      return 'bg-transparent ';
    } else {
      return 'bg-red-monza-alpha-channel-100';
    }
  };

  const getTextColor = () => {
    if (isDisable) {
      return 'white/50';
    } else if (isOutlined || isIcon) {
      return 'scl-green/100';
    } else {
      return 'white/100';
    }
  };

  const getTextSize = () => {
    if (isIcon) {
      return 'text-[0px]';
    } else if (size === 'small') {
      return 'text-[12px]';
    } else if (size === 'medium') {
      return 'text-[14px]';
    } else {
      return 'text-[16px]';
    }
  };

  const isHasNoIconClass = !leftIcon && !rightIcon ? '' : 'w-6 h-6';

  return (
    <button
      aria-label="button"
      disabled={isDisable}
      onClick={onClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseOut={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      className={cx(
        'rounded-full flex items-center justify-center font-semibold cursor-pointer',
        getButtonSize(),
        getBackground(),
        isFitScreen ? 'w-full' : '',
        (isPressed && !isIcon && !isOutlined) || (isPressed && isOutlined)
          ? styles['pressed']
          : isPressed && isIcon
          ? styles['pressed-icon']
          : '',
        className
      )}
    >
      <div
        className={cx(
          'flex items-center w-full px-2',
          isCenter ? 'justify-center gap-x-3' : 'justify-between'
        )}
      >
        {(!!leftIcon && !!isLoading) || isCenter ? (
          leftIcon
        ) : (
          <div className={isHasNoIconClass} />
        )}

        {isLoading ? (
          <div className="w-[150px]">
            <LoadingBar />
          </div>
        ) : (
          <Text variant={getTextColor()} type="bold" className={getTextSize()}>
            {children}
          </Text>
        )}

        {!!rightIcon && !isLoading ? (
          rightIcon
        ) : (
          <div className={isHasNoIconClass} />
        )}
      </div>
    </button>
  );
};

export default memo(Button);
