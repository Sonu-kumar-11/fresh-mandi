// Comprehensive directory of all 28 Indian States and 8 Union Territories
// with key agricultural districts and authentic APMC / Krishi Upaj Mandi names.
export const INDIA_MANDI_DATA = {
  'Andhra Pradesh': {
    code: 'AP',
    factor: 0.96,
    districts: {
      Guntur: ['Guntur APMC Mandi', 'Tenali Market Yard', 'Narasaraopet Mandi'],
      Chittoor: ['Madanapalle Tomato Mandi', 'Chittoor Fruit Market', 'Tirupati Rythu Bazaar'],
      Krishna: ['Vijayawada Gollapudi Mandi', 'Gudivada Market Yard', 'Nuzvid Mango Mandi'],
      Visakhapatnam: ['Visakhapatnam Rythu Bazaar', 'Anakapalle Mandi', 'Gajuwaka Market'],
      Kurnool: ['Kurnool Onion Mandi', 'Adoni Market Yard', 'Nandyal Mandi'],
    },
  },
  'Arunachal Pradesh': {
    code: 'AR',
    factor: 1.18,
    districts: {
      'Papum Pare': ['Itanagar Naharlagun Mandi', 'Doimukh Market Yard'],
      'West Kameng': ['Bomdila Fruit Market', 'Dirang Vegetable Mandi'],
      'Lower Subansiri': ['Ziro Hapoli Market Yard'],
    },
  },
  Assam: {
    code: 'AS',
    factor: 1.06,
    districts: {
      'Kamrup Metropolitan': ['Guwahati Pamohi Mandi', 'Fancy Bazaar Fruit Market', 'Beltola Market'],
      Dibrugarh: ['Dibrugarh Chowkidingee Mandi', 'Naharkatia Market'],
      Nagaon: ['Nagaon Haibargaon Mandi', 'Hojai Market Yard'],
      Silchar: ['Silchar Fatak Bazaar Mandi', 'Cachar Wholesale Yard'],
    },
  },
  Bihar: {
    code: 'BR',
    factor: 0.88,
    districts: {
      Patna: ['Patna Musallahpur Mandi', 'Meethapur Sabzi Mandi', 'Bihta Market Yard'],
      Muzaffarpur: ['Muzaffarpur Bazaar Samiti', 'Kanti Litchi Mandi'],
      Bhagalpur: ['Bhagalpur Sabzi Mandi', 'Kahalgaon Market Yard'],
      Gaya: ['Gaya Chandauti Mandi', 'Sherghati Market Yard'],
      Nalanda: ['Biharsharif Mandi', 'Hilsa Vegetable Yard'],
      Vaishali: ['Hajipur Banana Mandi', 'Mahnar Market Yard'],
    },
  },
  Chhattisgarh: {
    code: 'CG',
    factor: 0.9,
    districts: {
      Raipur: ['Raipur Dumartarai Mandi', 'Bhanpuri Sabzi Mandi', 'Abhanpur Yard'],
      Durg: ['Durg Ganj Mandi', 'Bhilai Power House Mandi'],
      Bilaspur: ['Bilaspur Tifra Mandi', 'Takhatpur Market Yard'],
      Bastar: ['Jagdalpur Krishi Upaj Mandi'],
    },
  },
  Goa: {
    code: 'GA',
    factor: 1.14,
    districts: {
      'North Goa': ['Mapusa Municipal Market', 'Panaji Market Yard'],
      'South Goa': ['Margao Wholesale Market', 'Ponda Agricultural Mandi'],
    },
  },
  Gujarat: {
    code: 'GJ',
    factor: 0.95,
    districts: {
      Ahmedabad: ['Ahmedabad Jamalpur APMC', 'Vasna Vegetable Market', 'Bavla APMC'],
      Surat: ['Surat APMC Market', 'Bardoli Market Yard', 'Navsari Road Yard'],
      Rajkot: ['Rajkot Bedi APMC', 'Gondal APMC Yard', 'Jetpur Market'],
      Vadodara: ['Vadodara Sayajipura APMC', 'Padra Vegetable Mandi'],
      Mehsana: ['Unjha APMC Yard', 'Mehsana Market Yard', 'Visnagar Mandi'],
      Junagadh: ['Junagadh APMC', 'Talala Mango Market Yard'],
    },
  },
  Haryana: {
    code: 'HR',
    factor: 0.94,
    districts: {
      Karnal: ['Karnal Grain & Veg Mandi', 'Gharaunda Sabzi Mandi'],
      Sonipat: ['Sonipat Subzi Mandi', 'Ganaur International Mandi'],
      Gurugram: ['Gurugram Khandsa Mandi', 'Sohna Market Yard'],
      Hisar: ['Hisar Sabzi Mandi', 'Hansi Market Yard'],
      Ambala: ['Ambala City Subzi Mandi', 'Ambala Cantt Yard'],
      Kurukshetra: ['Shahabad Potato Mandi', 'Thanesar Sabzi Mandi'],
    },
  },
  'Himachal Pradesh': {
    code: 'HP',
    factor: 1.08,
    districts: {
      Shimla: ['Shimla Bhattakufar Apple Mandi', 'Dhalli Subzi Mandi', 'Theog Market Yard'],
      Kullu: ['Kullu Bandrol Mandi', 'Bhuntar Fruit Market'],
      Solan: ['Solan APMC Tomato Mandi', 'Parwanoo Terminal Market'],
      Mandi: ['Mandi Takoli Sabzi Mandi', 'Sundernagar Yard'],
      Kangra: ['Kangra Sabzi Mandi', 'Palampur Market Yard'],
    },
  },
  Jharkhand: {
    code: 'JH',
    factor: 0.91,
    districts: {
      Ranchi: ['Ranchi Pandara Mandi', 'Daily Market Sabzi Mandi', 'Piska More Yard'],
      'East Singhbhum': ['Jamshedpur Parsudih Mandi', 'Sakchi Market'],
      Dhanbad: ['Dhanbad Barwadda Mandi', 'Jharia Market Yard'],
      Bokaro: ['Bokaro Chas APMC Mandi'],
      Hazaribagh: ['Hazaribagh Bazar Samiti'],
    },
  },
  Karnataka: {
    code: 'KA',
    factor: 0.98,
    districts: {
      'Bengaluru Urban': ['Yeshwanthpur APMC', 'KR Market Wholesale', 'Binny Mill Fruit Market'],
      Mysuru: ['Mysuru Bandipalya APMC', 'Nanjangud Market Yard'],
      Kolar: ['Kolar Tomato APMC', 'Malur Vegetable Market'],
      Belagavi: ['Belagavi APMC Yard', 'Gokak Market Yard'],
      Hubballi: ['Hubballi Amargol APMC', 'Dharwad Market Yard'],
      Hassan: ['Hassan Potato APMC', 'Arsikere Market Yard'],
    },
  },
  Kerala: {
    code: 'KL',
    factor: 1.15,
    districts: {
      Ernakulam: ['Kochi Maradu Wholesale Market', 'Aluva Market Yard', 'Perumbavoor Mandi'],
      Thiruvananthapuram: ['Chalai Wholesale Market', 'Nedumangad Market'],
      Kozhikode: ['Kozhikode Palayam Market', 'Vellayil Fruit Yard'],
      Thrissur: ['Thrissur Sakthan Thampuran Market', 'Chalakudy Market'],
      Wayanad: ['Kalpetta Vegetable Market', 'Sulthan Bathery Mandi'],
    },
  },
  'Madhya Pradesh': {
    code: 'MP',
    factor: 0.87,
    districts: {
      Indore: ['Indore Devi Ahilya Bai Holkar Mandi', 'Choithram Sabzi Mandi', 'Mhow Yard'],
      Bhopal: ['Bhopal Karond Mandi', 'Berasia Market Yard'],
      Ujjain: ['Ujjain Krishi Upaj Mandi', 'Nagda Market Yard'],
      Jabalpur: ['Jabalpur Vijay Nagar Mandi', 'Sihora Market Yard'],
      Ratlam: ['Ratlam Onion & Veg Mandi', 'Jaora Market Yard'],
      Gwalior: ['Gwalior Laxmiganj Mandi', 'Dabra Market Yard'],
    },
  },
  Maharashtra: {
    code: 'MH',
    factor: 1.0,
    districts: {
      Nashik: ['Lasalgaon Onion APMC', 'Pimpalgaon Baswant APMC', 'Nashik Gultekdi Yard'],
      Pune: ['Pune Market Yard (Gultekdi)', 'Manchar APMC', 'Baramati Market Yard'],
      Mumbai: ['Vashi APMC Mumbai', 'Dadar Wholesale Vegetable Market', 'Byculla Fruit Market'],
      Nagpur: ['Nagpur Kalamna APMC', 'Katol Orange Mandi', 'Warud Citrus Yard'],
      Ratnagiri: ['Ratnagiri Alphonso Market', 'Chiplun APMC Yard'],
      Solapur: ['Solapur APMC Market', 'Pandharpur Pomegranate Mandi'],
      Jalgaon: ['Jalgaon Banana APMC', 'Bhusawal Market Yard'],
      Sangli: ['Sangli APMC Yard', 'Tasgaon Grape Market'],
    },
  },
  Manipur: {
    code: 'MN',
    factor: 1.14,
    districts: {
      'Imphal West': ['Imphal Khwairamband Ima Market', 'Lamphelpat Yard'],
      Bishnupur: ['Moirang Vegetable Market'],
      Churachandpur: ['Churachandpur Wholesale Mandi'],
    },
  },
  Meghalaya: {
    code: 'ML',
    factor: 1.12,
    districts: {
      'East Khasi Hills': ['Shillong Bara Bazaar (Iewduh)', 'Sohra Market'],
      'West Garo Hills': ['Tura Wholesale Market Yard'],
    },
  },
  Mizoram: {
    code: 'MZ',
    factor: 1.16,
    districts: {
      Aizawl: ['Aizawl Bara Bazaar Mandi', 'Bawngkawn Market'],
      Lunglei: ['Lunglei Vegetable Market'],
    },
  },
  Nagaland: {
    code: 'NL',
    factor: 1.15,
    districts: {
      Dimapur: ['Dimapur Super Market Mandi', 'Hongkong Market Yard'],
      Kohima: ['Kohima BOC Wholesale Market'],
    },
  },
  Odisha: {
    code: 'OD',
    factor: 0.91,
    districts: {
      Khordha: ['Bhubaneswar Aiginia Mandi', 'Unit-1 Wholesale Market'],
      Cuttack: ['Cuttack Chhatra Bazaar Mandi', 'Banki Market Yard'],
      Sambalpur: ['Sambalpur Bareipali Mandi'],
      Ganjam: ['Berhampur Wholesale Market', 'Bhanjanagar Yard'],
    },
  },
  Punjab: {
    code: 'PB',
    factor: 0.93,
    districts: {
      Ludhiana: ['Ludhiana Bahadurke Road Sabzi Mandi', 'Khanna Market Yard'],
      Amritsar: ['Amritsar Vallah Sabzi Mandi', 'Ajnala Market Yard'],
      Jalandhar: ['Jalandhar Maqsudan Mandi', 'Nakodar Potato Yard'],
      Patiala: ['Patiala Sanaur Road Mandi', 'Rajpura Market Yard'],
      Bathinda: ['Bathinda New Sabzi Mandi', 'Rampura Phul Yard'],
      Hoshiarpur: ['Hoshiarpur Kinnow Mandi', 'Dasuya Market Yard'],
    },
  },
  Rajasthan: {
    code: 'RJ',
    factor: 0.92,
    districts: {
      Jaipur: ['Jaipur Muhana Terminal Mandi', 'Chomu Sabzi Mandi', 'Kotputli Yard'],
      Jodhpur: ['Jodhpur Bhadwasia Mandi', 'Bilara Market Yard'],
      Kota: ['Kota Bhama Shah Mandi', 'Ramganj Mandi'],
      Udaipur: ['Udaipur Sabina Mandi', 'Fatehnagar Market Yard'],
      Alwar: ['Alwar Red Onion Mandi', 'Khairthal Market Yard'],
      Ajmer: ['Ajmer Sabzi Mandi', 'Pushkar Fruit Market'],
    },
  },
  Sikkim: {
    code: 'SK',
    factor: 1.16,
    districts: {
      Gangtok: ['Gangtok Lal Bazaar Organic Mandi', 'Singtam Market Yard'],
      Namchi: ['Namchi Organic Vegetable Market'],
    },
  },
  'Tamil Nadu': {
    code: 'TN',
    factor: 0.99,
    districts: {
      Chennai: ['Koyambedu Wholesale Market', 'Thirumazhisai Market Yard'],
      Coimbatore: ['Coimbatore MGR Wholesale Market', 'Mettupalayam Potato Mandi'],
      Madurai: ['Madurai Mattuthavani Central Market', 'Oddanchatram Vegetable Mandi'],
      Nilgiris: ['Ooty Uzhavar Sandhai', 'Coonoor Market Yard'],
      Salem: ['Salem Uzhavar Sandhai', 'Attur Market Yard'],
      Tiruchirappalli: ['Trichy Gandhi Market', 'Thuraiyur Yard'],
    },
  },
  Telangana: {
    code: 'TS',
    factor: 0.97,
    districts: {
      Hyderabad: ['Bowenpally Wholesale Mandi', 'Gaddiannaram Fruit Market', 'Gudimalkapur Yard'],
      Rangareddy: ['LB Nagar Rythu Bazaar', 'Shadnagar Market Yard'],
      Warangal: ['Warangal Enumamula APMC', 'Jangaon Market Yard'],
      Nizamabad: ['Nizamabad APMC Yard', 'Bodhan Market'],
      Karimnagar: ['Karimnagar Rythu Bazaar', 'Huzurabad Yard'],
    },
  },
  Tripura: {
    code: 'TR',
    factor: 1.07,
    districts: {
      'West Tripura': ['Agartala Battala Wholesale Market', 'Maharajganj Bazaar'],
      Gomati: ['Udaipur Vegetable Market Yard'],
    },
  },
  'Uttar Pradesh': {
    code: 'UP',
    factor: 0.86,
    districts: {
      Lucknow: ['Lucknow Dubagga Mandi', 'Sitapur Road Naveen Mandi', 'Alambagh Market'],
      Kanpur: ['Kanpur Naubasta Mandi', 'Chakarpur Fruit Mandi'],
      Agra: ['Agra Sikandra Potato Mandi', 'Fatehabad Market Yard'],
      Varanasi: ['Varanasi Paharia Mandi', 'Vishweshwarganj Market'],
      Prayagraj: ['Prayagraj Mundera Mandi', 'Naini Vegetable Yard'],
      Meerut: ['Meerut Lohia Nagar Mandi', 'Hapur Market Yard'],
      Bareilly: ['Bareilly Delapeer Mandi', 'Aonla Yard'],
      Gorakhpur: ['Gorakhpur Mahewa Mandi', 'Sahjanwa Yard'],
      Noida: ['Noida Phase-2 Phool & Sabzi Mandi', 'Dadri Market Yard'],
    },
  },
  Uttarakhand: {
    code: 'UK',
    factor: 1.01,
    districts: {
      Dehradun: ['Dehradun Niranjanpur Mandi', 'Vikasnagar Market Yard'],
      Nainital: ['Haldwani Navin Mandi', 'Ramnagar Fruit Yard'],
      'Udham Singh Nagar': ['Rudrapur APMC Mandi', 'Kashipur Market Yard'],
      Haridwar: ['Haridwar Jwalapur Mandi', 'Roorkee Market Yard'],
    },
  },
  'West Bengal': {
    code: 'WB',
    factor: 0.89,
    districts: {
      Kolkata: ['Kolkata Koley Market', 'Mechua Fruit Market', 'Sealdah Baithakkhana'],
      Hooghly: ['Sheoraphuli Regulated Market', 'Tarakeswar Potato Mandi'],
      Darjeeling: ['Siliguri Regulated Market', 'Matigara Wholesale Mandi'],
      Bardhaman: ['Burdwan Kalna Market', 'Memari Potato Yard'],
      Nadia: ['Krishnanagar Wholesale Mandi', 'Ranaghat Market'],
    },
  },
  // Union Territories (8)
  'Andaman and Nicobar Islands': {
    code: 'AN',
    factor: 1.24,
    districts: {
      'South Andaman': ['Port Blair Mohanpura Market', 'Junglighat Mandi'],
    },
  },
  Chandigarh: {
    code: 'CH',
    factor: 0.99,
    districts: {
      Chandigarh: ['Sector 26 Grain & Fruit Mandi', 'Sector 39 New Mandi'],
    },
  },
  'Dadra and Nagar Haveli and Daman and Diu': {
    code: 'DN',
    factor: 0.98,
    districts: {
      Silvassa: ['Silvassa APMC Vegetable Market'],
      Daman: ['Nani Daman Market Yard'],
    },
  },
  Delhi: {
    code: 'DL',
    factor: 1.03,
    districts: {
      'North Delhi': ['Azadpur APMC Mandi (Asia Largest)', 'Okhla Subzi Mandi'],
      'East Delhi': ['Ghazipur Fruit & Vegetable Mandi', 'Keshopur APMC Yard'],
      'South West Delhi': ['Najafgarh Sabzi Mandi', 'Narela Market Yard'],
    },
  },
  'Jammu and Kashmir': {
    code: 'JK',
    factor: 1.07,
    districts: {
      Srinagar: ['Srinagar Parimpora Fruit Mandi', 'Sopore Apple Mandi'],
      Jammu: ['Jammu Narwal Fruit & Veg Mandi', 'Kunjwani Market Yard'],
      Anantnag: ['Anantnag Jablipora Fruit Mandi'],
    },
  },
  Ladakh: {
    code: 'LA',
    factor: 1.28,
    districts: {
      Leh: ['Leh Main Bazaar Mandi', 'Choglamsar Produce Yard'],
      Kargil: ['Kargil Central Vegetable Market'],
    },
  },
  Lakshadweep: {
    code: 'LD',
    factor: 1.26,
    districts: {
      Kavaratti: ['Kavaratti Cooperative Produce Market'],
    },
  },
  Puducherry: {
    code: 'PY',
    factor: 0.99,
    districts: {
      Puducherry: ['Uzhavar Sandhai Thattanchavady', 'Goubert Wholesale Market'],
      Karaikal: ['Karaikal Agricultural Market'],
    },
  },
};

