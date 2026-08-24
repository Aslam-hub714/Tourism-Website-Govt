export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  location: string;
}

export interface Destination {
  id: string;
  name: string;
  category: 'Mountains' | 'Culture' | 'Wildlife' | 'Spiritual';
  image: string;
  description: string;
  tag: string;
  elevation?: string;
  bestSeason: string;
  highlights: string[];
}

export interface Activity {
  id: string;
  title: string;
  category: 'Adventure' | 'Trekking' | 'Culture' | 'Nature';
  icon: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme';
}

export interface NewsArticle {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'Mountains' | 'Culture' | 'Wildlife' | 'Heritage';
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Activities', href: '#activities' },
  { label: 'Trip Planner', href: '#planner' },
  { label: 'News & Notices', href: '#news' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const heroSlides: HeroSlide[] = [
  {
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80',
    title: 'Naturally Nepal, Once Is Not Enough',
    subtitle: 'Stand at the roof of the world and discover sacred valleys, ancient kingdoms, and unparalleled hospitality.',
    location: 'Mount Everest Range, Solukhumbu',
  },
  {
    image: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=1920&q=80',
    title: 'Cradle of Ancient Heritage & Harmony',
    subtitle: 'Wander through seven UNESCO World Heritage sites within Kathmandu Valley’s living historical museums.',
    location: 'Patan Durbar Square, Lalitpur',
  },
  {
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1920&q=80',
    title: 'Pokhara: Gateway to the Annapurnas',
    subtitle: 'Tranquil lakes reflecting snow-capped peaks, paragliding skies, and serene alpine wilderness.',
    location: 'Phewa Lake, Pokhara',
  },
  {
    image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=1920&q=80',
    title: 'Wild Jungles & Rare Biodiversity',
    subtitle: 'Safari alongside one-horned rhinos, Royal Bengal tigers, and over 500 species of exotic birds.',
    location: 'Chitwan National Park',
  },
];

export const notices = [
  'NTB Announcement: Online Trekking Information Management System (TIMS) portal is now live for all international travelers.',
  'Visit Nepal Autumn Season 2026: Special cultural events scheduled across all seven provinces.',
  'Tourist Visa-on-Arrival updated entry requirements & guidelines for Tribhuvan International Airport (TIA).',
  'Safety Advisory: High-altitude trekking guidelines and mountain weather updates for Annapurna & Everest regions.',
];

export const destinations: Destination[] = [
  {
    id: 'kathmandu',
    name: 'Kathmandu Valley',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=800&q=80',
    description: 'A vibrant living museum boasting 7 UNESCO World Heritage sites, golden temples, Durbar squares, and timeless traditions.',
    tag: 'Cultural Heritage',
    elevation: '1,400m',
    bestSeason: 'Sept – May',
    highlights: ['Swayambhunath (Monkey Temple)', 'Pashupatinath Temple', 'Boudhanath Stupa', 'Bhaktapur Durbar Square'],
  },
  {
    id: 'pokhara',
    name: 'Pokhara Valley',
    category: 'Mountains',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    description: 'The adventure capital of Nepal, situated beside calm Phewa Lake with spectacular views of Machhapuchhre (Fishtail).',
    tag: 'Lakes & Adventure',
    elevation: '822m',
    bestSeason: 'Oct – April',
    highlights: ['Phewa Lake Boating', 'World Peace Pagoda', 'Sarangkot Sunrise', 'Paragliding & Ultralight'],
  },
  {
    id: 'everest',
    name: 'Everest Region (Sagarmatha)',
    category: 'Mountains',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    description: 'Home to Mount Everest (8,848.86m), Sherpa culture, historic Namche Bazaar, and high-altitude Buddhist monasteries.',
    tag: 'High Alpine',
    elevation: '3,440m – 8,848m',
    bestSeason: 'Mar – May & Sept – Nov',
    highlights: ['Everest Base Camp Trek', 'Namche Bazaar', 'Tengboche Monastery', 'Gokyo Lakes'],
  },
  {
    id: 'lumbini',
    name: 'Lumbini',
    category: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
    description: 'The sacred birthplace of Lord Buddha, featuring the Maya Devi Temple, Ashoka Pillar, and international monastic zone.',
    tag: 'UNESCO Pilgrimage',
    elevation: '150m',
    bestSeason: 'Oct – Mar',
    highlights: ['Maya Devi Temple', 'Ashoka Pillar', 'Monastic Zone', 'Lumbini Museum'],
  },
  {
    id: 'chitwan',
    name: 'Chitwan National Park',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80',
    description: 'A dense subtropical jungle harboring the Greater One-Horned Rhinoceros, Bengal Tiger, Gharial Crocodiles, and Tharu culture.',
    tag: 'Jungle Safari',
    elevation: '415m',
    bestSeason: 'Oct – Mar',
    highlights: ['Jeep & Elephant Safari', 'Canoeing on Rapti River', 'Tharu Cultural Dance', 'Bird Watching'],
  },
  {
    id: 'annapurna',
    name: 'Annapurna Conservation Area',
    category: 'Trekking' as any,
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    description: 'World-famous trekking routes ranging from the Annapurna Circuit to Poon Hill, offering dramatic ecological diversity.',
    tag: 'World-Class Trekking',
    elevation: '1,000m – 5,416m',
    bestSeason: 'Mar – May & Oct – Nov',
    highlights: ['Poon Hill Sunrise', 'Thorong La Pass', 'Annapurna Sanctuary', 'Ghandruk Gurung Village'],
  },
  {
    id: 'mustang',
    name: 'Upper Mustang',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    description: 'The walled ancient Kingdom of Lo in the rain shadow of the Himalayas, known for red cliffs, cave dwellings, and Tibetan heritage.',
    tag: 'Forbidden Kingdom',
    elevation: '3,840m',
    bestSeason: 'May – Oct',
    highlights: ['Walled City of Lo Manthang', 'Sky Caves', 'Muktinath Temple', 'Tiji Festival'],
  },
  {
    id: 'langtang',
    name: 'Langtang Valley',
    category: 'Mountains',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    description: 'The "Valley of Glaciers", located just north of Kathmandu, rich in Tamang heritage, yak cheese factories, and alpine meadows.',
    tag: 'Alpine Valley',
    elevation: '1,500m – 4,984m',
    bestSeason: 'Mar – May & Oct – Nov',
    highlights: ['Kyanjin Gompa', 'Kyanjin Ri Viewpoint', 'Tamang Heritage Trail', 'Langtang Glacier'],
  },
];

export const activities: Activity[] = [
  {
    id: 'mountaineering',
    title: 'High Peak Mountaineering',
    category: 'Adventure',
    icon: 'Mountain',
    description: 'Challenge the highest summits in the world under the guidance of world-renowned Sherpa mountaineers.',
    duration: '15 – 60 Days',
    difficulty: 'Extreme',
  },
  {
    id: 'trekking',
    title: 'Himalayan Trekking',
    category: 'Trekking',
    icon: 'Footprints',
    description: 'Traverse iconic trails through rhododendron forests, traditional tea houses, and high mountain passes.',
    duration: '3 – 21 Days',
    difficulty: 'Moderate',
  },
  {
    id: 'rafting',
    title: 'White Water Rafting & Kayaking',
    category: 'Adventure',
    icon: 'Waves',
    description: 'Navigate glacial rivers like the Trishuli, Bhote Koshi, and Sun Koshi with world-class whitewater rapids.',
    duration: '1 – 10 Days',
    difficulty: 'Challenging',
  },
  {
    id: 'safari',
    title: 'Jungle Safaris & Wildlife',
    category: 'Nature',
    icon: 'Trees',
    description: 'Embark on jeep safaris in Chitwan and Bardia to spot rare rhinos, Bengal tigers, and wild elephants.',
    duration: '2 – 5 Days',
    difficulty: 'Easy',
  },
  {
    id: 'heritage',
    title: 'Heritage & Pilgrimage Tours',
    category: 'Culture',
    icon: 'Camera',
    description: 'Explore ancient Durbar squares, sacred stupas, Hindu shrines, and serene monasteries across Nepal.',
    duration: '1 – 7 Days',
    difficulty: 'Easy',
  },
  {
    id: 'extreme',
    title: 'Paragliding & Bungee Jumping',
    category: 'Adventure',
    icon: 'Sparkles',
    description: 'Soar above Pokhara lake or leap from one of the highest bungee suspension bridges above Bhote Koshi gorge.',
    duration: '1 Day',
    difficulty: 'Challenging',
  },
];

export const stats = [
  { value: '1,414+', label: 'Climbable Peaks', description: 'Including 8 of the 14 world 8,000m summits' },
  { value: '10', label: 'UNESCO Sites', description: '7 Cultural in Kathmandu + 3 Natural reserves' },
  { value: '12', label: 'National Parks', description: 'Protecting over 23% of Nepal’s land mass' },
  { value: '125+', label: 'Ethnic Groups', description: 'With 123 distinct spoken mother tongues' },
];

export const newsArticles: NewsArticle[] = [
  {
    id: 'tims-online',
    date: 'Aug 20, 2026',
    category: 'Policy & Safety',
    title: 'Nepal Tourism Board Enhances Digital Permit Portal for Foreign Trekkers',
    excerpt: 'The upgraded online platform allows international travelers to obtain TIMS permits and national park passes instantly with digital QR validation.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80',
    author: 'NTB Communications Team',
  },
  {
    id: 'visit-autumn',
    date: 'Aug 12, 2026',
    category: 'Events & Festivals',
    title: 'Autumn Festival Season Highlight: Dashain and Tihar Cultural Celebrations',
    excerpt: 'Nepal prepares to welcome international visitors for the golden autumn season with special festival tours and cultural street parades.',
    image: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=600&q=80',
    author: 'Culture & Heritage Wing',
  },
  {
    id: 'sustainable-trail',
    date: 'Jul 28, 2026',
    category: 'Ecotourism',
    title: 'New Eco-Trekking Trail Opened in Manaslu & Ruby Valley Region',
    excerpt: 'Community-led homestay trails in the Ruby Valley now offer low-impact wilderness trekking supporting local women entrepreneurs.',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=600&q=80',
    author: 'Sustainable Tourism Cell',
  },
];

export const galleryImages: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    title: 'Majestic Peaks of Solukhumbu',
    category: 'Mountains',
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=800&q=80',
    title: 'Ancient Carvings of Bhaktapur',
    category: 'Culture',
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    title: 'Reflection on Phewa Lake, Pokhara',
    category: 'Mountains',
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80',
    title: 'One-horned Rhino in Chitwan Jungle',
    category: 'Wildlife',
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
    title: 'Peaceful Prayer Flags in Lumbini',
    category: 'Heritage',
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    title: 'Golden Sunset over Himalayan Ridges',
    category: 'Mountains',
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    title: 'High Altitude Alpine Valley',
    category: 'Mountains',
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    title: 'Traditional Mountain Village',
    category: 'Culture',
  },
];

export const partners = [
  'Ministry of Culture, Tourism & Civil Aviation (MoCTCA)',
  'Civil Aviation Authority of Nepal (CAAN)',
  'Trekking Agencies’ Association of Nepal (TAAN)',
  'Nepal Mountaineering Association (NMA)',
  'Hotel Association Nepal (HAN)',
  'Nepal Association of Tour & Travel Agents (NATTA)',
];
