/* Central catalog of every image actually present in /public.
   Grouped for the admin image pickers. Keep in sync when files are
   added to or removed from /public. */

export interface ImageGroup {
  label: string
  images: string[]
}

export const IMAGE_GROUPS: ImageGroup[] = [
  {
    label: 'City Photos',
    images: [
      '/city-aerial.png',
      '/dessie-city-hall.png',
      '/dessie-city-hall-day.png',
      '/dessie-city-hall-night.png',
      '/dessie-conference-hall.png',
      '/dessie-service-center.png',
      '/dessie-service-counter.png',
      '/hero-team.png',
      '/team-meeting.png',
    ],
  },
  {
    label: 'Buildings',
    images: [
      '/building-alamude.png',
      '/building-commercial.png',
      '/building-hospital.png',
      '/building-road.png',
      '/building-school.png',
      '/building-stadium.png',
      '/building-university.png',
    ],
  },
  {
    label: 'Heritage & Tourism',
    images: [
      '/heritage-church.png',
      '/heritage-fortress.png',
      '/heritage-landscape.png',
      '/heritage-market.png',
      '/heritage-memorial.png',
      '/heritage-waterfall.png',
      '/promo-tourism.png',
    ],
  },
  {
    label: 'News',
    images: [
      '/news-ceremony.png',
      '/news-council-1.png',
      '/news-council-2.jpg',
      '/news-council-3.jpg',
      '/news-council-4.jpg',
      '/news-council-5.jpg',
      '/news-culture.png',
      '/news-health.png',
      '/news-industry.png',
      '/news-infrastructure.png',
      '/news-library-entrance.jpg',
      '/news-library-interior.jpg',
      '/news-library-opening.jpg',
      '/news-road.png',
      '/news-smart-city.png',
    ],
  },
  {
    label: 'Officials',
    images: [
      '/mayor-photo.png',
      '/cabinet_ashenafi.png',
      '/cabinet_seid.png',
      '/cabinet_shemels.png',
      '/official-deputy.png',
      '/official-logo.png',
      '/official-manager.png',
      '/official-speaker.png',
    ],
  },
  {
    label: 'Projects',
    images: [
      '/project-education.png',
      '/project-healthcare.png',
      '/project-housing.png',
      '/project-industrial.png',
      '/project-road.png',
      '/project-smart-city.png',
      '/project-water.png',
    ],
  },
  {
    label: 'Hotels',
    images: [
      '/hotel-building.png',
      '/hotel-food.png',
      '/hotel-lobby.png',
      '/hotel-pool.png',
      '/hotel-room.png',
    ],
  },
  {
    label: 'Smart City',
    images: [
      '/smart-cctv.png',
      '/smart-city-dashboard.png',
      '/smart-fountain.png',
      '/smart-fountain.jpg',
      '/smart-meeting-room.png',
      '/smart-meeting-room.jpg',
      '/smart-mesob-building.png',
      '/smart-service-center.png',
      '/promo-smart-city.png',
    ],
  },
  {
    label: 'Promos & Banners',
    images: [
      '/promo-awash.png',
      '/promo-awash-real.png',
      '/promo-cbe.png',
      '/promo-cbe-real.png',
      '/promo-dashen.png',
      '/promo-dashen-real.png',
      '/promo-ethiotel.png',
      '/promo-ethiotel-real.jpeg',
      '/promo-invest.png',
    ],
  },
  {
    label: 'Logos & Other',
    images: [
      '/logo.svg',
      '/dessie-logo.png',
      '/dessie-service-center.png.png',
    ],
  },
]

export const ALL_IMAGES: string[] = IMAGE_GROUPS.flatMap(g => g.images)
