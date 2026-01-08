//* React
import React, { useEffect, useState } from 'react';

//* Third Party Imports
import cx from 'classnames';

//* Components
import { Button, BottomModal, TextLL, TextM } from '@src/components';

//* Styles
import styles from './ModalFilter.module.css';

type ModalFilterProps = {
  showModalFilter: boolean;
  onDismissModalFilter: () => void;
  onSelect: (selectedStatus: string) => void;
  selected: string;
};

type ItemStatus = {
  id: number;
  label: string;
  value: string;
};

const listStatus: ItemStatus[] = [
  {
    id: 0,
    label: 'All Status',
    value: ''
  },
  {
    id: 1,
    label: 'Running',
    value: 'Running'
  },
  {
    id: 2,
    label: 'Upcoming',
    value: 'Upcoming'
  }
];

export const ModalFilter = ({
  showModalFilter,
  onDismissModalFilter,
  onSelect,
  selected
}: ModalFilterProps) => {
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    let mount = true;
    if (mount) {
      setSelectedStatus(selected);
    }

    return function setMount() {
      mount = false;
    };
  }, [selected]);

  return (
    <BottomModal
      open={showModalFilter}
      onDismiss={onDismissModalFilter}
      header={
        <TextLL
          type="bold"
          variant="white/100"
          className="flex items-center justify-center"
        >
          Filter By Status
        </TextLL>
      }
    >
      <div className="flex flex-col flex-1 mx-7">
        {listStatus?.map((item: ItemStatus) => {
          return (
            <div
              className="flex flex-row gap-x-3 mb-5 items-center cursor-pointer"
              key={item.id}
              onClick={() => setSelectedStatus(item.value)}
            >
              <div
                className={cx(
                  styles['radio-button-custom'],
                  selectedStatus === item.value && styles['active']
                )}
              >
                <div
                  className={cx(
                    styles['radio-dot'],
                    'custom',
                    selectedStatus === item.value && styles['active']
                  )}
                />
              </div>
              <TextM variant="white/100" type="medium">
                {item.label}
              </TextM>
            </div>
          );
        })}
        <Button onClick={() => onSelect(selectedStatus)}>Apply</Button>
      </div>
    </BottomModal>
  );
};
