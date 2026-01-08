import React, { ReactNode, useMemo } from 'react';
import { useRouter } from 'next/router';
import { BiSolidChevronLeft } from 'react-icons/bi';
import { Button, LoadingBar, TextL } from '../components';

interface LayoutV1Props {
  children: ReactNode;
  headerVisible?: boolean;
  headerTitle?: string;
  loadingVisible?: boolean;
  customBackPath?: string;
}

const LayoutV1 = (props: LayoutV1Props) => {
  const { headerVisible, headerTitle, loadingVisible, customBackPath } = props;
  const router = useRouter();

  const renderHeader = useMemo(() => {
    if (!headerVisible) return null;

    return (
      <div className="h-14 flex flex-row items-center text-white pt-6">
        <Button
          isFitScreen={false}
          isIcon
          onClick={() => {
            if (customBackPath) {
              return router.push(customBackPath);
            }
            return router.back();
          }}
        >
          <BiSolidChevronLeft
            size={24}
            color="white"
            className="cursor-pointer mr-5 -ml-2"
          />
        </Button>
        <TextL variant="white/100" type="bold">
          {headerTitle}
        </TextL>
      </div>
    );
  }, [customBackPath, headerTitle, headerVisible, router]);

  return (
    <div className="mw-480 content-cs bg-fooma-primary px-6">
      {renderHeader}
      {loadingVisible ? (
        <div className="h-screen flex items-center justify-center">
          <div className="w-96">
            <LoadingBar />
          </div>
        </div>
      ) : (
        props.children
      )}
    </div>
  );
};

export default LayoutV1;
