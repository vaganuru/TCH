// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update text, events, people.
// Media files live in /public/media (run `npm run fetch-assets` once to pull
// them from the old site, or drop your own files in with the same names).
// ---------------------------------------------------------------------------

export const ORG = {
  name: 'Telugu Community Hamburg e.V.',
  short: 'TCH Hamburg',
  register: 'VR 25642',
  founded: 2016,
  email: 'tchhamburglive@gmail.com',
  phone: '+49 176 59943022',
  phoneHref: 'tel:+4917659943022',
  address: 'Redderkoppel 14A, 22399 Hamburg, Germany',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Redderkoppel+14A+22399+Hamburg',
  facebook: 'https://www.facebook.com/groups/369086279244807',
  instagram: 'https://www.instagram.com/tchhamburg/',
};

// Website credit shown in the footer (set to null to hide)
export const CREDIT = {
  name: 'Bharathi Vanganuru',
  url: 'https://github.com/vaganuru',
  photo: 'https://avatars.githubusercontent.com/u/170834?s=96',
};

export const NAV = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/about', label: 'About Us', icon: 'ℹ️' },
  { to: '/membership', label: 'Membership', icon: '👥' },
  { to: '/gallery', label: 'Gallery', icon: '🖼️' },
  { to: '/events', label: 'Events', icon: '🎉' },
  { to: '/calendar', label: 'Calendar', icon: '📅' },
  { to: '/contact', label: 'Contact', icon: '📞' },
  { to: '/leadership', label: 'Leadership', icon: '🧑‍💼' },
  { to: '/temple', label: 'Temple Project', icon: '🛕' },
];

const A = (file) => `/media/${file}`;

// Home page hero carousel
export const HERO_SLIDES = [
  { src: A('slide8.jpeg'), caption: 'Srinivasa Kalyanam 2024' },
  { src: A('calender.jpeg'), caption: 'Calendar 2025' },
  { src: A('slide3.jpeg'), caption: 'Srinivasa Kalyanam 2023' },
  { src: A('Seeta.jpg'), caption: 'Seeta Rama Kalyanam 2024' },
  { src: A('Mar2025.jpeg'), caption: 'Samprokshana Abhishekam 2024' },
  { src: A('slide5.jpeg'), caption: 'Srivari Abhishekam & Kumkumarchana' },
];

// Featured promo on the home page (set to null to hide)
export const PROMO = {
  title: 'TTD Srinivasa Kalyanam 2025',
  text: 'Tickets for our annual TTD Srinivasa Kalyanam in Hamburg are available online.',
  image: A('flyer-TTD-2025.png'),
  url: 'https://buytickets.at/telugucommunityhamburg/1825398',
  cta: 'Enroll / Buy tickets',
};

export const VIDEOS = [
  A('Swami-idiols.mp4'),
  A('slide_vedio4.mp4'),
  A('slide-vedio3.mp4'),
  A('slide_vedio2.mp4'),
  A('slide6.mp4'),
];

export const GALLERY_IMAGES = [
  { src: A('ttd.jpeg'), caption: 'Srinivasa Abhishekam & Kumkumarchana' },
  { src: A('img4.png'), caption: 'Srinivasa Abhishekam & Kumkumarchana' },
  { src: A('img1.png'), caption: 'Srinivasa Abhishekam & Kumkumarchana' },
  { src: A('img2.png'), caption: 'Srinivasa Abhishekam & Kumkumarchana' },
  { src: A('img3.png'), caption: 'Srinivasa Abhishekam & Kumkumarchana' },
];

export const GALLERY_VIDEOS = VIDEOS.slice(1);

export const EVENTS = [
  {
    title: 'Samprokshana Abhishekam & Telugu New Year',
    date: '2025-03-30',
    place: 'Bürgerhaus Hamburg',
    image: A('Mar2025.jpeg'),
    text: 'Telugu New Year celebration with cultural performances, traditional food and festivities.',
  },
  {
    title: 'Sri Srinivasa Kalyanam',
    date: '2024-11-23',
    place: 'Sri Venkateswara Temple, Hamburg',
    image: A('TTD2024.jpeg'),
    text: 'The devotional celestial wedding of Lord Venkateswara, performed with traditional rituals.',
  },
  {
    title: 'Sri Seetha Rama Kalyanam',
    date: '2024-04-28',
    place: 'Buchholz',
    image: A('Seeta.jpg'),
    text: 'An evening of dance, music and community celebration around the divine wedding of Sita and Rama.',
  },
];

// Calendar, newest year first
export const CALENDAR = {
  2025: [
    { date: 'Every Saturday', title: 'Sri Venkateswara Swamy Pooja (VSK)', image: A('year2025.png') },
    { date: 'Mar 30', title: 'Samprokshana Abhishekam & Kumkumarchana', image: A('mar2025.jpeg') },
    { date: 'May 5', title: 'Narasimha Jayanti', image: A('may2025.jpg') },
    { date: 'Jun 21', title: 'International Yoga Day', image: A('jun2025.jpg') },
    { date: 'Jul 6', title: 'Tholi Ekadasi', image: A('Jul2025.png') },
    { date: 'Jul 17', title: "Chinna Jeeyar Swamy's Visit", image: A('Jul172025.jpg') },
    { date: 'August', title: 'Sri Varalakshmi Vratam' },
    { date: 'September', title: 'TTD Srinivasa Kalyanam', image: A('ttd.jpeg') },
    { date: 'November', title: 'Diwali Celebrations' },
  ],
  2024: [
    { date: 'February', title: 'Telugu Bala Levara', image: A('feb2024.jpeg') },
    { date: 'March', title: 'Maha Shivaratri Pooja', image: A('mar2024.jpeg') },
    { date: 'Apr 28', title: 'First-ever Sri Sita Rama Kalyanam', image: A('apr2024.png') },
    { date: 'Nov 21', title: 'TTD Samprokshana Abhishekam', image: A('nov20241.png') },
    { date: 'Nov 23', title: 'Sri Srinivasa Kalyanam', image: A('nov20242.png') },
  ],
  2023: [
    { date: 'March', title: 'Ugadi Celebrations', image: A('mar2023.png') },
    { date: 'Oct 3', title: 'Sri Srinivasa Kalyanam', image: A('oct2023.png') },
  ],
  2022: [{ date: 'October', title: 'Dasara & Bathukamma', image: A('oct2022.png') }],
  2021: [{ date: 'October', title: 'Dasara & Bathukamma', image: A('oct2021.png') }],
  2020: [{ date: 'October', title: 'Dasara & Bathukamma', image: A('oct2020.png') }],
};

export const LEADERSHIP = [
  { name: 'Rajendra Prasad Vatambeti', role: 'Chairperson', image: A('president.jpeg') },
  { name: 'Suman Chaganti', role: 'Vice Chairperson', image: A('vp.jpeg') },
  { name: 'Srimadhavi Nakarikanti', role: 'General Secretary', image: A('gs.jpeg') },
  { name: 'Syed Shahin Sulthana', role: 'Treasurer', image: A('finance.jpeg') },
  { name: 'Chanakya Vajjala', role: 'Deputy Treasurer', image: A('afc.jpeg') },
  { name: 'Bharath Reddy Inimerla', role: 'Youth Coordinator', image: A('sport.jpeg') },
];

export const TEMPLE_IMAGE = A('temple4.png');
