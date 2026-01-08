import React, { HTMLAttributes } from 'react';
import cx from 'classnames';
import * as TYPE from '../type';
import { Text } from '@src/components';

const Component: React.FC<HTMLAttributes<HTMLDivElement> & TYPE.IProps> = (
  props
) => {
  return (
    <Text
      {...props}
      type={props.type || 'regular'}
      variant={props.variant}
      strikethrough={props?.strikethrough}
      className={cx('text-sm leading-5', props.className)}
      style={props.style}
    >
      {props.children}
    </Text>
  );
};

export default Component;
