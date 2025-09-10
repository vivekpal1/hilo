export interface SearchTerm {
  term: string;
  monthlyVolume: number;
  description?: string;
  category?: string;
  emoji?: string;
  color?: string;
}

export const searchTermsData: SearchTerm[] = [
  // Entertainment & Celebrities
  { term: "Kim Kardashian", monthlyVolume: 37200000, description: "Reality TV star and entrepreneur", category: "Celebrity", emoji: "⭐", color: "#ff6b9d" },
  { term: "Taylor Swift", monthlyVolume: 30500000, description: "Pop music superstar", category: "Celebrity", emoji: "🎤", color: "#c471ed" },
  { term: "Justin Bieber", monthlyVolume: 25800000, description: "Canadian pop singer", category: "Celebrity", emoji: "🎵", color: "#12cdd4" },
  { term: "Ariana Grande", monthlyVolume: 22100000, description: "American singer and actress", category: "Celebrity", emoji: "🎶", color: "#f093fb" },
  { term: "Rihanna", monthlyVolume: 18900000, description: "Barbadian singer and businesswoman", category: "Celebrity", emoji: "💎", color: "#ffeaa7" },
  { term: "Beyonce", monthlyVolume: 16700000, description: "American singer and performer" },
  { term: "Selena Gomez", monthlyVolume: 15400000, description: "Singer and actress" },
  { term: "Lady Gaga", monthlyVolume: 12300000, description: "American singer and actress" },
  { term: "Katy Perry", monthlyVolume: 11200000, description: "American singer and songwriter" },
  { term: "Jennifer Lopez", monthlyVolume: 9800000, description: "Singer, actress, and dancer" },

  // Politics & News
  { term: "Donald Trump", monthlyVolume: 83400000, description: "45th President of the United States" },
  { term: "Hillary Clinton", monthlyVolume: 41200000, description: "Former Secretary of State" },
  { term: "Barack Obama", monthlyVolume: 27800000, description: "44th President of the United States" },
  { term: "Vladimir Putin", monthlyVolume: 18500000, description: "President of Russia" },
  { term: "Brexit", monthlyVolume: 15600000, description: "UK's exit from European Union" },
  { term: "Refugee Crisis", monthlyVolume: 8900000, description: "Global humanitarian crisis" },
  { term: "Climate Change", monthlyVolume: 7400000, description: "Environmental global warming" },
  { term: "North Korea", monthlyVolume: 12800000, description: "East Asian country" },
  { term: "ISIS", monthlyVolume: 9200000, description: "Terrorist organization" },
  { term: "Syria War", monthlyVolume: 5600000, description: "Middle Eastern conflict" },

  // Technology & Companies
  { term: "iPhone", monthlyVolume: 45600000, description: "Apple's smartphone" },
  { term: "Samsung Galaxy", monthlyVolume: 22300000, description: "Samsung's smartphone series" },
  { term: "Google", monthlyVolume: 101000000, description: "Search engine and tech company" },
  { term: "Facebook", monthlyVolume: 68900000, description: "Social media platform" },
  { term: "Amazon", monthlyVolume: 55700000, description: "E-commerce giant" },
  { term: "Netflix", monthlyVolume: 33400000, description: "Streaming service" },
  { term: "Uber", monthlyVolume: 24500000, description: "Ride-sharing company" },
  { term: "Tesla", monthlyVolume: 16800000, description: "Electric car manufacturer" },
  { term: "Bitcoin", monthlyVolume: 11200000, description: "Cryptocurrency" },
  { term: "Artificial Intelligence", monthlyVolume: 3400000, description: "AI technology" },

  // Sports & Events
  { term: "World Cup", monthlyVolume: 18900000, description: "FIFA football tournament" },
  { term: "Olympics", monthlyVolume: 15600000, description: "International sports competition" },
  { term: "Super Bowl", monthlyVolume: 24300000, description: "American football championship" },
  { term: "NBA", monthlyVolume: 20100000, description: "National Basketball Association" },
  { term: "Premier League", monthlyVolume: 14500000, description: "English football league" },
  { term: "Champions League", monthlyVolume: 12800000, description: "European football tournament" },
  { term: "Wimbledon", monthlyVolume: 8900000, description: "Tennis championship" },
  { term: "Formula 1", monthlyVolume: 7600000, description: "Racing championship" },
  { term: "UFC", monthlyVolume: 11400000, description: "Mixed martial arts" },
  { term: "Boxing", monthlyVolume: 6700000, description: "Combat sport" },

  // Brands & Products
  { term: "Starbucks", monthlyVolume: 18200000, description: "Coffee chain" },
  { term: "McDonald's", monthlyVolume: 22500000, description: "Fast food restaurant" },
  { term: "Coca Cola", monthlyVolume: 13400000, description: "Soft drink brand" },
  { term: "Nike", monthlyVolume: 16700000, description: "Sportswear brand" },
  { term: "Adidas", monthlyVolume: 11200000, description: "Sportswear company" },
  { term: "Louis Vuitton", monthlyVolume: 8900000, description: "Luxury fashion brand" },
  { term: "Gucci", monthlyVolume: 7300000, description: "Italian luxury brand" },
  { term: "Rolex", monthlyVolume: 5600000, description: "Swiss watch manufacturer" },
  { term: "BMW", monthlyVolume: 12800000, description: "German car manufacturer" },
  { term: "Mercedes Benz", monthlyVolume: 14500000, description: "German luxury car brand" },

  // Movies & TV
  { term: "Game of Thrones", monthlyVolume: 33700000, description: "HBO fantasy series" },
  { term: "The Walking Dead", monthlyVolume: 21400000, description: "Zombie TV series" },
  { term: "Star Wars", monthlyVolume: 28900000, description: "Space opera franchise" },
  { term: "Marvel", monthlyVolume: 25600000, description: "Comic book universe" },
  { term: "Harry Potter", monthlyVolume: 19800000, description: "Fantasy book/movie series" },
  { term: "Stranger Things", monthlyVolume: 15600000, description: "Netflix original series" },
  { term: "Breaking Bad", monthlyVolume: 12300000, description: "Crime drama series" },
  { term: "Friends", monthlyVolume: 18700000, description: "Classic sitcom" },
  { term: "The Office", monthlyVolume: 14200000, description: "Comedy mockumentary" },
  { term: "Avengers", monthlyVolume: 22100000, description: "Marvel superhero team" },

  // Music & Artists  
  { term: "Ed Sheeran", monthlyVolume: 19400000, description: "British singer-songwriter" },
  { term: "Drake", monthlyVolume: 17800000, description: "Canadian rapper" },
  { term: "Adele", monthlyVolume: 14500000, description: "British singer" },
  { term: "Bruno Mars", monthlyVolume: 13200000, description: "American singer" },
  { term: "The Weeknd", monthlyVolume: 11800000, description: "Canadian singer" },
  { term: "Coldplay", monthlyVolume: 10400000, description: "British rock band" },
  { term: "Eminem", monthlyVolume: 15600000, description: "American rapper" },
  { term: "Jay-Z", monthlyVolume: 8900000, description: "American rapper and entrepreneur" },
  { term: "Kanye West", monthlyVolume: 12700000, description: "American rapper and producer" },
  { term: "Spotify", monthlyVolume: 27300000, description: "Music streaming service" }
];

export function getRandomPair(): [SearchTerm, SearchTerm] {
  const shuffled = [...searchTermsData].sort(() => Math.random() - 0.5);
  return [shuffled[0], shuffled[1]];
}

export function getGameSequence(length: number = 20): SearchTerm[] {
  const shuffled = [...searchTermsData].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, length);
}