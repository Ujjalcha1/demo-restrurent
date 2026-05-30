import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 'starter-1',
    name: 'Truffle & Forest Mushroom Arancini',
    description: 'Crispy arborio rice spheres stuffed with wild forest mushrooms, black truffle paste, and molten taleggio cheese. Served with a light garlic-herb aioli.',
    price: 950,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isPopular: true,
    rating: 4.8,
    preparationTime: '12 mins',
    ingredients: ['Arborio Rice', 'Black Truffle', 'Wild Mushrooms', 'Taleggio Cheese', 'Panko'],
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'starter-2',
    name: 'Pan-Seared Hokkaido Scallops',
    description: 'Perfectly caramelized scallops on a bed of sweet parsnip purée, drizzled with brown butter, crispy pancetta lardons, and microgreens.',
    price: 1450,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1532636875304-0c8fe119aba9?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.9,
    preparationTime: '15 mins',
    ingredients: ['Hokkaido Scallops', 'Parsnip', 'Pancetta', 'Brown Butter'],
    allergens: ['Shellfish', 'Dairy']
  },
  {
    id: 'starter-3',
    name: 'Imperial Osetra Caviar Service',
    description: 'Classic presentation of 30g Osetra Caviar. Accompanied by traditional buckwheat blinis, hard-boiled egg mimosa, minced shallots, chives, and crème fraîche.',
    price: 7500,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1580554530778-9851ee60a45b?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    rating: 5.0,
    preparationTime: '10 mins',
    ingredients: ['Osetra Caviar', 'Blinis', 'Egg Mimosa', 'Shallots', 'Crème Fraîche'],
    allergens: ['Fish', 'Dairy', 'Gluten']
  },
  
  // MAIN COURSE
  {
    id: 'main-1',
    name: 'Classic Duck à l’Orange',
    description: 'Crisp roasted duck breast with an orange-Cointreau reduction sauce, parsnip mousse, caramelized baby carrots, and wild berries.',
    price: 2450,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1514944224746-6bba5b09e5c2?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.7,
    preparationTime: '25 mins',
    ingredients: ['Duck Breast', 'Orange reduction', 'Cointreau', 'Parsnip Mousse', 'Wild Berries'],
    allergens: ['Dairy', 'Sulphites']
  },
  {
    id: 'main-2',
    name: 'Herb-Crusted Rack of Australian Lamb',
    description: 'Rosemary and Dijon mustard crusted lamb, roasted medium-rare. Served with potato gratin dauphinois, glazed shallots, and red wine reduction.',
    price: 3200,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    rating: 4.9,
    preparationTime: '30 mins',
    ingredients: ['Australian Lamb', 'Dijon Mustard', 'Potato Gratin', 'Red Wine Jus'],
    allergens: ['Dairy', 'Mustard']
  },

  // SEAFOOD
  {
    id: 'seafood-1',
    name: 'Classic Lobster Thermidor',
    description: 'Rich and creamy Atlantic lobster meat baked inside its own shell with a brandy, egg yolk, and Gruyère cheese Mornay sauce.',
    price: 4500,
    category: 'seafood',
    image: 'https://images.unsplash.com/photo-1559737607-7478d8a63478?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.9,
    preparationTime: '28 mins',
    ingredients: ['Atlantic Lobster', 'Cognac Brandy', 'Gruyère Cheese', 'Cream', 'Mushrooms'],
    allergens: ['Shellfish', 'Dairy', 'Gluten']
  },
  {
    id: 'seafood-2',
    name: 'Pan-Roasted Atlantic Halibut',
    description: 'Succulent white halibut fillet with a saffron-infused lemongrass broth, baby clams, asparagus spears, and pickled samphire.',
    price: 2850,
    category: 'seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    preparationTime: '22 mins',
    ingredients: ['Halibut Fillet', 'Saffron Broth', 'Baby Clams', 'Asparagus'],
    allergens: ['Fish', 'Shellfish']
  },

  // STEAKS
  {
    id: 'steak-1',
    name: 'Miyazaki A5 Wagyu Ribeye (150g)',
    description: 'Authentic A5 Grade Japanese Wagyu, highly marbled for melt-in-your-mouth tenderness. Served with smoked Maldon salt, fresh wasabi root, and truffle jus.',
    price: 9500,
    category: 'steak',
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    rating: 5.0,
    preparationTime: '20 mins',
    ingredients: ['Japanese A5 Wagyu', 'Wasabi Root', 'Maldon Salt', 'Truffle Jus'],
    allergens: ['Dairy']
  },
  {
    id: 'steak-2',
    name: 'Dry-Aged Angus Filet Mignon (250g)',
    description: '28-day dry-aged center-cut beef tenderloin, grilled over hickory wood. Served with marrow butter, roasted garlic, and vine tomatoes.',
    price: 4200,
    category: 'steak',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    preparationTime: '22 mins',
    ingredients: ['Angus Filet Mignon', 'Marrow Butter', 'Roasted Garlic', 'Vine Tomatoes'],
    allergens: ['Dairy']
  },

  // PASTA
  {
    id: 'pasta-1',
    name: 'Saffron Tagliolini with White Truffle',
    description: 'House-made thin egg pasta tossed in a luxurious butter sauce with fresh saffron and generous shavings of seasonal white Alba truffles.',
    price: 3600,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isPopular: true,
    rating: 4.9,
    preparationTime: '15 mins',
    ingredients: ['Fresh Tagliolini', 'Alba White Truffle', 'Saffron', 'Beurre Blanc'],
    allergens: ['Gluten', 'Eggs', 'Dairy']
  },
  {
    id: 'pasta-2',
    name: 'Hand-Pinch Lobster Ravioli',
    description: 'Delicate pasta pockets stuffed with butter-poached lobster tail, ricotta cheese, and fresh tarragon. Served in a rich lobster cognac bisque.',
    price: 2950,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.8,
    preparationTime: '18 mins',
    ingredients: ['Lobster Mousse', 'Ricotta', 'Tarragon', 'Cognac Bisque', 'Ravioli'],
    allergens: ['Gluten', 'Dairy', 'Shellfish', 'Eggs']
  },

  // PIZZA
  {
    id: 'pizza-1',
    name: 'Tartufo Nero Pizza',
    description: 'Artisanal thin sourdough crust, topped with fresh mozzarella, fontina cheese, wild mushrooms, drizzled with truffle honey and freshly shaved black truffles.',
    price: 1850,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    rating: 4.7,
    preparationTime: '15 mins',
    ingredients: ['Sourdough Crust', 'Mozzarella', 'Fontina', 'Truffle Honey', 'Black Truffles'],
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-2',
    name: 'Prosciutto, Fig & Gorgonzola Pizza',
    description: 'Sourdough crust topped with Gorgonzola dolce, fresh black Mission figs, Prosciutto di Parma, wild arugula, and aged balsamic glaze.',
    price: 1950,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    rating: 4.8,
    preparationTime: '15 mins',
    ingredients: ['Sourdough Crust', 'Gorgonzola', 'Black Figs', 'Prosciutto di Parma', 'Arugula', 'Balsamic Glaze'],
    allergens: ['Gluten', 'Dairy']
  },

  // DESSERTS
  {
    id: 'dessert-1',
    name: 'Golden Leaf Valrhona Chocolate Soufflé',
    description: 'Warm liquid-center dark chocolate soufflé, dusted with 24K edible gold leaf. Accompanied by Madagascar vanilla bean gelato and dark cherry compote.',
    price: 1250,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    isVegetarian: true,
    rating: 4.9,
    preparationTime: '20 mins',
    ingredients: ['Valrhona Chocolate', '24K Edible Gold Leaf', 'Vanilla Gelato', 'Dark Cherries'],
    allergens: ['Dairy', 'Eggs', 'Gluten']
  },
  {
    id: 'dessert-2',
    name: 'Deconstructed Pistachio Tiramisu',
    description: 'Layers of espresso-soaked ladyfingers, Bronte pistachio mascarpone sabayon, cocoa powder dust, and crunchy pistachio praline shards.',
    price: 1100,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isPopular: true,
    rating: 4.8,
    preparationTime: '12 mins',
    ingredients: ['Ladyfingers', 'Espresso', 'Bronte Pistachio', 'Mascarpone Sabayon', 'Praline'],
    allergens: ['Dairy', 'Eggs', 'Gluten', 'Nuts']
  },

  // DRINKS
  {
    id: 'drink-1',
    name: 'Artisanal Hibiscus & Rosewater Infusion',
    description: 'Refreshing cold-pressed mocktail crafted with wild organic hibiscus flowers, Bulgarian rosewater, fresh mint, and sparkling sparkling water.',
    price: 550,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    rating: 4.6,
    preparationTime: '5 mins',
    ingredients: ['Hibiscus Flowers', 'Rosewater', 'Mint Leaves', 'Sparkling Water']
  },

  // COCKTAILS
  {
    id: 'cocktail-1',
    name: 'Smoked Rosemary Old Fashioned',
    description: 'Premium small-batch Kentucky bourbon, aromatic bitters, and raw cane syrup, smoked tableside over burning hickory chips and garnished with a flame-singed rosemary sprig.',
    price: 1250,
    category: 'cocktails',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    rating: 4.9,
    preparationTime: '8 mins',
    ingredients: ['Kentucky Bourbon', 'Aromatic Bitters', 'Hickory Smoke', 'Rosemary']
  },
  {
    id: 'cocktail-2',
    name: 'The L’Étoile Golden Negroni',
    description: 'A luxurious twist on the classic. Monkey 47 Gin, Suze Gentian Liqueur, Cocchi Americano, garnished with a strip of orange peel and a splash of edible gold shimmer.',
    price: 1400,
    category: 'cocktails',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.9,
    preparationTime: '6 mins',
    ingredients: ['Monkey 47 Gin', 'Suze Liqueur', 'Cocchi Americano', 'Orange Peel', 'Gold Shimmer']
  },

  // WINE
  {
    id: 'wine-1',
    name: 'Château Margaux 2015',
    description: 'A legendary vintage Bordeaux. Medium to full-bodied, incredibly aromatic with notes of dark plums, blackcurrant, dried violets, and sweet spices. Smooth, structured tannins.',
    price: 18000,
    category: 'wine',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    rating: 5.0,
    preparationTime: '5 mins',
    ingredients: ['Cabernet Sauvignon', 'Merlot', 'Cabernet Franc', 'Petit Verdot'],
    allergens: ['Sulphites']
  },
  {
    id: 'wine-2',
    name: 'Dom Pérignon Vintage Brut Champagne',
    description: 'Iconic prestige cuvée with complex toast, white peach, brioche, and fine citrus aromas. Richly structured with a creamy bead and long mineral finish.',
    price: 22000,
    category: 'wine',
    image: 'https://images.unsplash.com/photo-1594487053533-3d02a0a2df33?auto=format&fit=crop&w=800&q=80',
    isChefSpecial: true,
    rating: 4.9,
    preparationTime: '5 mins',
    ingredients: ['Chardonnay', 'Pinot Noir'],
    allergens: ['Sulphites']
  }
];
