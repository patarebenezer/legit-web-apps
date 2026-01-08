import * as COMPONENT from '@components/index'

import Modal from '@mui/material/Modal'

const NotCompletedPayment = ({ open, onClose }: any) => {
  const handleClose = () => {
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <COMPONENT.BaseContainer className='bg-scaffold-100 flex justify-center items-center'>
        <COMPONENT.CardContainer className='w-[311px] h-[208]'>
          <div className='px-10 py-5'>
            <div className='text-center px-2 py-3'>
              <COMPONENT.TextL variant='white/100' type='medium' className='text-l'>
                You have not completed the payment
              </COMPONENT.TextL>
            </div>
            <div className='text-center py-2'>
              <COMPONENT.TextS variant='white/50' type='medium'>
                Please go to cashier to complete your payment.
              </COMPONENT.TextS>
            </div>
            <div className='text-center py-2'>
              <button onClick={onClose}>
                <COMPONENT.TextM variant='scl-green/100' type='medium'>
                  OK
                </COMPONENT.TextM>
              </button>
            </div>
          </div>
        </COMPONENT.CardContainer>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

type PropsCustomModal = {
  NotCompletedPayment: typeof NotCompletedPayment
}

const CustomModal = {
  NotCompletedPayment
} as PropsCustomModal

export default CustomModal
