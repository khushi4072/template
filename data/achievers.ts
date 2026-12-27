import achieversData from './achievers.json'

const dummyPhotos = [
  'photo-1500648767791-00dcc994a43e',
  'photo-1494790108377-be9c29b29330',
  'photo-1507003211169-0a1dd7228f2d',
  'photo-1534528741775-53994a69daeb',
]

export const achievers = achieversData.map((item, index) => ({
    ...item,
    id: `achievement-${index + 1}`,
    src: `https://images.unsplash.com/${dummyPhotos[index % dummyPhotos.length]}?auto=format&fit=crop&w=900&q=80`,
    alt: item.name || `UrbanNest Properties achiever gallery photograph ${index + 1}`,
    number: String(index + 1).padStart(2, '0'),
}))
