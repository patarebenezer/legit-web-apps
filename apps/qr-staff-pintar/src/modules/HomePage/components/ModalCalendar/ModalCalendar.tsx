//* React
import React, { useEffect, useState } from 'react';

//* Thrid Party Imports
import dayjs from 'dayjs';
import cx from 'classnames';
import Calendar from 'react-calendar';

//* Icons
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

//* Components
import { Button, TextM, TextXL } from '@src/components';

export interface ModalCalendarProps {
  visible: boolean;
  selected?: Date;
  onClose: () => void;
  onSelect: (selectedDate: Date) => void;
}

export type DateFormat = {
  dayNumberFormat: number;
  fullDateFormat: Date | null;
};

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

export const ModalCalendar = (props: ModalCalendarProps) => {
  const { visible, selected, onClose, onSelect } = props;

  //* State
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  //* Effect
  useEffect(() => {
    if (selected) {
      setSelectedDate(selected);
    }
  }, [selected]);

  return (
    <div
      className={cx('bottom-sheet-calender', visible ? 'active' : 'inactive')}
    >
      <div className="flex min-h-screen mx-7 justify-center items-center">
        <div className="bg-fooma-primary rounded-[28px] py-5">
          <div className="border-b border-foreg-80 mb-3 px-5">
            <TextM variant="white/100" type="medium">
              Select Date
            </TextM>
            <TextXL variant="white/100" type="medium" className="my-3">
              {(dayjs(selectedDate)?.isValid() &&
                dayjs(selectedDate)?.format('ddd, MMM DD')) ||
                '-'}
            </TextXL>
          </div>

          <div className="px-5">
            <Calendar
              className="react-calendar"
              onChange={setSelectedDate as (value: Value) => void}
              value={dayjs(selectedDate)?.isValid() ? selectedDate : new Date()}
              minDate={new Date()}
              nextLabel={<HiChevronRight size={24} className="text-center" />}
              prevLabel={<HiChevronLeft size={24} className="text-center" />}
            />
          </div>

          <div className="flex justify-end mt-2 gap-x-6 px-7">
            <Button
              isFitScreen={false}
              isOutlined
              size="small"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              isOutlined
              isFitScreen={false}
              size="small"
              onClick={() => onSelect(selectedDate)}
            >
              OK
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
