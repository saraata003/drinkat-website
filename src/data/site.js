export const brand = {
  name: 'Drinkat',
  tagline: 'Drink Now since 2019',
  title: 'Drinkat — درينك ناو | Drink Now Since 2019',
  description:
    'Jordanian coffee shop with three branches: Airport Road Amman, Hashemite University Zarqa, and Middle East University Amman. درينك ناو!',
  logo: '/assets/drinkat-logo-e81iNYKI.png',
  cup: '/cup.png',
  heroVideo: '/hero-airport-branch2.mp4',
  backgroundVideo: '/background-vid2.mp4',
  featuredImage: '/featured-item1.jpeg',
  parallaxImage: '/locations-feature.jpeg',
}

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Menu', href: '/menu' },
  { label: 'Visit', href: '/#visit' },
  { label: 'Socials', href: '/#socials' },
]

export const contact = {
  phoneDisplay: '0792801212',
  phoneHref: 'tel:+962792801212',
  marketingPhoneDisplay: '0792801212',
  marketingPhoneHref: 'tel:+962792801212',
  email: 'drinkatjo@gmail.com',
  careers:
    'https://docs.google.com/forms/d/e/1FAIpQLScsr4erBQvOUwT2dNOZMcnz-cY_HlGrxUelzTbtU9TAwc5u0A/viewform',
  talabat:
    'https://www.talabat.com/jordan/restaurant/769023/drinkat-marj-el-hamam?aid=4962',
  bmtechs: 'https://www.bmtechs.net',
}

export const socials = [
  { platform: 'instagram', label: 'Instagram', handle: '@drinkatjo', href: 'https://instagram.com/drinkatjo' },
  { platform: 'facebook', label: 'Facebook', handle: 'JoDrinkat', href: 'https://www.facebook.com/Jodrinkat/' },
  { platform: 'tiktok', label: 'TikTok', handle: '@drinkat.jo', href: 'https://www.tiktok.com/@drinkat.jo' },
]

export const branches = [
  {
    name: 'Marj Al Hamam — Food Truck',
    nameAr: 'مرج الحمام — فود ترك',
    city: 'Amman',
    cityAr: 'عمّان',
    description: 'Our food truck on Airport Road in Marj Al Hamam — coffee, fresh drinks, and smash burgers.',
    descriptionAr: 'فود ترك درينكات في مرج الحمام على طريق المطار — قهوة، مشروبات طازجة، وبرغر سماش.',
    video: '/airport-branch1.mp4',
    poster: '/airport-branch1-poster.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Drinkat+Marj+Al-Hamam+Airport+Road+Amman+Jordan',
  },
  {
    name: 'HU — Hashemite University',
    nameAr: 'HU — الجامعة الهاشمية',
    city: 'Zarqa',
    cityAr: 'الزرقاء',
    description: 'A student-focused Drinkat spot at Hashemite University.',
    descriptionAr: 'نقطة درينكات مخصصة لأجواء الطلاب في الجامعة الهاشمية.',
    video: '/hu-branch.mp4',
    poster: '/hu-branch-poster.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Drinkat+Hashemite+University+Zarqa+Jordan',
  },
  {
    name: 'MEU — Middle East University',
    nameAr: 'MEU — جامعة الشرق الأوسط',
    city: 'Amman',
    cityAr: 'عمّان',
    description: 'A campus branch at Middle East University for coffee, juices, and quick bites.',
    descriptionAr: 'فرع جامعي في جامعة الشرق الأوسط للقهوة، العصائر، والوجبات السريعة.',
    video: '/meu-branch.mp4',
    poster: '/meu-branch-poster.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Drinkat+Middle+East+University+Amman+Jordan',
  },
]

export const branchDirectory = {
  universities: [
    {
      name: 'MEU — Middle East University',
      nameAr: 'MEU — جامعة الشرق الأوسط',
      mapsUrl: branches[2].mapsUrl,
    },
    {
      name: 'HU — Hashemite University',
      nameAr: 'HU — الجامعة الهاشمية',
      mapsUrl: branches[1].mapsUrl,
    },
  ],
  other: [
    {
      name: 'Marj Al Hamam — Food Truck',
      nameAr: 'مرج الحمام — فود ترك',
      mapsUrl: branches[0].mapsUrl,
    },
  ],
}
