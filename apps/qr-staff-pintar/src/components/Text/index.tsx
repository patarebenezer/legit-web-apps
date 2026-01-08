import React, { HTMLAttributes, useMemo } from 'react';
import clsx from 'classnames';
import * as TYPE from './type';

const Component: React.FC<HTMLAttributes<HTMLDivElement> & TYPE.IProps> = (
  props
) => {
  const renderMain = useMemo(() => {
    return (
      <div
        {...props}
        className={clsx(
          // Color
          {
            'text-white-100': props.variant === 'white/100',
            'text-white-80': props.variant === 'white/80',
            'text-white-70': props.variant === 'white/70',
            'text-white-60': props.variant === 'white/60',
            'text-white-50': props.variant === 'white/50',
            'text-white-30': props.variant === 'white/30',
            'text-electric-violet-400': props.variant === 'electric-violet/400',
            'text-radical-red-400': props.variant === 'radical-red/400',
            'text-radical-red-600': props.variant === 'radical-red/600',
            'text-red-monza-tint-shades-300':
              props.variant === 'red-monza-tint-shades/300',
            'text-dandelion-400': props.variant === 'dandelion/400',
            'text-dandelion-500': props.variant === 'dandelion/500',
            'text-scl-green-100': props.variant === 'scl-green/100',
            'text-[#FFDD62]': props.variant === 'cancel'
          },
          // Weight
          {
            'font-black': props.type === 'black',
            'font-bold': props.type === 'bold',
            'font-medium': props.type === 'medium',
            'font-normal': props.type === 'regular'
          },
          props?.strikethrough && 'line-through decoration-inherit',
          props.className
        )}
        style={props.style}
      >
        {props.children}
      </div>
    );
  }, [props]);

  return renderMain;
};

export default Component;
