import { API_RESPONSE_CODE } from '@middleware/types';

export const formatCurrency = (
  value: number,
  prefix?: string,
  decimals = 0
) => {
  if (typeof value !== 'number') {
    return 'Invalid Input';
  }

  const numStr = value.toFixed(decimals);
  const [integerPart, decimalPart] = numStr.split('.');
  const formattedIntegerPart = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    '.'
  );
  const formattedPrefix = prefix
    ? `${prefix} ${formattedIntegerPart}`
    : `${formattedIntegerPart}`;
  const formattedNumber = decimals
    ? `${formattedPrefix},${decimalPart}`
    : `${formattedPrefix}`;

  return formattedNumber;
};

export const isApiSuccess = (status: number) => {
  return status === API_RESPONSE_CODE.SUCCESS;
};

export const capitalizeWord = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1).toLocaleLowerCase();
};

export const capitalizeLetter = (letter: string) => {
  const words = letter.split(' ');
  const capitalized = words.map(word => capitalizeWord(word));

  return capitalized.join(' ');
};

export const setColorOpacity = (color: string, opacity: number): string => {
  color = color.replace(/^#/, '');

  const r = parseInt(color.slice(0, 2), 16);
  const g = parseInt(color.slice(2, 4), 16);
  const b = parseInt(color.slice(4, 6), 16);

  opacity = Math.max(0, Math.min(1, opacity));

  const rgbaColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;

  return rgbaColor;
};

export const getRangeDays = (startDate: Date, endDate: Date) => {
  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];
  const days: string[] = [];

  if (endDate.getTime() - startDate.getTime() >= 7 * 24 * 60 * 60 * 1000) {
    return dayNames;
  }

  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const dayName = dayNames[currentDate.getDay()];
    if (!days.includes(dayName)) {
      days.push(dayName);
    }

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
};
