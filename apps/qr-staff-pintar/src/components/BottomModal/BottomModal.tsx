//* React
import React, { memo, useEffect, useRef, useState } from 'react';

//* Icons
import { IoClose } from 'react-icons/io5';

//* Styles
import styles from './BottomModal.module.css';

// * Thrid Party Libraries
import cx from 'classnames';

//* Components
import { Button } from '@src/components';

type BottomModalProps = {
  open: boolean;
  onDismiss: () => void;
  header: React.ReactNode;
  isFullScreen?: boolean;
  children: React.ReactNode;
};

const BottomModal = ({
  open = false,
  onDismiss,
  header,
  isFullScreen = false,
  children
}: BottomModalProps) => {
  //* State
  //! isu laggy di low spec android
  // const [isDragging, setIsDragging] = useState(false);
  // const [startY, setStartY] = useState(0);
  // const [startHeight, setStartHeight] = useState(0);
  const [heightInPercentage, setHeight] = useState(0);
  const additionalHeight = 125; // 125 height header total

  //* Ref
  const sheetContentRef = useRef(null);
  const bottomSheetRef = useRef(null);
  const childrenRef = useRef(null);

  //* Function

  const updateSheetHeight = (height: number) => {
    if (sheetContentRef.current) {
      (sheetContentRef.current as HTMLDivElement).style.height = `${height}vh`;
      (bottomSheetRef.current as any).classList.toggle(
        'fullscreen',
        height === 100
      );
    }
  };

  const showBottomSheet = () => {
    if (bottomSheetRef.current) {
      (bottomSheetRef.current as any).classList.add(styles['show']);
      document.body.style.overflowY = 'hidden';
      updateSheetHeight(heightInPercentage);
    }
  };

  const hideBottomSheet = () => {
    if (bottomSheetRef.current) {
      (bottomSheetRef.current as any).classList.remove(styles['show']);
      document.body.style.overflowY = 'auto';
    }
  };

  //! isu laggy di low spec android
  // const dragStart = (e: React.MouseEvent | React.TouchEvent) => {
  //   setIsDragging(true);
  //   setStartY(e.pageY || (e.touches?.[0] && e.touches[0].pageY) || 0);
  //   setStartHeight(parseInt(sheetContentRef.current.style.height));
  //   if (bottomSheetRef.current) {
  //     bottomSheetRef.current.classList.add('dragging');
  //   }
  // };

  // const dragging = (e: React.MouseEvent | React.TouchEvent) => {
  //   if (!isDragging) return;
  //   const delta =
  //     startY - (e.pageY || (e.touches?.[0] && e.touches[0].pageY) || 0);
  //   const newHeight = startHeight + (delta / window.innerHeight) * 100;
  //   updateSheetHeight(newHeight);
  // };

  // const dragStop = () => {
  //   setIsDragging(false);
  //   if (bottomSheetRef.current) {
  //     bottomSheetRef.current.classList.remove('dragging');
  //   }
  //   const sheetHeight = parseInt(sheetContentRef.current.style.height);
  //   sheetHeight < 25
  //     ? hideBottomSheet()
  //     : sheetHeight > 75
  //     ? updateSheetHeight(100)
  //     : updateSheetHeight(heightInPercentage);
  // };

  //* Effect

  useEffect(() => {
    if (open) {
      showBottomSheet();
    } else {
      hideBottomSheet();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        const calculatedHeight =
          (childrenRef?.current as any)?.offsetHeight + additionalHeight;
        if (calculatedHeight >= window.innerHeight || isFullScreen) {
          setHeight(100);
        } else {
          setHeight((calculatedHeight / window.innerHeight) * 100);
        }
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [childrenRef, open, isFullScreen, additionalHeight]);

  return (
    <div
      ref={bottomSheetRef}
      className={cx(
        styles['bottom-sheet'],
        isFullScreen ? 'top-0 h-screen' : ''
      )}

      //! isu laggy di low spec android
      // onMouseDown={(e) => dragStart(e)}
      // onMouseMove={(e) => dragging(e)}
      // onMouseUp={dragStop}
      // onTouchStart={(e) => dragStart(e)}
      // onTouchMove={(e) => dragging(e)}
      // onTouchEnd={dragStop}
    >
      <div onClick={onDismiss} className={`${styles['sheet-overlay']}`}></div>
      <div className={`${styles['content']}`} ref={sheetContentRef}>
        <div className={`${styles['header']}`}>
          {/* <div className="drag-icon">
              <span></span>
            </div> */}
          <div className={`${styles['title-header']} mb-6`}>
            {header}
            <Button isFitScreen={false} isIcon onClick={onDismiss}>
              <IoClose
                size={24}
                color="white"
                className="cursor-pointer -mr-2"
              />
            </Button>
          </div>
        </div>
        <div className={cx(styles['body'], isFullScreen ? 'pb-40' : 'pb-0')}>
          <div ref={childrenRef}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default memo(BottomModal);
