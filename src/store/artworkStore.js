import { create } from 'zustand';

const mockArtworks = [
  {
    id: 1,
    title: "Starry Night",
    artist: "Vincent van Gogh",
    year: 1889,
    medium: "Oil on canvas",
    dimensions: "73.7 cm × 92.1 cm",
    price: 125000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    category: "Post-Impressionism",
    description: "One of the most recognized pieces in modern art, painted during van Gogh's stay at the asylum in Saint-Rémy-de-Provence.",
    culturalHistory: "This masterpiece represents van Gogh's view from his asylum room window, combining observation with imagination. The swirling sky reflects his turbulent mental state while showcasing his revolutionary style.",
    available: true,
    featured: true,
  },
  {
    id: 2,
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    year: 1931,
    medium: "Oil on canvas",
    dimensions: "24 cm × 33 cm",
    price: 98000,
    image: "https://images.unsplash.com/photo-1578926078876-58b7ab2f0d05",
    category: "Surrealism",
    description: "Famous for its melting clocks, this painting explores the concept of time and memory in Dalí's distinctive surrealist style.",
    culturalHistory: "Created during the height of the Surrealist movement, this work challenges our perception of reality and time, influenced by Einstein's theory of relativity.",
    available: true,
    featured: true,
  },
  {
    id: 3,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: 1665,
    medium: "Oil on canvas",
    dimensions: "44.5 cm × 39 cm",
    price: 156000,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec",
    category: "Dutch Golden Age",
    description: "Often called the 'Mona Lisa of the North', this tronie depicts a European girl wearing an exotic dress and a large pearl earring.",
    culturalHistory: "This painting represents the Dutch Golden Age's fascination with exotic costumes and the interplay of light. The identity of the subject remains a mystery.",
    available: true,
    featured: false,
  },
  {
    id: 4,
    title: "The Great Wave",
    artist: "Katsushika Hokusai",
    year: 1831,
    medium: "Woodblock print",
    dimensions: "25.7 cm × 37.8 cm",
    price: 87000,
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9",
    category: "Japanese Ukiyo-e",
    description: "An iconic woodblock print depicting a massive wave threatening boats off the coast of Kanagawa.",
    culturalHistory: "Part of the Thirty-six Views of Mount Fuji series, this print symbolizes the power of nature and influenced Western Impressionism and Art Nouveau.",
    available: true,
    featured: true,
  },
  {
    id: 5,
    title: "The Kiss",
    artist: "Gustav Klimt",
    year: 1908,
    medium: "Oil and gold leaf on canvas",
    dimensions: "180 cm × 180 cm",
    price: 142000,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec",
    category: "Art Nouveau",
    description: "A masterpiece of the Vienna Secession movement, featuring a couple embraced in elaborate robes decorated with gold leaf.",
    culturalHistory: "Created during Klimt's 'Golden Period', this work represents the peak of Art Nouveau and symbolizes love, intimacy, and the union of masculine and feminine.",
    available: true,
    featured: false,
  },
  {
    id: 6,
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    year: 1486,
    medium: "Tempera on canvas",
    dimensions: "172.5 cm × 278.9 cm",
    price: 189000,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119",
    category: "Renaissance",
    description: "A Renaissance masterpiece depicting the goddess Venus emerging from the sea as a fully grown woman.",
    culturalHistory: "This painting marks the rebirth of classical mythology in art during the Italian Renaissance, commissioned by the Medici family.",
    available: true,
    featured: true,
  },
  {
    id: 7,
    title: "Guernica",
    artist: "Pablo Picasso",
    year: 1937,
    medium: "Oil on canvas",
    dimensions: "349 cm × 776 cm",
    price: 175000,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec",
    category: "Cubism",
    description: "A powerful anti-war painting depicting the bombing of Guernica during the Spanish Civil War.",
    culturalHistory: "Created as a response to the Nazi bombing, this monumental work became a universal symbol of peace and protest against war atrocities.",
    available: false,
    featured: true,
  },
  {
    id: 8,
    title: "American Gothic",
    artist: "Grant Wood",
    year: 1930,
    medium: "Oil on beaverboard",
    dimensions: "78 cm × 65.3 cm",
    price: 92000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    category: "Regionalism",
    description: "An iconic American painting depicting a farmer and his daughter standing before a house in the Carpenter Gothic style.",
    culturalHistory: "This work represents American rural values during the Great Depression and has become one of the most parodied images in American culture.",
    available: true,
    featured: false,
  },
];

export const useArtworkStore = create((set) => ({
  artworks: mockArtworks,
  filteredArtworks: mockArtworks,
  selectedArtwork: null,
  cart: [],
  
  setSelectedArtwork: (artwork) => set({ selectedArtwork: artwork }),
  
  filterArtworks: (category) => set((state) => ({
    filteredArtworks: category === 'all' 
      ? state.artworks 
      : state.artworks.filter(art => art.category === category)
  })),
  
  searchArtworks: (query) => set((state) => ({
    filteredArtworks: state.artworks.filter(art =>
      art.title.toLowerCase().includes(query.toLowerCase()) ||
      art.artist.toLowerCase().includes(query.toLowerCase())
    )
  })),
  
  addToCart: (artwork) => set((state) => ({
    cart: [...state.cart, artwork]
  })),
  
  removeFromCart: (artworkId) => set((state) => ({
    cart: state.cart.filter(item => item.id !== artworkId)
  })),
}));
