// Shop product catalog data, kept separate from ShopPage.jsx so it can be imported without pulling in the lazy-loaded page component.

export const shopInfo = {
  title: 'Pawvide — Pet Store',
  description: 'Pawsitive specializes in crafting nutritious pet food, bringing goodness to every bowl. You may also find other pet essentials in-store.',
}

export const categoryInfo = {
  'Pawvide Fresh Pet Meals': 'Human-grade, slow-cooked pet meals made with all-natural ingredients. These provide balanced & functional nutrition for pets with different dietary needs.',
  'Pawvide Freeze-Dried Treats': "All-natural, freeze-dried pet treats made with no additives—preserving flavor, texture, and nutrients in every bite.\n\nFrom protein-rich options to functional treats, each variant is designed for healthier snacking, training, and everyday rewards.",
  'Pawvide Pet Food Boosters': "Sprinkle a bit of our special powdered boosters to enhance your pawbaby's nutrition.",
}

// Maps this FE's local demo catalog ids to the real inventory item_id (UUID)
// rows the backend already has seeded for these same 16 Pawvide products.
// Used only at checkout time to place a real order — the catalog display
// itself (ratings, photos, descriptions) stays entirely local/unchanged.
export const REAL_ITEM_ID_BY_LOCAL_ID = {
  1: 'df187399-3111-4f42-9f95-0003cfb3bf5e',
  2: 'dfb33bda-a18a-443e-81fe-89395e37acbc',
  3: '7aa0fc16-3409-4a6e-ae6a-10073babbf4c',
  4: 'c32420ec-68ed-49f0-b6bb-5a53bccfea44',
  5: '17e6c9df-6058-4604-bb93-491e3e4edb85',
  6: '93f02036-8fa2-4135-9955-d2f2d93131dd',
  7: '946eb81f-ebcf-430c-b11f-8ae80a50494d',
  8: '17f593d9-af82-48c3-a9c9-dd9751b4fc48',
  9: '6244ac53-5ac5-40b2-8884-6d2e4514cfba',
  10: '993f0d61-3e29-4175-a85f-6c9336457bc3',
  11: 'f1ee0f71-02ce-4b51-ab00-46c3dbe1d320',
  12: 'dc76c980-9b10-49f2-a02f-bf1216a9a233',
  13: 'bc02658f-edd0-4a05-aa30-a434ab21a1f4',
  14: '77249e19-0745-4d1c-8b29-1becc0364931',
  15: '5fab5e5d-d603-4844-b1c3-ed614e49afc4',
  16: '0e309a3a-1818-46fb-aa61-9feb0711c3c4',
}

// Reverse of REAL_ITEM_ID_BY_LOCAL_ID (real item_id -> this catalog's local id).
export const LOCAL_ID_BY_REAL_ITEM_ID = Object.fromEntries(
  Object.entries(REAL_ITEM_ID_BY_LOCAL_ID).map(([localId, itemId]) => [itemId, Number(localId)])
)

