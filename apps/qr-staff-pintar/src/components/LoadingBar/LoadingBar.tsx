import React, { memo } from 'react';
import Loading from '@src/assets/animation/loading.json';
import Lottie from 'lottie-react';

function LoadingBar() {
  return <Lottie animationData={Loading} loop={true} />;
}

export default memo(LoadingBar);
