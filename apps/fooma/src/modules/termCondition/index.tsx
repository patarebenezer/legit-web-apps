import { useMemo } from 'react'
import * as COMPONENT from '@components/index'

interface IProps {}

const generalData = [
  {
    data: 'Fooma Rewards is an exclusive Loyalty Program created by Fooma to provide an extraordinary service to every Fooma customer.'
  },
  {
    data: 'The membership program is free for all customers and is intended for personal use only. Program is not intended for companies, charities, partnerships, or other entities. Any commercial use is prohibited.'
  },
  {
    data: 'Customers can register for membership through the Fooma App on iOs / Android devices.'
  },
  {
    data: 'Customers are required to provide valid information and accurate personal information at registration.'
  },
  {
    data: 'Customers will need to activate membership by verifying the phone number registered via OTP SMS and verify email address via email.'
  },
  {
    data: 'Fooma Rewards accounts and its privileges are non-transferable to others.'
  },
  {
    data: 'Fraudulent activities or illegal/prohibited activities may result in the termination of the participant’s membership program.'
  },
  {
    data: 'Customers are personally responsible for maintaining the confidentiality of their respective accounts and passwords. Fooma will not be responsible for any losses or problems arising from account misuse.'
  },
  {
    data: 'By registering on Fooma, each member is deemed to have read, understood, agreed, and is bound by the terms and conditions that apply in Fooma.'
  },
  {
    data: 'By participating in the Fooma Rewards, each member is deemed to agree and allow Fooma to communicate in all forms of information or promotions to members via push notifications, Whatsapp, emails, letters, text messages, and telephones as needed. Fooma will maintain and keep the confidentiality of member data in accordance with applicable laws and regulations in Indonesia.'
  },
  {
    data: 'Fooma maintains the right to amend, change or substitute the terms & conditions related to Loyalty Program Membership from time to time without prior notice.'
  },
  {
    data: 'Fooma reserves the right to clarify member’s ID, terminate, discontinue or cancel the Loyalty Program Membership at any time and in its sole discretion without prior notice.'
  },
  {
    data: 'For every entry to Fooma merchant’s outlets, members and their guests must follow the respective outlet’s entrance policy.'
  },
  {
    data: 'GoFood, GrabFood, and other similar delivery service providers are not allowed to have a Fooma account, collect Fooma Coins, and participate in activities to convert points into prizes.'
  },
  {
    data: 'Fooma reserves the right to terminate the Program at any time for any reason.'
  },
  {
    data: 'Fooma reserves the right at its sole discretion to blacklist any member who is considered breaking the code of conduct, code of ethics and rules of laws in terms of use and privacy policy and Fooma shall disclaim or refuse or deny any legal dispute or consequences arising from such blacklisting of the member.'
  }
]

const migrationData = [
  {
    data: 'All existing Ismaya Lifestyle Members will be migrated to the Fooma automatically. Members are required to download Fooma app and relog-in using the phone number from the existing account into the Fooma app and then verify the phone number through OTP.'
  },
  {
    data: 'During migration, existing Member’s Data Profile, Tier & Points will be re-evaluated then migrated with new specification tiers into the new loyalty program.'
  },
  {
    data: 'Member’s points will be extended one year from the date of migration.'
  },
  {
    data: 'Vouchers, Transaction History, Total Spending & Point History from the existing loyalty program will not be migrated into the new loyalty program.'
  }
]

const coinsData = [
  {
    data: 'You may earn Fooma Coins by making certain transactions on the Platform or in Fooma’s merchants outlet.'
  },
  {
    data: 'Each item will have different potential coins.'
  },
  {
    data: 'Fooma Coins that are given as a reward can be used as a rebate.'
  },
  {
    data: '1 Fooma Coins equals Rp 1.'
  },
  {
    data: 'Fooma Coins can not be cashed out & transferred.'
  },
  {
    data: 'Fooma has the right at any time (including, but not limited to, where members do not qualify for certain benefits or points in accordance with the rules of this program), Fooma can make corrections (i) the number of Fooma Coins or the amount of expenses credited to the members account, and (ii) other benefits that have been credited to a members account, including, but not limited to, any membership tier.'
  },
  {
    data: 'In the event that Fooma cancels a Membership or terminates the Program for any reason, all Coins earned on the Member’s account will be forfeited.'
  },
  {
    data: 'Coins expiry date will be 12 months from the earning month.'
  }
]

