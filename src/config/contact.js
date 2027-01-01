/**
 * The one owner of the contact details on the site. The practice does not exist, so nothing here may reach a real
 * person: the number only shows the form of a number in Bangladesh, and the mail domain is reserved for examples.
 * No page links to a phone, a chat, a mailbox or a social profile (tests/automated/contacts.test.js).
 */
export const CONTACT = {
  phone: { en: '+880 1XXX-XXXXXX', bn: '+৮৮০ ১XXX-XXXXXX' },
  email: 'hello@example.com',
  address: {
    en: '123/A, Greenview Plaza (3rd Floor), Mirpur Road, Dhanmondi, Dhaka',
    bn: 'গ্রিনভিউ প্লাজা (৩য় তলা), ১২৩/এ মিরপুর রোড, ধানমন্ডি, ঢাকা',
  },
  hours: {
    en: 'Sat–Thu: 5:00 PM – 9:00 PM',
    bn: 'শনি–বৃহস্পতি: বিকাল ৫টা – রাত ৯টা',
  },
  closed: { en: 'Friday: Closed', bn: 'শুক্রবার: বন্ধ' },
};

export default CONTACT;
