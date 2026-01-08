import { useMemo } from 'react'
import * as COMPONENT from '@components/index'

interface IProps {}

const protectionData = [
  {
    data: 'This privacy policy describes FOOMA Groups privacy practices for the Personal Data we collect ("Policy")'
  },
  {
    data: 'FOOMA Group makes every effort to ensure that all of our business practices involving the use of your information comply with the privacy regulations in the countries in which we operate.'
  },
  {
    data: 'When you use certain online services on our Application, including but not limited to Online Reservations, Online Orders, through computers and social media pages that we control, offline applications or channels (collectively the "Services"), FOOMA Group may ask questions. You are required to provide certain information relating to you by filling out and submitting online forms.'
  },
  {
    data: 'Therefore, FOOMA Group does not only wish to inform you of your privacy rights in connection with your use of our Application, but also explain how we intend to respect it. By accessing or using our Application and any pages thereof, you agree to the following terms of the Policy which acceptance is a term of the terms and conditions by and from the FOOMA Group.'
  }
]

const personalDataUsed = [
  {
    data: 'To provide the requested Service to you;'
  },
  {
    data: 'To provide you with useful content;'
  },
  {
    data: 'To ensure the proper functioning of our Service;'
  },
  {
    data: 'To offer and improve our Services;'
  },
  {
    data: 'To provide you with requested information or technical support;'
  },
  {
    data: 'To facilitate your movement through our Application or your use of our Services;'
  },
  {
    data: 'To improve the advertising and marketing of our Services;'
  },
  {
    data: 'To diagnose problems with our servers or our Services;'
  },
  {
    data: 'To administer our Application and communicate with you;'
  },
  {
    data: 'In connection with our security and maintenance program;'
  },
  {
    data: 'To target potential customers with our products or services (such targeting is only done with your consent if your consent is required by applicable law);'
  },
  {
    data: 'To assist us in offering you a personalized experience or in customizing our Services for you; and'
  },
  {
    data: 'As stated otherwise in this Policy.'
  }
]

const personalDataClosed = [
  {
    data: 'Your Personal Data may, for the purposes described above, be transferred or disclosed to any company within the FOOMA Group and it is affiliated/related companies ("FOOMA Group") wherever located in Indonesia.'
  },
  {
    data: 'The Personal Data that you provide in connection with Online Registration with FOOMA Group is protected in several ways.'
  },
  {
    data: 'Access by you to Personal Data stored in FOOMA LIFESTYLE™ Apps is available through your User Identity and Password. We strongly recommend that you dont divulge your password to anyone.'
  },
  {
    data: 'Within the FOOMA Group, only selected staff and contractors affiliated with the FOOMA Group have access to the server via your password.'
  },
  {
    data: 'If FOOMA Group no longer needs your Personal Data for each Service, then FOOMA Group has the right and can permanently delete your Personal Data without prior notice.'
  }
]

const retentionData = [
  {
    data: 'You have the right to access, update, and change, correct or delete your Personal Data and preferences at any time.'
  },
  {
    data: 'You can change certain Personal Data yourself. This can be done by logging into your profile with your User Identity and Password, changing the appropriate information, and submitting the modified form (following the instructions on the Application). Your access to this Personal Data must be granted at any time unless there is a disruption on our servers.'
  },
  {
    data: 'If you wish to review, correct, update, suppress, restrict, or delete the Personal Data that you have previously provided to us, or if you wish to receive an electronic copy of your Personal Data, you can contact us at membership@fooma.co.id'
  }
]

const approvalData = [
  {
    data: 'By providing your Personal Data, you freely agree, subject to the conflicting notification as given below, to FOOMA Group using and processing your Personal Data for the Services set out on this page and, if necessary, transferring your Personal Data. to serve you to companies in the FOOMA Group wherever they are and from time to time.'
  },
  {
    data: 'If you do not want Personal Data to be Processed for any or all of the Services mentioned above, you must indicate your preferences in the email text. If you wish to delete your Personal Data from the FOOMA Group promotional email and/or our other emails providing you with information about new products and services or offers that we believe may be of interest to you, please unsubscribe by clicking the "Unsubscribe" button in any email. that you receive.'
  }
]

