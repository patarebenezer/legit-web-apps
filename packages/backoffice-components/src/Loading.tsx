import React, { useMemo } from 'react';

const Loading = () => {
  const RenderMain = useMemo(() => {
    return (
      <div id="status">
        <div className="spinner-chase">
          <div className="chase-dot" />
          <div className="chase-dot" />
          <div className="chase-dot" />
          <div className="chase-dot" />
          <div className="chase-dot" />
          <div className="chase-dot" />
        </div>
      </div>
    );
  }, []);

  return RenderMain;
};

export default Loading;
