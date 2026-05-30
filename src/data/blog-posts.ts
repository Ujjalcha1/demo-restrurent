import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The Art of Saffron & Shaved White Alba Truffles',
    slug: 'art-of-saffron-and-white-truffles',
    excerpt: 'Explore the delicate chemistry behind pairing the world’s most expensive spice with rare Piedmontese white truffles in artisanal pasta.',
    content: `
      <h2>The Synergy of Luxury Ingredients</h2>
      <p>In the world of high gastronomy, few ingredients command the reverence of saffron and white Alba truffles. The former, harvested by hand from the delicate stigmas of purple crocus flowers, offers an earthy, honeyed, and metallic complexity. The latter, sourced only in autumn beneath the roots of oak and hazelnut trees in northern Italy, releases a pungent, gas-like aroma of garlic, cheese, and forest floor.</p>
      
      <p>At L'Étoile Dorée, our Executive Chef has spent decades perfecting the marriage of these two culinary giants. The secret lies in simplicity. A rich beurre blanc sauce acts as the bridge. The butter coats the tongue, absorbing the volatile aroma compounds of the freshly shaved truffle, while the saffron provides a golden hue and a subtle bitterness that cuts through the fat.</p>

      <blockquote>"Saffron gives the dish its color and background voice, but the truffle is the soprano that fills the concert hall." - Chef Antoine L'Étoile</blockquote>

      <h2>Technique: Hand-Rolling the Perfect Tagliolini</h2>
      <p>A luxury sauce requires a worthy canvas. Our team utilizes organic double-zero (00) flour and high-ratio egg yolks (30 yolks per kilogram of flour) to hand-stretch our signature tagliolini. The result is a vibrant yellow, elastic ribbon that holds the saffron butter glaze flawlessly.</p>
    `,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    category: 'Recipes',
    date: 'May 18, 2026',
    author: {
      name: 'Chef Antoine L’Étoile',
      role: 'Executive Chef / Owner',
      avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&h=150&q=80'
    },
    readTime: '5 mins read'
  },
  {
    id: 'post-2',
    title: 'A Guide to Vintage Bordeaux & Wagyu Pairings',
    slug: 'guide-to-vintage-bordeaux-and-wagyu-pairing',
    excerpt: 'A deep dive into tannin structures, fat marbling, and why a classic Left Bank Bordeaux cuts beautifully through A5 Miyazaki beef.',
    content: `
      <h2>Understanding the Chemical Interaction</h2>
      <p>Pairing high-grade Japanese A5 Wagyu with wine is an exercise in balancing intensity. Wagyu beef is celebrated for its dense intramuscular fat, which melts at room temperature. This rich coating coats the palate, temporarily desensitizing taste buds to subtler flavors. Therefore, the pairing wine must possess sufficient acid, structure, and tannin to slice through the fat layer.</p>
      
      <p>This is where a classic Left Bank Cabernet Sauvignon-dominant Bordeaux, such as a Château Margaux or Lafite Rothschild, excels. The firm, drying tannins of the oak-aged Cabernet bind with the proteins and lipids of the beef, clearing the palate and revealing secondary notes of cedar, tobacco leaf, and black currant.</p>

      <h2>Practical Tips for Fine Dining</h2>
      <ul>
        <li><strong>Temperature:</strong> Serve the Bordeaux at 17-18°C. If the wine is too warm, the alcohol will overpower the Wagyu's delicate sweet aromas.</li>
        <li><strong>Decanting:</strong> Decant vintages younger than 15 years for at least 2 hours to soften the tannin structure.</li>
        <li><strong>A5 vs A3 Wagyu:</strong> For highly marbled A5, choose a bolder, younger Cabernet. For A3 or grass-fed tenderloins, a delicate Pinot Noir or aged Merlot is preferred.</li>
      </ul>
    `,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    category: 'Wine Pairing',
    date: 'May 10, 2026',
    author: {
      name: 'Julian Vance',
      role: 'Head Sommelier',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
    },
    readTime: '7 mins read'
  },
  {
    id: 'post-3',
    title: 'Visual Storytelling: Behind the Scenes of a Michelin Kitchen',
    slug: 'behind-scenes-michelin-kitchen',
    excerpt: 'The precision, pressure, and absolute passion required to maintain three Michelin stars day after day.',
    content: `
      <h2>The Symphony of the Service</h2>
      <p>Every night at 6:30 PM, the doors of L'Étoile Dorée open. For the guests, it is a calm, candlelit sanctuary of luxury. Behind the double swinging doors of the kitchen, however, lies an environment of extreme, militaristic discipline. This is "The Service."</p>
      
      <p>Led by our Chef de Cuisine, every cook is assigned a micro-station. One is responsible solely for the reduction of sauces, another handles the exact searing temperature of fish, while the pastry team works in a temperature-controlled room to prevent chocolate and gold leaves from melting. Spacing is kept to millimeters, and timing is calculated to the second.</p>
    `,
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80',
    category: 'Fine Dining',
    date: 'April 28, 2026',
    author: {
      name: 'Chef Antoine L’Étoile',
      role: 'Executive Chef / Owner',
      avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&h=150&q=80'
    },
    readTime: '6 mins read'
  }
];
