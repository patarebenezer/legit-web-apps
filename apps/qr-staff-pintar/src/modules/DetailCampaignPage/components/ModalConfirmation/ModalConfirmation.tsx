//* React
import React from 'react';

//* Third Party Imports
import { UseMutationOptions } from '@tanstack/react-query';

//* Icons
import { BiSolidChevronRight } from 'react-icons/bi';

//* Components
import { BottomModal, Button, TextInput, TextLL } from '@src/components';

//* Utils
import { emailFormat } from '@src/utils/validation';

type ModalConfirmationProps = {
  showBottomSheet: boolean;
  onClose: () => void;
  isError: {
    email: boolean;
    name: boolean;
  };
  inputValue: {
    email: string;
    name: string;
  };
  setInputValue: (value: { email: string; name: string }) => void;
  setError: (value: { email: boolean; name: boolean }) => void;
  onSubmitData: () => void;
  querySubmitTracking: {
    isLoading: boolean;
    isError: boolean;
    isSuccess: boolean;
    mutate: (
      data?: unknown,
      options?: UseMutationOptions<unknown, unknown, unknown, unknown>
    ) => Promise<unknown>;
  };
};

export const ModalConfirmation = ({
  showBottomSheet,
  onClose,
  isError,
  inputValue,
  setInputValue,
  setError,
  onSubmitData,
  querySubmitTracking
}: ModalConfirmationProps) => {
  return (
    <BottomModal
      open={showBottomSheet}
      onDismiss={onClose}
      header={
        <TextLL
          type="bold"
          variant="white/100"
          className="flex items-center justify-center"
        >
          Submit data to confirm
        </TextLL>
      }
    >
      <div className="mx-7">
        <TextInput
          label="Email"
          onFocus={() => setError({ ...isError, email: false })}
          onBlur={() => setError({ ...isError, email: false })}
          onChange={(e) => {
            setInputValue({ ...inputValue, email: e });
          }}
          value={inputValue?.email}
          isError={
            isError?.email ||
            (!emailFormat.test(inputValue?.email) && inputValue?.email !== '')
          }
          errorMessage="Please type your email"
        />

        <TextInput
          label="Name"
          onFocus={() => setError({ ...isError, name: false })}
          onBlur={() => setError({ ...isError, name: false })}
          onChange={(e) => {
            setInputValue({ ...inputValue, name: e });
          }}
          value={inputValue?.name}
          isError={isError?.name && inputValue?.name === ''}
          errorMessage="Please type your name"
        />

        <Button
          className="mt-10"
          isLoading={querySubmitTracking?.isLoading}
          onClick={onSubmitData}
          isDisable={
            querySubmitTracking?.isLoading ||
            isError?.email ||
            isError?.name ||
            inputValue?.email === '' ||
            inputValue?.name === ''
          }
          rightIcon={
            <BiSolidChevronRight
              color="white"
              className="bounce-right"
              size={24}
            />
          }
        >
          Submit
        </Button>
      </div>
    </BottomModal>
  );
};