const Page: React.FC<IProps> = () => {
  const renderGeneral = useMemo(() => {
    return (
      <div className=''>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            General
          </COMPONENT.TextLL>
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
        {generalData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
      </div>
    )
  }, [])

  const renderMigration = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            MIGRATION
          </COMPONENT.TextLL>
        </div>
        {migrationData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
      </div>
    )
  }, [])

  const renderCoins = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            COINS AND REWARDS
          </COMPONENT.TextLL>
        </div>
        {coinsData.map((field: any, index: any) => (
          <ul key={index} className='list-disc list-inside text-white-100 mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>{field.data}</li>
          </ul>
        ))}
      </div>
    )
  }, [])

  const renderMembership = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='bold'>
            MEMBERSHIP TIER AND BENEFITS
          </COMPONENT.TextLL>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>
            Status upgrade is now based on the spending qualifications and total frequency visits
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Fooma has 4 tiers. The 4 tiers are described as follows:
          </li>
          <ol className='pl-5 mt-2 space-y-1 list-decimal list-inside mb-2'>
            <li className='text-sm leading-5 font-medium text-justify'>Basic</li>
            <div className='mb-2 text-justify'>
              <COMPONENT.TextM variant='white/100' type='medium'>
                All customers who have successfully registered as a new member will get Basic tier.
              </COMPONENT.TextM>
            </div>
            <li className='text-sm leading-5 font-medium text-justify'>Silver</li>
            <div className='mb-2 text-justify'>
              <COMPONENT.TextM variant='white/100' type='medium'>
                To reach the Silver tier, you have to make a minimum spending of 5 million in one year or visit 5x in a
                month. Once you reach the minimum spending or frequency visits, your membership tier will automatically
                be upgraded by the system.
              </COMPONENT.TextM>
            </div>
            <li className='text-sm leading-5 font-medium text-justify'>Gold</li>
            <div className='mb-2 text-justify'>
              <COMPONENT.TextM variant='white/100' type='medium'>
                To reach the Gold Tier, you have to make a minimum spending of 10 million in one year or visit 11x in a
                month. Once you reach the minimum spending or frequency visits, your membership tier will automatically
                be upgraded by the system.
              </COMPONENT.TextM>
            </div>
            <li className='text-sm leading-5 font-medium text-justify'>Platinum</li>
            <div className='mb-2 text-justify'>
              <COMPONENT.TextM variant='white/100' type='medium'>
                To reach the Platinum Tier, you have to make a minimum spending of 25 million in one year or visit 15x
                in a month. Once you reach the minimum spending or frequency visits, your membership tier will
                automatically be upgraded by the system.
              </COMPONENT.TextM>
            </div>
          </ol>
          <li className='text-sm leading-5 font-medium text-justify'>
            Each tier will have 6 months lifespan before having a new tier review.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Members that are not able to reach a certain threshold of spending or visits will be downgraded one tier.{' '}
            <u>During 2023, there will be no downgrade for all tier.</u>
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            All tiers frequency visits will reset on 1st of every month.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            All tiers spending will reset after 1 year validity in the current tier.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Privileges and benefits will be activated immediately upon successful registration.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Fooma may personalize the Promos given to you based on type of order, minimum order, distance from
            restaurant, time and other factors written in the internal policies of Fooma.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Promos may be valid for a limited time, expiry is subject to change.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Every benefit and service that has been provided for each tier in the Fooma Rewards has been determined by
            the PT Selera Kreasi Bangsaas appropriate and cannot be contested.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            PT Selera Kreasi Bangsa reserves the right to change or modify membership benefits at any time without prior
            notice.
          </li>
        </ul>
      </div>
    )
  }, [])

  const renderBirtday = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Birthday Discount
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get 10% Off on Food & Non-Alcoholic Beverages. Claim your birthday discount from D Day
            until D+6 from your birthday date
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Valid D-Day until D+6 from Birthday date.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid at all Ismaya outlets.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Valid for Dine in and delivery, applicable everyday (Monday to Sunday).
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid for food and non-alcoholic beverages.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Can not be accumulated with other vouchers programs.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza E Birra Makassar, Tokyo Belly and The
            People’s Cafe Balikpapan, and Kitchenette Medan.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Claim Birthday voucher on Fooma app.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Ismaya outlets.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Inform staff to claim the birthday discount and show the voucher code.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Enjoy the discount.</li>
        </ul>
      </div>
    )
  }, [])

  const renderAnniversary = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Anniversary Discount
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get 10% off on food and non-alcoholic beverages. Claim your anniversary discount from
            D-Day until D+6 from your wedding date.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>
            Valid on D-Day until D+6 from wedding anniversary date
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid at all Ismaya outlets.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Dine-in only. Applicable everyday (Monday to Sunday).
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid for food and non-alcoholic beverages.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Can not be accumulated with other vouchers programs.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza E Birra Makassar, Tokyo Belly and The
            People’s Cafe Balikpapan, and Kitchenette Medan.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Claim anniversary voucher on Fooma app.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Do a reservation and register your voucher code on the Fooma app.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Inform staff to claim the birthday discount and show the voucher code.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Enjoy the discount.</li>
        </ul>
      </div>
    )
  }, [])

  const renderOngkir = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Diskon Ongkir (Delivery Only)
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get x Delivery Discount on Your Order
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Valid with minimum order X.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid for delivery only.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid with any payment method.</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Redeem vouchers.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Input or use vouchers code.</li>
        </ul>
      </div>
    )
  }, [])

  const renderWelcome = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Welcome Coins
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Unlock your next tier to get bonus coins and more benefits.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>
            Bonus coins will be automatically added after you reach a new tier upgrade maximum 3 business days.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Get 5,000 bonus coins for upgrading to Silver tier.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>One time redeem only.</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Bonus coins will automatically be assigned to members accounts when they reach a new tier.
          </COMPONENT.TextM>
        </div>
      </div>
    )
  }, [])

  const renderQueue = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Priority Queue
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get priority waitlist in all our outlets.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Could be used for the registered member only.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Can be used with other benefits.</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Show your card on the FOOMA app to our team.
          </COMPONENT.TextM>
        </div>
      </div>
    )
  }, [])

  const renderAdvance = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Advance Reservations without MC
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: No minimum charge on your reservations.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'> Limited for selected tables only.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Can not be accumulated with other vouchers programs.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Show your wallet on the FOOMA app to our team.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Do a reservation only from the FOOMA app.</li>
        </ul>
      </div>
    )
  }, [])

  const renderValet = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Valet Parking*
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get free valet parking on Djournal House and Dragonfly.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>
            Only valid only at Dragonfly and Djournal House.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Show your wallet on the FOOMA app to our team.</li>
        </ul>
      </div>
    )
  }, [])

  const renderTable = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Table Placement Priority
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Now you can choose your favorite spot.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Could be used for the registered member only.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Can be used with other benefits.</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <COMPONENT.TextM variant='white/100' type='medium'>
          Reservation only from FOOMA app.
        </COMPONENT.TextM>
      </div>
    )
  }, [])

  const renderExclusive = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Exclusive Invitation for Newly Released Items
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: Get a chance to become the first to taste our new menu.
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Only valid for you and your plus 1.</li>
          <li className='text-sm leading-5 font-medium text-justify'>Can not be rescheduled.</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <COMPONENT.TextM variant='white/100' type='medium'>
          Show your invitation letter to our operational team and fill your reservation on our form.
        </COMPONENT.TextM>
      </div>
    )
  }, [])

  const renderSpending = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Spending Mission
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: One of the following or combination of:
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Bonus Coins</li>
          <li className='text-sm leading-5 font-medium text-justify'>Cash Voucher</li>
          <li className='text-sm leading-5 font-medium text-justify'>Percentage Discount</li>
          <li className='text-sm leading-5 font-medium text-justify'>Free Item</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>This mission is valid until [date].</li>
          <li className='text-sm leading-5 font-medium text-justify'>There is a minimum spending of IDR [x].</li>
          <li className='text-sm leading-5 font-medium text-justify'>This mission is valid at [brand/outlet].</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            The Bonus Coins Rewards will automatically be assigned to your account after you complete the mission.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid for dine-in and takeaway. [conditional]</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza E Birra Makassar, Tokyo Belly and The
            People’s Cafe Balikpapan, and Kitchenette Medan.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Bonus Coins:
          </COMPONENT.TextM>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>There is a minimum spending of IDR [x].</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Use your Fooma account while making an order or transactions.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Bonus Coins will be automatically assigned to your account.
          </li>
          <div className='mb-2 text-justify mt-3'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Cash Voucher/Percentage Discounts (already have the voucher code):
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Inform staff to claim the birthday discount and show the voucher code.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Enjoy the discount.</li>
          <div className='mb-2 text-justify mt-3'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Cash Voucher/Percentage Discounts (for next visit):
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Use your Fooma account while making an order or transactions.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            The voucher will be automatically assigned to your account.
          </li>
        </ul>
      </div>
    )
  }, [])

  const renderFrequency = useMemo(() => {
    return (
      <div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextLL variant='white/100' type='medium'>
            <b>PROGRAM</b>: Frequency Mission
          </COMPONENT.TextLL>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>DESCRIPTIONS</b>: One of the following or combination of:
          </COMPONENT.TextM>
        </div>
        <ul className='list-decimal list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Bonus Coins</li>
          <li className='text-sm leading-5 font-medium text-justify'>Cash Voucher</li>
          <li className='text-sm leading-5 font-medium text-justify'>Percentage Discount</li>
          <li className='text-sm leading-5 font-medium text-justify'>Free Item</li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>TERMS AND CONDITION:</b>
          </COMPONENT.TextM>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>This mission is valid until [date].</li>
          <li className='text-sm leading-5 font-medium text-justify'>There is a minimum spending of IDR [x].</li>
          <li className='text-sm leading-5 font-medium text-justify'>This mission is valid at [brand/outlet].</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            The Bonus Coins Rewards will automatically be assigned to your account after you complete the mission.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Valid for dine-in and takeaway. [conditional]</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza E Birra Makassar, Tokyo Belly and The
            People’s Cafe Balikpapan, and Kitchenette Medan.
          </li>
        </ul>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            <b>HOW TO USE:</b>
          </COMPONENT.TextM>
        </div>
        <div className='mb-2 text-justify'>
          <COMPONENT.TextM variant='white/100' type='medium'>
            Bonus Coins:
          </COMPONENT.TextM>
        </div>
        <ul className='list-disc list-inside text-white-100 mb-2'>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>There is a minimum spending of IDR [x].</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Use your Fooma account while making an order or transactions.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Bonus Coins will be automatically assigned to your account.
          </li>
          <div className='mb-2 text-justify mt-3'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Cash Voucher/Percentage Discounts (already have the voucher code):
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Inform staff to claim the birthday discount and show the voucher code.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>Enjoy the discount.</li>
          <div className='mb-2 text-justify mt-3'>
            <COMPONENT.TextM variant='white/100' type='medium'>
              Cash Voucher/Percentage Discounts (for next visit):
            </COMPONENT.TextM>
          </div>
          <li className='text-sm leading-5 font-medium text-justify'>Visit Fooma merchants.</li>
          <li className='text-sm leading-5 font-medium text-justify'>
            Use your Fooma account while making an order or transactions.
          </li>
          <li className='text-sm leading-5 font-medium text-justify'>
            The voucher will be automatically assigned to your account.
          </li>
        </ul>
      </div>
    )
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <COMPONENT.BaseContainer>
          <div className='bg-scaffold-100'>
            <div className='px-6 pt-6 mb-2 bg-scaffold-100'>{renderGeneral}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderMigration}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderCoins}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderMembership}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderBirtday}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderAnniversary}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderOngkir}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderWelcome}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderQueue}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderAdvance}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderValet}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderTable}</div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderExclusive} </div>
            <div className='px-6 pt-2 mb-2 bg-scaffold-100'>{renderSpending}</div>
            <div className='px-6 pt-2 mb-4 bg-scaffold-100'>{renderFrequency}</div>
          </div>
        </COMPONENT.BaseContainer>
      </>
    )
  }, [
    renderGeneral,
    renderMigration,
    renderCoins,
    renderMembership,
    renderBirtday,
    renderAnniversary,
    renderOngkir,
    renderWelcome,
    renderQueue,
    renderAdvance,
    renderValet,
    renderTable,
    renderExclusive,
    renderSpending,
    renderFrequency
  ])

  return renderMain
}

export default Page