export const products = [
  { id: 1, name: "Pawvide Rabbit Pet Food 500g", price: 360.00, originalPrice: 390.00, rating: 5, images: ['/pawvide-rabbit-500g-tub.jpg', '/pawvide-rabbit-500g-bowl.jpg', '/pawvide-rabbit-500g-tub-angled.jpg', '/pawvide-rabbit-benefits.jpg'], badge: 'Sale', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for reducing allergy symptoms and upset stomachs.\n\nRecommended for pawbabies with gastrointestinal issues, high allergen sensitivity, or weight management needs." },
  { id: 2, name: "Pawvide Buffalo Pet Food 500g", price: 390.00, rating: 5, images: ['/pawvide-buffalo-500g-tub.jpg', '/pawvide-buffalo-500g-bowl.jpg', '/pawvide-buffalo-500g-tub-angled.jpg', '/pawvide-buffalo-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for healthier weight-loss.\n\nRecommended for pets that may be sensitive to beef and chicken." },
  { id: 3, name: "Pawvide Salmon Pet Food 500g", price: 390.00, rating: 5, images: ['/pawvide-salmon-500g-tub.jpg', '/pawvide-salmon-500g-bowl.jpg', '/pawvide-salmon-500g-tub-angled.jpg', '/pawvide-salmon-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for reducing inflammations, improving mobility, and supporting overall heart function.\n\nRecommended for pets with heart conditions and joint swelling." },
  { id: 4, name: "Pawvide Chicken Pet Food 500g", price: 280.00, rating: 5, images: ['/pawvide-chicken-500g-tub.jpg', '/pawvide-chicken-500g-bowl.jpg', '/pawvide-chicken-tub-angled.jpg', '/pawvide-chicken-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for improved joint health, immune system, and brain function.\n\nRecommended for pets with sensitive stomachs or that require a protein-rich diet." },
  { id: 5, name: "Pawvide Beef and Pork Pet Food 500g", price: 280.00, rating: 5, images: ['/pawvide-beef-and-pork-500g-tub.jpg', '/pawvide-beef-and-pork-500g-bowl.jpg', '/pawvide-beef-and-pork-500g-tub-angled.jpg', '/pawvide-beef-and-pork-benefits.jpg'], badge: 'New', category: 'Pawvide Fresh Pet Meals', description: "This human-grade, slow-cooked meal is prepared with care using all-natural ingredients meant to aid in digestion and provide your pet with the right micro- and macronutrients for stronger muscles, boost immune system, and promote overall vitality.\n\nRecommended for picky eaters who may be allergic to chicken or fish." },
  { id: 6, name: "Pawvide Freeze-Dried Cat Grass Cubes 50g", price: 110.00, rating: 5, images: ['/pawvide-freeze-dried-cat-grass-pouch.jpg', '/pawvide-freeze-dried-cat-grass-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your cat. This fibrous treat supports overall gut health and reduces hairball buildup.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 7, name: "Pawvide Freeze-Dried Salmon Fillet 50g", price: 280.00, rating: 5, images: ['/pawvide-freeze-dried-salmon-fillet-pouch.jpg', '/pawvide-freeze-dried-salmon-fillet.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This treat is rich in Omega-3, which helps reduce inflammation and promote brain function in both younger and senior pets.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 8, name: "Pawvide Freeze-Dried Goat Milk Sticks 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-goat-milk-pouch.jpg', '/pawvide-freeze-dried-goat-milk.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This snack has the benefits of whole milk, without the side effects.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 9, name: "Pawvide Freeze-Dried Duck Liver 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-duck-liver-pouch.jpg', '/pawvide-freeze-dried-duck-liver.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. This snack is packed with essential amino acids, iron, and copper, which boosts their health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 10, name: "Pawvide Freeze-Dried Chicken Cubes 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-chicken-cubes-pouch.jpg', '/pawvide-freeze-dried-chicken-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. The crispy-soft texture can also be rehydrated with a bit of water for senior pets.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 11, name: "Pawvide Freeze-Dried Beef Liver 50g", price: 220.00, rating: 5, images: ['/pawvide-freeze-dried-beef-liver-pouch.jpg', '/pawvide-freeze-dried-beef-liver-cubes.jpg'], badge: 'New', category: 'Pawvide Freeze-Dried Treats', description: "A nutritious, single-ingredient, all-natural snack with no additives for your pet. It has a natural appetizing aroma + nutrients for supporting muscle, skin, and immune health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 12, name: "Pawvide Wheat Bran Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-wheat-bran-pouch.jpg', '/pawvide-wheat-bran.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps with digestion and gut function.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 13, name: "Pawvide Turmeric Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-turmeric-pouch.jpg', '/pawvide-turmeric.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster is a natural anti-inflammatory that helps maintain joint health and the immune system.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 14, name: "Pawvide Moringa Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-moringa-pouch.jpg', '/pawvide-moringa.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote immune function and overall vitality.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 15, name: "Pawvide Eggshell Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-eggshell-pouch.jpg', '/pawvide-eggshell.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote bone density and joint function.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
  { id: 16, name: "Pawvide Chia Seeds Booster 35g", price: 170.00, rating: 5, images: ['/pawvide-chia-seeds-pouch.jpg', '/pawvide-chia-seeds.jpg'], badge: 'New', category: 'Pawvide Pet Food Boosters', description: "A nourishing topper for your pet's home-cooked feast. This booster helps promote mobility and gut health.\n\nPlease note that this treat is not a meal substitute and should be fed in moderation." },
]
