export const CATALOGUE_META = {
  smartphones: {
    id: 'smartphones',
    number: '01',
    name: 'Smartphones',
    heading: 'Explore Smartphones',
    description:
      'Discover the latest smartphones, powerful performance and technology designed for everyday life.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'ram', label: 'RAM', type: 'checkbox' },
      { key: 'storage', label: 'Storage', type: 'checkbox' },
      { key: 'displaySize', label: 'Display Size', type: 'checkbox' },
      { key: 'camera', label: 'Camera', type: 'checkbox' },
      { key: 'os', label: 'Operating System', type: 'checkbox' },
      { key: 'has5G', label: '5G Availability', type: 'checkbox' },
    ],
  },
  laptops: {
    id: 'laptops',
    number: '02',
    name: 'Laptops',
    heading: 'Explore Laptops',
    description:
      'Engineered for creators, developers and power users who demand silent speed and precision.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'processor', label: 'Processor', type: 'checkbox' },
      { key: 'ram', label: 'RAM', type: 'checkbox' },
      { key: 'storage', label: 'Storage', type: 'checkbox' },
      { key: 'graphics', label: 'Graphics', type: 'checkbox' },
      { key: 'screenSize', label: 'Screen Size', type: 'checkbox' },
      { key: 'os', label: 'Operating System', type: 'checkbox' },
    ],
  },
  headphones: {
    id: 'headphones',
    number: '03',
    name: 'Headphones',
    heading: 'Explore Headphones',
    description:
      'Studio-calibrated acoustic hardware with adaptive noise cancellation and lossless wireless audio.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'type', label: 'Type', type: 'checkbox' },
      { key: 'connectivity', label: 'Connectivity', type: 'checkbox' },
      { key: 'noiseCancellation', label: 'Noise Cancellation', type: 'checkbox' },
      { key: 'batteryLife', label: 'Battery Life', type: 'checkbox' },
      { key: 'wireMode', label: 'Wireless / Wired', type: 'checkbox' },
    ],
  },
  smartwatches: {
    id: 'smartwatches',
    number: '04',
    name: 'Smartwatches',
    heading: 'Explore Smartwatches',
    description:
      'Sculpted titanium wearables built for continuous biometric clarity, endurance and seamless sync.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'displayType', label: 'Display Type', type: 'checkbox' },
      { key: 'batteryLife', label: 'Battery Life', type: 'checkbox' },
      { key: 'connectivity', label: 'Connectivity', type: 'checkbox' },
      { key: 'healthFeatures', label: 'Health & Fitness', type: 'checkbox' },
      { key: 'compatibility', label: 'Compatibility', type: 'checkbox' },
    ],
  },
  tablets: {
    id: 'tablets',
    number: '05',
    name: 'Tablets',
    heading: 'Explore Tablets',
    description:
      'Ultra-thin OLED displays with zero-latency stylus input for sketching, reading and portable flow.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'displaySize', label: 'Display Size', type: 'checkbox' },
      { key: 'storage', label: 'Storage', type: 'checkbox' },
      { key: 'ram', label: 'RAM', type: 'checkbox' },
      { key: 'connectivity', label: 'Connectivity', type: 'checkbox' },
      { key: 'os', label: 'Operating System', type: 'checkbox' },
    ],
  },
  accessories: {
    id: 'accessories',
    number: '06',
    name: 'Accessories',
    heading: 'Explore Accessories',
    description:
      'Chargers, cables, GaN hubs and precision power essentials engineered to complete your setup.',
    filterGroups: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
      { key: 'accessoryType', label: 'Accessory Type', type: 'checkbox' },
      { key: 'compatibility', label: 'Compatibility', type: 'checkbox' },
      { key: 'connectivity', label: 'Connectivity', type: 'checkbox' },
    ],
  },
};

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
];
