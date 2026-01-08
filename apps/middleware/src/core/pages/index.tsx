import React from 'react';

interface IProps {
  children: React.ReactNode
}
function Bootstrap(props: IProps) {
  const { children } = props;
  return <>{children}</>;
}

export default Bootstrap;