export const INDIAN_STATES = Object.keys(INDIA_MANDI_DATA).sort();

// Standard mandi commodities with realistic base India wholesale prices (₹ per Quintal = 100 kg)
export const MANDI_COMMODITIES = [
  { id: 'tomato', name: 'Tomato', hindiName: '', category: 'vegetable', baseModal: 2600, unit: 'Quintal', image: '/images/tomato.jpg' },
  { id: 'potato', name: 'Potato', hindiName: '', category: 'vegetable', baseModal: 1850, unit: 'Quintal', image: '/images/potato.jpg' },
  { id: 'onion', name: 'Red Onion', hindiName: '', category: 'vegetable', baseModal: 2400, unit: 'Quintal', image: '/images/onion.jpg' },
  { id: 'cabbage', name: 'Cabbage', hindiName: '', category: 'vegetable', baseModal: 1650, unit: 'Quintal', image: '/images/cabbage.jpg' },
  { id: 'brinjal', name: 'Brinjal', hindiName: '', category: 'vegetable', baseModal: 2200, unit: 'Quintal', image: '/images/brinjal.jpg' },
  { id: 'peas', name: 'Green Peas', hindiName: '', category: 'vegetable', baseModal: 4200, unit: 'Quintal', image: '/images/peas.jpg' },
  { id: 'carrot', name: 'Carrot', hindiName: '', category: 'vegetable', baseModal: 2900, unit: 'Quintal', image: '/images/carrot.jpg' },
  { id: 'spinach', name: 'Spinach', hindiName: '', category: 'vegetable', baseModal: 2100, unit: 'Quintal', image: '/images/spinach.jpg' },
  { id: 'broccoli', name: 'Broccoli', hindiName: '', category: 'vegetable', baseModal: 5200, unit: 'Quintal', image: '/images/broccoli.jpg' },
  { id: 'cauliflower', name: 'Cauliflower', hindiName: '', category: 'vegetable', baseModal: 2300, unit: 'Quintal', image: '/images/cauliflower.jpg' },
  { id: 'capsicum', name: 'Green Capsicum', hindiName: '', category: 'vegetable', baseModal: 3600, unit: 'Quintal', image: '/images/capsicum.jpg' },
  { id: 'cucumber', name: 'Cucumber', hindiName: '', category: 'vegetable', baseModal: 2050, unit: 'Quintal', image: '/images/cucumber.jpg' },
  { id: 'mango', name: 'Mango', hindiName: '', category: 'fruit', baseModal: 14500, unit: 'Quintal', image: '/images/mango.jpg' },
  { id: 'apple', name: 'Apple', hindiName: '', category: 'fruit', baseModal: 11200, unit: 'Quintal', image: '/images/apple.jpg' },
  { id: 'banana', name: 'Banana', hindiName: '', category: 'fruit', baseModal: 2800, unit: 'Quintal', image: '/images/banana.jpg' },
  { id: 'orange', name: 'Orange', hindiName: '', category: 'fruit', baseModal: 5600, unit: 'Quintal', image: '/images/orange.jpg' },
  { id: 'pomegranate', name: 'Pomegranate', hindiName: '', category: 'fruit', baseModal: 9800, unit: 'Quintal', image: '/images/pomegranate.jpg' },
  { id: 'strawberry', name: 'Strawberry', hindiName: '', category: 'fruit', baseModal: 24000, unit: 'Quintal', image: '/images/strawberry.jpg' },
  { id: 'grapes', name: 'Green Grapes', hindiName: '', category: 'fruit', baseModal: 6800, unit: 'Quintal', image: '/images/grapes.jpg' },
  { id: 'avocado', name: 'Avocado', hindiName: '', category: 'fruit', baseModal: 21500, unit: 'Quintal', image: '/images/avocado.jpg' },
];

function deterministicHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function slugifyMandiKey(state, district, mandi, commodityId) {
  const s = `${state}|${district}|${mandi}|${commodityId}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return s.slice(0, 120);
}

/**
 * Generates consistent daily location-based baseline rates for any State/District/Mandi.
 * Any user-saved rate in Firestore overrides these seamlessly.
 */
export function buildBaselineMandiRates(state, district, mandi, overridesMap = new Map()) {
  const stateObj = INDIA_MANDI_DATA[state];
  if (!stateObj) return [];
  const stateFactor = stateObj.factor || 1.0;

  return MANDI_COMMODITIES.map((c) => {
    const id = slugifyMandiKey(state, district, mandi, c.id);
    const seed = deterministicHash(`${state}:${district}:${mandi}:${c.id}`);
    const prevSeed = deterministicHash(`${state}:${district}:${mandi}:${c.id}:prev`);
    const localJitter = 0.88 + seed * 0.26;
    const baseModal = Math.round((c.baseModal * stateFactor * localJitter) / 10) * 10;
    const baseMin = Math.round((baseModal * 0.86) / 10) * 10;
    const baseMax = Math.round((baseModal * 1.14) / 10) * 10;
    const prevModal = Math.round((baseModal * (0.94 + prevSeed * 0.12)) / 10) * 10;

    if (overridesMap.has(id)) {
      const ov = overridesMap.get(id);
      const modalPrice = Number(ov.modalPrice);
      const previousModal = Number(ov.previousModal || prevModal);
      const changePct = previousModal > 0 ? Number((((modalPrice - previousModal) / previousModal) * 100).toFixed(1)) : 0;
      return {
        ...ov,
        id,
        commodityId: c.id,
        commodityName: c.name,
        hindiName: c.hindiName,
        category: c.category,
        image: c.image,
        unit: c.unit,
        modalPerKg: Number((modalPrice / 100).toFixed(2)),
        changePct,
        isLiveUpdated: true,
      };
    }

    const changePct = prevModal > 0 ? Number((((baseModal - prevModal) / prevModal) * 100).toFixed(1)) : 0;
    return {
      id,
      state,
      district,
      mandi,
      commodityId: c.id,
      commodityName: c.name,
      hindiName: c.hindiName,
      category: c.category,
      image: c.image,
      unit: c.unit,
      minPrice: baseMin,
      modalPrice: baseModal,
      maxPrice: baseMax,
      previousModal: prevModal,
      modalPerKg: Number((baseModal / 100).toFixed(2)),
      changePct,
      updatedByName: 'Mandi Baseline',
      updatedByRole: 'Market Reference',
      updatedAt: new Date().toISOString().slice(0, 10),
      isLiveUpdated: false,
    };
  });
}

export function isValidMandiLocation(state, district, mandi) {
  const s = INDIA_MANDI_DATA[state];
  if (!s) return false;
  const d = s.districts[district];
  if (!Array.isArray(d)) return false;
  return d.includes(mandi);
}
