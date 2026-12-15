export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  status: 'completed' | 'active' | 'upcoming';
  location?: string;
  description?: string;
  subItems?: string[];
}

export interface GuestProfile {
  id: string;
  name: string;
  role: string;
  title: string;
  isHost?: boolean;
  citation: string;
  unit: string;
}

export interface GalleryItem {
  id: string;
  category: 'Cultural' | 'Parade' | 'Activities';
  type: 'photo' | 'video';
  title: string;
  caption: string;
  imageUrl: string;
}

export interface EventConfig {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  targetIsoDate: string;
  schedule: ScheduleItem[];
  guests: GuestProfile[];
  appreciation: {
    salutation: string;
    body: string;
    closing: string;
  };
}

export const WASA_2026_EVENT: EventConfig = {
  id: 'wasa-2026',
  badge: 'WASA 2026',
  title: 'Programme of Events for the',
  subtitle: 'West African Social Activities (WASA)',
  dateLabel: 'Monday, 21 December 2026',
  timeLabel: '1400 Hours (2:00 pm)',
  venue: 'Signals Barracks Parade Ground, Mile 2 - Lagos',
  targetIsoDate: '2026-12-21T14:00:00+01:00',
  schedule: [
    {
      id: 's1',
      time: '1400 – 1430',
      title: 'Arrival of Soldiers and Families',
      status: 'completed',
      location: 'Organizing Committee',
    },
    {
      id: 's2',
      time: '1430 – 1500',
      title: 'Arrival of Officers and Families',
      status: 'completed',
      location: 'Organizing Committee',
    },
    {
      id: 's3',
      time: '1500 – 1505',
      title: 'Arrival of Invited Guests',
      status: 'completed',
      location: 'Organizing Committee',
    },
    {
      id: 's4',
      time: '1505 – 1510',
      title: 'Arrival of Commandant NASS',
      status: 'completed',
      location: 'Organizing Committee',
    },
    {
      id: 's5',
      time: '1510 – 1515',
      title: 'Arrival of Commander Corps of Signals',
      status: 'completed',
      location: 'Commandant NASS',
    },
    {
      id: 's6',
      time: '1515 – 1520',
      title: 'Arrival of Special Guest of Honour',
      status: 'active',
      location: 'CCS',
    },
    {
      id: 's7',
      time: '1520 – 1525',
      title: 'Opening Prayers',
      status: 'upcoming',
      location: 'Chaplain Protestant SOC',
    },
    {
      id: 's8',
      time: '1525 – 1535',
      title: 'Welcome Address',
      status: 'upcoming',
      location: 'CCS',
    },
    {
      id: 's9',
      time: '1535 – 1550',
      title: 'Tour of Stands by SGOH',
      status: 'upcoming',
      location: 'SGOH, CCS, Comds',
    },
    {
      id: 's10',
      time: '1555 – 1715',
      title: 'Cultural Display / Performance',
      status: 'upcoming',
      location: 'MC/Comedian & PT Offr',
      description: 'Cultural troupes, fashion runway, lunch interlude, games & tug of war.',
      subItems: [
        'a. Dance Troupe 1',
        'b. Fashion Runway',
        'c. Serving of Lunch (Musical Interlude)',
        'd. Dance Troupe 2',
        'e. Dance Troupe 3',
        'f. Game 1',
        'g. Game 2',
        "h. Magajiya's March Past",
        'i. Dance Troupe 4',
        'j. Dance Troupe 5',
        'k. Presentation from NASS Children',
        'l. Game 3',
        'm. Tug of War 1 (Magajiya vs Female Soldier)',
        'n. Tug of War 2 (NAS Male Sldrs vs FRSC)',
      ],
    },
    {
      id: 's11',
      time: '1715 – 1725',
      title: 'Presentation of Gift Items to Widows',
      status: 'upcoming',
      location: 'CCS',
    },
    {
      id: 's12',
      time: '1725 – 1735',
      title: 'Presentation of Awards to Deserving Soldiers',
      status: 'upcoming',
      location: 'SGOH',
    },
    {
      id: 's13',
      time: '1735 – 1740',
      title: 'Remarks by Special Guest of Honour',
      status: 'upcoming',
      location: 'SGOH',
    },
    {
      id: 's14',
      time: '1740 – 1750',
      title: 'Presentation of Gifts and Souvenirs',
      status: 'upcoming',
      location: 'CCS',
    },
    {
      id: 's15',
      time: '1750 – 1755',
      title: 'Vote of Thanks',
      status: 'upcoming',
      location: 'Chairman LOC',
    },
    {
      id: 's16',
      time: '1755 – 1759',
      title: 'Beating of the Retreat',
      status: 'upcoming',
      location: 'NA Band',
    },
    {
      id: 's17',
      time: '1800',
      title: 'Burn Fire',
      status: 'upcoming',
      location: 'SGOH',
    },
    {
      id: 's18',
      time: '1805 – 1810',
      title: 'Special Guest of Honour Departs',
      status: 'upcoming',
      location: 'Chairman WASA Committee',
    },
  ],
  guests: [
    {
      id: 'host',
      name: 'Maj Gen MT Abdullahi',
      role: 'Commander Corps of Signals',
      title: 'Host',
      isHost: true,
      unit: 'Headquarters Nigerian Army Signals',
      citation:
        'Major General Mohammed Tanimu Abdullahi leads the Nigerian Army Signals Corps, driving tactical communications modernization, cyber resilience, and regimental camaraderie.',
    },
    {
      id: 'sgoh',
      name: 'Special Guest of Honour',
      role: 'Chief of Army Staff Representative',
      title: 'Special Guest of Honour',
      unit: 'Army Headquarters, Abuja',
      citation:
        'Representing the Chief of Army Staff at the 2026 West African Social Activities (WASA) to celebrate esprit de corps and family unity.',
    },
    {
      id: 'goh',
      name: 'Guest of Honour',
      role: 'General Officer Commanding 81 Div',
      title: 'Guest of Honour',
      unit: '81 Division Nigerian Army, Lagos',
      citation:
        'Distinguished senior officer joining the Signals Corps to commemorate a successful training year and cultural heritage.',
    },
  ],
  appreciation: {
    salutation: 'Appreciation',
    body: 'The Commander Corps of Signals, Major General Mohammed Tanimu Abdullahi, on behalf of officers and soldiers of the Nigerian Army Signals, expresses his heartfelt gratitude to all invited guests, families and friends for their active participation and support toward the successful celebration of WASA 2026.\n\nYour presence, dedication and overwhelming support are deeply appreciated.',
    closing: 'God bless!',
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'Cultural',
    type: 'photo',
    title: 'NASS Children Cultural Troupe',
    caption: 'Energetic traditional dance performance by NASS children.',
    imageUrl: '/images/gallery/gallery-1.jpg',
  },
  {
    id: 'g2',
    category: 'Activities',
    type: 'photo',
    title: 'Female Soldiers Tug of War',
    caption: 'Spirited inter-unit Tug of War competition at the parade ground.',
    imageUrl: '/images/gallery/gallery-2.jpg',
  },
  {
    id: 'g3',
    category: 'Cultural',
    type: 'photo',
    title: 'Traditional Dance & Drummers',
    caption: 'Vibrant cultural troupe performing with live traditional drums.',
    imageUrl: '/images/gallery/gallery-3.jpg',
  },
  {
    id: 'g4',
    category: 'Cultural',
    type: 'photo',
    title: 'Cultural Talking Drum Ensemble',
    caption: 'Master drummers and vocalists energizing the WASA arena.',
    imageUrl: '/images/gallery/gallery-4.jpg',
  },
  {
    id: 'g5',
    category: 'Cultural',
    type: 'photo',
    title: 'Masquerade Heritage Display',
    caption: 'Colorful traditional masquerade procession and cultural chants.',
    imageUrl: '/images/gallery/gallery-5.jpg',
  },
  {
    id: 'g6',
    category: 'Activities',
    type: 'photo',
    title: 'Children Fun & Bouncy Slide',
    caption: 'Families and children enjoying the WASA funfair.',
    imageUrl: '/images/gallery/gallery-6.jpg',
  },
  {
    id: 'g7',
    category: 'Cultural',
    type: 'photo',
    title: 'Atilogwu & Royal Cultural Dancers',
    caption: 'Dazzling cultural dancers entertaining guests at the VIP pavilion.',
    imageUrl: '/images/gallery/gallery-7.jpg',
  },
  {
    id: 'g8',
    category: 'Parade',
    type: 'photo',
    title: "Magajiya's March Past",
    caption: 'Smartly turned-out female soldiers on ceremonial march past.',
    imageUrl: '/images/gallery/gallery-8.jpg',
  },
  {
    id: 'g9',
    category: 'Activities',
    type: 'photo',
    title: 'Ceremonial Burn Fire',
    caption: 'Traditional WASA bonfire symbolizing unity and renewal.',
    imageUrl: '/images/gallery/gallery-9.jpg',
  },
  {
    id: 'g10',
    category: 'Activities',
    type: 'photo',
    title: 'Signals Command Food Stands',
    caption: 'Specialties and roasted delicacies at the WASA cuisine pavilion.',
    imageUrl: '/images/gallery/gallery-10.jpg',
  },
];



