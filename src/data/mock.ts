export const CITIES = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
    description: 'The undisputed capital of gastronomy, offering everything from historic bistros to avant-garde Michelin-starred experiences.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop',
    description: 'A mesmerizing blend of precision, tradition, and innovation, boasting the most Michelin stars of any city.'
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1000&auto=format&fit=crop',
    description: 'Timeless culinary traditions where simple, high-quality ingredients create unforgettable dining moments.'
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop',
    description: 'A global melting pot of flavors, defining modern dining trends and diverse culinary excellence.'
  }
];

export const RESTAURANTS = [
  {
    id: '1',
    name: 'L\'Ambroisie',
    city: 'Paris',
    cuisine: 'French Haute Cuisine',
    rating: 4.9,
    price: '$$$$',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop',
    description: 'Situated in the Place des Vosges, L\'Ambroisie is a temple of classic French gastronomy, maintaining its three Michelin stars for over three decades.',
    address: '9 Place des Vosges, 75004 Paris, France',
    features: ['Michelin 3 Stars', 'Historic Setting', 'Wine Cellar'],
    reviews: [
      { id: 1, user: 'Eleanor V.', rating: 5, comment: 'An ethereal experience. The langoustine was perfection.' },
      { id: 2, user: 'James M.', rating: 5, comment: 'Classic French dining at its absolute pinnacle.' }
    ]
  },
  {
    id: '2',
    name: 'Sukiyabashi Jiro',
    city: 'Tokyo',
    cuisine: 'Sushi',
    rating: 4.8,
    price: '$$$$',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1000&auto=format&fit=crop',
    description: 'A legendary sushi establishment offering an intimate, omakase-only experience focused on absolute perfection.',
    address: '4-2-15 Ginza, Chuo City, Tokyo',
    features: ['Omakase', 'Intimate', 'Master Chef'],
    reviews: [
      { id: 3, user: 'Sarah K.', rating: 5, comment: 'Every piece of sushi is a work of art.' }
    ]
  },
  {
    id: '3',
    name: 'La Pergola',
    city: 'Rome',
    cuisine: 'Modern Italian',
    rating: 4.9,
    price: '$$$$',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop',
    description: 'Rome\'s only three-star Michelin restaurant, offering breathtaking panoramic views of the Eternal City alongside innovative Italian cuisine.',
    address: 'Via Alberto Cadlolo, 101, 00136 Roma RM, Italy',
    features: ['Panoramic Views', 'Extensive Wine List', 'Michelin 3 Stars'],
    reviews: [
      { id: 4, user: 'Marcus T.', rating: 5, comment: 'The view is only surpassed by the incredible tasting menu.' }
    ]
  },
  {
    id: '4',
    name: 'Le Bernardin',
    city: 'New York',
    cuisine: 'Seafood',
    rating: 4.9,
    price: '$$$$',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000&auto=format&fit=crop',
    description: 'Elite French restaurant offering exquisitely prepared seafood in a sophisticated, modern setting.',
    address: '155 W 51st St, New York, NY 10019',
    features: ['Seafood Focus', 'Elegant Atmosphere', 'Tasting Menu'],
    reviews: [
      { id: 5, user: 'David L.', rating: 5, comment: 'The best seafood I have ever had, hands down.' }
    ]
  },
  {
    id: '5',
    name: 'Septime',
    city: 'Paris',
    cuisine: 'Modern French',
    rating: 4.7,
    price: '$$$',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop',
    description: 'A neo-bistro offering creative, seasonal dishes in a relaxed, rustic-chic environment.',
    address: '80 Rue de Charonne, 75011 Paris, France',
    features: ['Seasonal Menu', 'Natural Wines', 'Relaxed Vibe'],
    reviews: [
      { id: 6, user: 'Chloe B.', rating: 4, comment: 'Innovative and fresh, though reservations are tough to get.' }
    ]
  }
];