const Page: React.FC<IProps> = () => {
  const renderDesc = useMemo(() => {
    return (
      <div className=''>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            We, PT Selera Kreasi Bangsa and/or its subsidiaries and affiliates (referred to as &quot;Legit&quot;,
            &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), value you as our customer and are committed to
            safeguarding the privacy of our customers and users including its personal information which you have
            entrusted us with (&quot;Personal Data&quot;).
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            This Privacy Policy (&quot;Policy&quot;) applies to all Users of our websites, mobile applications (not
            limited to User application and merchant application), services, and products (together, the &quot;FOOMA
            Platform&quot;), and this Policy describes how we collect, store, use, process, retain, transfer, disclose,
            and protect your Personal Data while using FOOMA Platform, unless otherwise covered by a separate privacy
            policy.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Please read this Policy thoroughly to ensure that you understand our data protection practices. Unless
            otherwise defined, all capitalised terms used in this Policy shall have the same meaning ascribed to them in
            the Terms of Use between you and Legit.
          </COMPONENT.TextM>
        </div>
      </div>
    )
  }, [])

  const renderAcknowledgment = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='text-left'>
            <COMPONENT.TextLL type='bold' variant='white/100'>
              ACKNOWLEDGEMENT AND CONSENT
            </COMPONENT.TextLL>
          </div>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            By accepting this Policy, you acknowledge that you have read and understood this Policy and you accept all
            of its terms. In particular, you agree and consent to us collecting, storing, using, processing, retaining,
            transferring, and disclosing your Personal Data in accordance with this Policy.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            In circumstances where you provide us with Personal Data relating to other individuals (such as Personal
            Data relating to your spouse, family members, friends, or other parties), you represent and warrant that you
            have obtained such individual’s consent for, and hereby consent on behalf of such individual to, the
            collection, use, disclosure and processing of his/her Personal Data by us.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            You may withdraw your consent to any or all collection, use, or disclosure of your Personal Data at any time
            by giving us reasonable notice in writing using the contact details stated below. You may also withdraw your
            consent for us to send you certain communications and information via “unsubscribe” feature contained in our
            messages to you.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Depending on the circumstances and the nature of the consent which you are withdrawing, you must understand
            and acknowledge that after such withdrawal of consent, you may no longer be able to use the FOOMA Platform
            or services. A withdrawal of consent by you may result in the termination of your account or your
            contractual relationship with us, with all accrued rights and obligations remaining fully reserved. Upon
            receipt of your notice to withdraw consent for any collection, use, or disclosure of your Personal
            Information, we will inform you of the likely consequences of such withdrawal so that you can decide if
            indeed you wish to withdraw consent. applies to all brands managed by the FOOMA Group, including the FOOMA
            LIFESTYLE™ Loyalty Program.
          </COMPONENT.TextM>
        </div>
      </div>
    )
  }, [])

  const renderProtection = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='text-justify'>
            <COMPONENT.TextLL type='bold' variant='white/100'>
              PROTECTION OF YOUR PERSONAL DATA
            </COMPONENT.TextLL>
          </div>
        </div>
        {protectionData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-white-100 text-justify'>{field.data}</li>
          </ul>
        ))}
      </div>
    )
  }, [])

  const renderPersonal = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextL variant='white/100' type='medium'>
              HOW DO WE COLLECT PERSONAL DATA?
            </COMPONENT.TextL>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextL variant='white/100' type='medium'>
              We and our service providers may collect Personal Data in a number of ways, including :
            </COMPONENT.TextL>
          </div>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium'>Our Offline Services</li>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We may collect Personal Data from you offline, such as when you visit one of the outlets we manage, place
              an order or reservation by telephone, contact customer service, or engage with us during face-to-face
              events.
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium'>Our Online Services</li>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              When making an order or reservation or using the FOOMA LIFESTYLE™ Apps service, information is required to
              identify you, contact you, and process your purchases and requests. This information typically includes
              your name, address, telephone number, email address, credit card number, and expiration date. You may want
              your purchase transaction with the FOOMA Group to be recognized in the loyalty program of a third party
              that has a relationship with the FOOMA Group. To do this, you must provide us with certain verification
              information such as a membership number in third-party programs. We also offer special discounts from time
              to time which may have qualification criteria.
            </COMPONENT.TextM>
          </div>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              From time to time, we offer other packages or services that involve third parties. If you take part in
              such a package or service, your Personal Data will be shared with the third party to the extent necessary
              to provide that service and process the purchase or request.
            </COMPONENT.TextM>
          </div>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              FOOMA Group may use the information you provide to send offers and information about the FOOMA LIFESTYLE™
              Membership service and the FOOMA Group and certain third parties. Your information will not be provided to
              these third parties but third-party offers will be given to FOOMA Group who will manage the distribution.
            </COMPONENT.TextM>
          </div>
          <li className='text-sm font-medium leading-5'>Registration in the FOOMA LIFESTYLE™ Loyalty Program</li>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              As a customer of the FOOMA Group, you have the opportunity to take part in its loyalty program, namely the
              FOOMA LIFESTYLE™ Loyalty Program. Loyalty programs are designed to provide a higher level of
              personalization and service, additional personal information will be required. Membership is voluntary. By
              choosing to register, you have agreed to the provision and use of your Personal Data as more specifically
              described in the Terms and Conditions.
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium'>Participate in Marketing Initiatives</li>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              To register for this service, we ask you to provide us with your email address, first name, last name &
              telephone number. You can unsubscribe at any time using the link provided in each email message and you
              will no longer receive email offers and promotions for the specified subscription, as the case may be. You
              can choose to receive email offers at any time.
            </COMPONENT.TextM>
          </div>
        </ul>
      </div>
    )
  }, [])

  const renderPersonalDataUsed = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We use Personal Data to provide you with various services, to develop new offerings, and to protect FOOMA
              Group and our customers as described below. In some cases, we will ask you to provide data to us directly.
              If you do not provide the data we request or prevent us from collecting such data, we may not be able to
              provide the requested service.
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We use Personal Data for our legitimate business interests, including the following :
            </COMPONENT.TextM>
          </div>
        </div>
        {personalDataUsed.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside  text-white-100  mb-2'>
            <li className='text-sm leading-5 text-white-100 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
        <div className='flex items-center justify-between mb-2'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We also use the information we receive in an aggregated and anonymous format to generate reports on trends
              and statistics, such as mobile search trends, email open rates by industry, campaign best practices, or
              the number of users who have been known, or clicked on, on our App or evaluate or purchase our products
              and services.
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              The payment information that you provide to us, including credit card data, will only be used to
              facilitate payment for our products and services.
            </COMPONENT.TextM>
          </div>
        </div>
      </div>
    )
  }, [])

  const renderPersonalDataClosed = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              WHO AND WHERE IS YOUR PERSONAL DATA DISCLOSED?
            </COMPONENT.TextM>
          </div>
        </div>
        {personalDataClosed.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We store the personal data we collect from you where we have a legitimate business need in progress (for
              example, to provide you with the services you have requested or to comply with applicable legal, tax, or
              accounting requirements) or for as long as is necessary for the purposes described in this privacy policy.
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              FOOMA Group will make the best efforts to protect your personal data from loss or unlawful use by
              providing technical measures and appropriate organizational policies.
            </COMPONENT.TextM>
          </div>
        </div>
      </div>
    )
  }, [])

  const renderRetention = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              RETENTION OF YOUR PERSONAL DATA
            </COMPONENT.TextM>
          </div>
        </div>
        {retentionData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              In your request, please explain what Personal Data you wish to change, whether you want your Personal Data
              to be hidden from our database or other restrictions that you wish to use in the use of your Personal
              Data. For your protection, we only fulfill requests for Personal Data associated with the specific email
              address you used to submit your request, and we may need to verify your identity before fulfilling your
              request. We will try to fulfill your request as quickly as possible.
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Please note that we may need to retain certain information for record-keeping purposes and/or to complete
              any transactions that you initiated before requesting change or deletion (for example, when you make a
              purchase or reservation or enter a promotion, you may not be able to change or delete your Personal Data.
              awarded until after completion of the purchase, reservation, or promotion). There may also be residual
              information that will remain in our database and other records, which will not be deleted. In addition,
              there may be certain information that we may not allow you to review, for legal, security, or other
              reasons.
            </COMPONENT.TextM>
          </div>
        </div>
      </div>
    )
  }, [])

  const renderApproval = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              APPROVAL
            </COMPONENT.TextM>
          </div>
        </div>
        {approvalData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
      </div>
    )
  }, [])

  const renderPrivacyPolicyUpdate = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              PRIVACY POLICY UPDATES
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              We may update or change this Privacy Policy from time to time, to comply with the law or to comply with
              our business requirements that may change. When we update our Privacy Notice, we will take appropriate
              steps to notify you, consistently, of the significance of the changes we make. Any updates or amendments
              will be posted on our website or application. By continuing to access the website/application, your access
              and your use of us will be subject to these updates and changes.
            </COMPONENT.TextM>
          </div>
        </div>
      </div>
    )
  }, [])

  const renderGeneralInformation = useMemo(() => {
    return (
      <div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              GENERAL INFORMATION
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              For the purposes of this notification, the FOOMA Group includes all direct and indirect subsidiaries and
              companies related to the FOOMA Group from time to time and anywhere in Indonesia. Further information
              about the FOOMA Group can be obtained from :
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Head Office FOOMA Group
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Gandaria 8 Office Tower Lantai 29 #A & D, Kby. Lama, Kota Jakarta Selatan, DKI Jakarta 12240
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              E. <a className='text-gray-500 underline'>help@fooma.co.id</a>
            </COMPONENT.TextM>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <div className='mb-2 text-justify'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              T. +62 817-831-363
            </COMPONENT.TextM>
          </div>
        </div>
      </div>
    )
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <COMPONENT.BaseContainer>
          <div className='bg-scaffold-100'>
            <div className='px-6 pt-6 mb-2 bg-scaffold-100'>{renderDesc}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderAcknowledgment}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderProtection}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderPersonal}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderPersonalDataUsed}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderPersonalDataClosed}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderRetention}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderApproval}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderPrivacyPolicyUpdate}</div>
            <div className='px-6 pt-2 mb-4 bg-scaffold-100'>{renderGeneralInformation}</div>
          </div>
        </COMPONENT.BaseContainer>
      </>
    )
  }, [
    renderDesc,
    renderAcknowledgment,
    renderProtection,
    renderPersonal,
    renderPersonalDataUsed,
    renderPersonalDataClosed,
    renderRetention,
    renderApproval,
    renderPrivacyPolicyUpdate,
    renderGeneralInformation
  ])

  return renderMain
}

export default Page
