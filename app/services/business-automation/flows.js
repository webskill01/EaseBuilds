// Example runs for the hero. Every name and number here is made up.
export const FLOWS = [
  {
    name: 'New enquiry',
    steps: [
      ['A message comes in', '“What are your fees?”'],
      ['It is saved in your sheet', 'Rahul, 98765 43210'],
      ['The reply is written', 'Fees and timings, one tap to send'],
      ['A reminder is set', 'Call back tomorrow, 11 am'],
    ],
  },
  {
    name: 'Fee due',
    steps: [
      ['A due date is close', 'Priya, class 10, due Friday'],
      ['The message is written', 'Name, amount and date filled in'],
      ['Your staff taps send', 'From your own number'],
      ['It is marked paid', 'The sheet updates itself'],
    ],
  },
  {
    name: 'Booking',
    steps: [
      ['A booking comes in', 'Airport drop, Sunday 6 am'],
      ['The diary is checked', 'That slot is free'],
      ['The driver is told', 'Name, time and pickup point'],
      ['Both get a reminder', 'Saturday evening'],
    ],
  },
]
