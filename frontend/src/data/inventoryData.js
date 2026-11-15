// One shared category list, so Manager, Frontdesk and every other view group
// items the same way. Order follows the store's inventory sheets. "Accessories"
// isn't on the sheets: it names the unlabelled last page of the general sheet.
export const INVENTORY_CATEGORIES = [
  'General Inventory',
  'Soap & Cleaner',
  'Treats',
  'Cat Litter Sand',
  'Pee Pads & Diapers',
  'Pet Life Jackets',
  'Toys',
  'Accessories',
  'Food',
  'Grooming',
]

// Which categories each staff role's supply list shows
export const ATTENDANT_SUPPLY_CATEGORIES = ['Food', 'Treats', 'Pee Pads & Diapers', 'General Inventory']
export const GROOMER_SUPPLY_CATEGORIES = ['Grooming', 'Soap & Cleaner']

// Official categories first, in order, then anything else the data holds (the
// backend's category is free text, so it can carry values outside this list).
export const orderInventoryCategories = (items) => {
  const present = new Set(items.map((item) => item.category).filter(Boolean))
  const known = INVENTORY_CATEGORIES.filter((cat) => present.has(cat))
  const extras = [...present].filter((cat) => !INVENTORY_CATEGORIES.includes(cat)).sort()
  return [...known, ...extras]
}

// "Food · Wet" for items in a sub-section of a sheet, otherwise just the category
export const formatItemCategory = (item) =>
  (item.subcategory ? `${item.category} · ${item.subcategory}` : item.category)

// Bump this whenever defaultInventory's catalog changes (items added/removed/
// renamed, ids reassigned to a different product, etc). App.jsx compares it
// against what's cached in localStorage and discards the cache on a mismatch —
// otherwise a browser that cached the old catalog would merge its stale saved
// items (matched by id) back over the new ones, resurrecting removed products.
export const INVENTORY_DATA_VERSION = 5

// The sheets don't record these, so items start from these defaults. Accessories
// and life jackets are stocked in small counts, so they flag at a lower number.
const CATEGORY_LOW_STOCK_THRESHOLDS = { Accessories: 2, 'Pet Life Jackets': 2 }
const DEFAULT_LOW_STOCK_THRESHOLD = 10
const DEFAULT_UNIT = 'pieces'

// Reusable grooming tools, as opposed to supplies that get used up. These are
// tracked by condition, so they only flag when none are left.
const GROOMING_SUPPLIES_IN_TOOL_SECTIONS = ['Ear Cleaning', 'Stop Bleeding']
export const isGroomingEquipment = (item) =>
  ['Scissors', 'Blade'].includes(item.subcategory) && !GROOMING_SUPPLIES_IN_TOOL_SECTIONS.includes(item.name)

let nextItemNumber = 1
const section = (category, subcategory, rows) =>
  rows.map(([name, stock, unit = DEFAULT_UNIT]) => ({
    id: `inv-${nextItemNumber++}`,
    name,
    category,
    subcategory,
    stock,
    unit,
    lowStockThreshold: isGroomingEquipment({ name, subcategory }) ? 0 : (CATEGORY_LOW_STOCK_THRESHOLDS[category] ?? DEFAULT_LOW_STOCK_THRESHOLD),
    barcode: '',
    expiryDate: null,
    purchaseRequest: null,
    deliverySlip: null,
  }))

// The store's official inventory sheets, counted on September 12. Names are
// kept as written on the sheets. A blank or "-" count on a sheet is 0 here.
export const defaultInventory = [
  ...section('General Inventory', null, [
    ['Dry Shampoo Powder', 2],
    ['Clever Taji', 1],
    ['Taji Clever Green', 3],
    ['Puppy Training Spray (Bioline)', 1],
    ['Puppy Training Spray (Petsu)', 1],
    ['Bioline Toothpaste w/ Beef Flavor', 1],
    ['Hairball Solution for Cats', 1],
    ['Nutr-Plus', 1],
    ['Furrywell Pre & Probiotic', 1],
    ['Soft Ball Salmon', 1],
    ['Arctic Salmon Oil', 3],
    ['Natural Cat Wash', 3],
    ['LC Vit Plus Multi Vitamins', 1],
    ['Collagen Ear Cleaner', 1],
    ['Spot Carpet Cleaner', 1],
    ['Pet Towel', 10],
    ['Groomline Premium Slicker Brush', 1],
    ['Bed sheet', 5],
    ['Spectrum Combs', 1],
    ['Downy', 1],
    ['Zonrox', 1],
    ['Tide', 1],
    ['Poop Bag', 9],
    ['Trash bag', 5],
    ['Water', 0],
  ]),
  ...section('Soap & Cleaner', null, [
    ['Guava & Banana', 1],
    ['Herbal Maintenance', 2],
    ['Herbal & Mineral', 1],
    ['Amitraz Solution', 1],
    ['Feliway Classic', 1],
    ['Teeth Cleaning Tool for Pets', 3],
    ['Teeth Cleaning & Spa Pen', 4],
    ['Pet Nail Grinder', 1],
    ['Dextrolyte (Blue)', 98],
    ['Dextrolyte (Pink)', 36],
    ['Hustskool Activated Charcoal', 14],
    ['Anti Tick & Flea Collar (Dog)', 1],
    ['Anti Tick & Flea Collar (Cat)', 3],
  ]),
  ...section('Treats', null, [
    ['Bowl Booster', 6],
    ['Milk Biscuits', 6],
    ['Catnip Biscuit', 5],
    ['Dental Chew Treats (Milk Duck)', 3],
    ['Dental Chew Treats (Purple Yum)', 3],
    ['Milky Biscuits 70g', 2],
    ['Doggie Biscuits 80g', 1],
    ['Milky Biscuits 200g', 1],
    ['Munch & Treats', 1],
    ['Salmon Fillet', 3],
    ['Chicken Cubes', 3],
    ['Cat Grass Cubes', 2],
    ['Goat Milk Sticks', 2],
  ]),
  ...section('Cat Litter Sand', null, [
    ['Greentea', 1],
    ['Lavender', 1],
    ['Milk', 1],
    ['Pure Cassava', 5],
  ]),
  ...section('Pee Pads & Diapers', null, [
    ['Pee Pads', 100],
    ['Diapers (Male - Small)', 72],
    ['Diapers (Male - Medium)', 47],
    ['Diapers (Male - Large)', 0],
    ['Diapers (Male -XL)', 17],
    ['Diapers (Female - Small)', 57],
    ['Diapers (Female - Medium)', 8],
    ['Diapers (Female - Large)', 0],
    ['Diapers (Female -XL)', 12],
  ]),
  ...section('Pet Life Jackets', null, [
    ['Small', 1],
    ['Medium', 1],
    ['Large', 1],
  ]),
  ...section('Toys', null, [
    ['Plash Toy Bunny (Pink)', 2],
    ['Plash Toy Bunny (White)', 1],
    ['Duck Plashie (Yellow)', 2],
    ['Rainbow Ball (Small)', 4],
    ['Rainbow Ball (Medium)', 3],
    ['Carrot Toy', 9],
    ['Bone Teether', 6],
    ['Pet Laser Self Teasing', 2],
    ['Automatic Cat Toy', 4],
    ['Eating Sport', 2],
    ['Green Ball', 2],
    ['Cat Feather Toy', 5],
    ['Cat Toy w/ Ball', 3],
    ['Electric Dancing Squid', 1],
    ['Moving Ball', 1],
    ['Dinosaur Toy', 9],
    ['Duck Toy (Brown)', 3],
    ['Duck Toy (Green)', 6],
    ['Plashie Bone', 3],
    ['Pet Shoe Toy', 3],
    ['Pet Wing Toy', 1],
  ]),
  ...section('Accessories', null, [
    ['Christmas Tree Collar', 3],
    ['Slow Feeder Bowl', 3],
    ['Elevated Dog Bowls', 1],
    ['Scarf', 12],
    ['Pets Cloth A', 26],
    ['Pets Cloth B', 10],
    ['Pets Cloth C', 3],
    ['Long Leash', 2],
    ['Furminator Short Hair Cat', 8],
    ['Furminator Large Hair Cat', 1],
    ['Furminator Large Dog', 2],
    ['E-collar', 2],
    ['Pet Cap', 6],
    ['Happy Birthday Candle', 15],
    ['Number Candle', 14],
    ['Bib & Hat', 22],
    ['Trolley', 1],
    ['Feeding Kit', 5],
    ['Passport', 1],
    ['Grooming Line', 1],
    ['Pet Mat', 1],
    ['Retractable Leash (Small)', 2],
    ['Retractable Leash (Medium)', 1],
    ['Pastel Leash', 4],
    ['Training Leash', 2],
  ]),
  ...section('Food', 'Wet', [
    ['L- Maxi Adult 140G x10 Pouch', 10],
    ['Hair & Skin', 2],
    ['Coat Care 85G', 8],
    ['Light Weight - 85G', 4],
    ['Urinary 85G', 1],
    ['Exigent 85G', 7],
    ['Renal 85G', 4],
  ]),
  ...section('Food', 'Dry', [
    ['Poodle 1.5KG', 2],
    ['Mini Indoor 1.5KG', 1],
    ['Mallese Adult 1.5 KG', 1],
    ['Urinary S/O', 0],
    ['Shilitzu 500G', 1],
    ['L Maxi Adult 4KG', 1],
    ['Golden Retriever 3KG', 3],
    ['Bulldog Adult 3KG', 1],
    ['Persian Adult 2KG', 0],
    ['Bichon Frise Adult 1.5KG', 1],
    ['BHN Chihuahua 1.5KG', 1],
    ['SHN Mini Indoor Adult', 1],
    ['SHN maxi Puppy 15KG', 2],
    ['SHN Maxi Adult 4KG', 2],
    ['BHN Golden Retriever 3KG', 1],
    ['Puppy Pro Tech Dog', 2],
  ]),
  ...section('Food', 'Milk', [
    ['Puppy / Chiot (Protech) 1.2 KG', 1],
  ]),
  ...section('Grooming', 'Hydra', [
    ['Detox Conditioner', 1],
    ['Detox Purifying', 1],
    ['Detox Shampoo', 1],
    ['Moisturizing Conditioner', 1],
    ['Silky Smooth Shampoo', 1],
    ['Volumizing Shampoo', 1],
    ['Senses Care Shampoo', 1],
    ['Serenity Conditioner', 1],
    ['Serenity Shampoo', 1],
    ['Bliss Conditioner', 1],
    ['Bliss Shampoo', 1],
  ]),
  ...section('Grooming', 'Hyponic', [
    ['White Coat 300ML', 1],
    ['White Coat 500ML', 1],
    ['All Cats (Hyponic)', 1],
  ]),
  ...section('Grooming', 'Scissors', [
    ['Scissors Set', 1, 'set'],
    ['New moon', 1],
    ['Hikato (Chunker)', 1],
    ['Hikato (Thining)', 3],
    ['Sangelar (Thining)', 2],
    ['Clipper', 1],
    ['Pet Nail Clipper', 2],
    ['Guide', 1, 'set'],
    ['Grooming Brush', 2],
    ['Nail Grinder', 1],
    ['Nail Clipper', 1],
    ['Dematting Tools', 1],
    ['Furminator', 1],
    ['Ear Cleaning', 1],
    ['Stop Bleeding', 1],
    ['Blower', 1],
    ['Comb', 1],
  ]),
  ...section('Grooming', 'Blade', [
    ['Blade #10', 2],
    ['Blade #40', 1],
    ['Blade #30', 1],
    ['Blade #7', 2],
    ['Blade #4', 3],
  ]),
  // Products sold in the shop (src/data/shopData.js), so they show up in
  // every inventory view. Kept last, with their own fixed ids (shop-<shop id>),
  // so the sheet items above keep their ids and saved stock still matches.
  ...shopInventoryItems(),
]

// Shop products as inventory items. The shop catalog has no stock counts, so
// these start from a working count -- adjust them from the Inventory page.
function shopInventoryItems() {
  const SHOP_ITEMS = [
    // [shop id, name, category, subcategory, unit]
    [1, 'Pawvide Rabbit Pet Food 500g', 'Food', 'Pawvide Fresh Meals', 'tubs'],
    [2, 'Pawvide Buffalo Pet Food 500g', 'Food', 'Pawvide Fresh Meals', 'tubs'],
    [3, 'Pawvide Salmon Pet Food 500g', 'Food', 'Pawvide Fresh Meals', 'tubs'],
    [4, 'Pawvide Chicken Pet Food 500g', 'Food', 'Pawvide Fresh Meals', 'tubs'],
    [5, 'Pawvide Beef and Pork Pet Food 500g', 'Food', 'Pawvide Fresh Meals', 'tubs'],
    [6, 'Pawvide Freeze-Dried Cat Grass Cubes 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [7, 'Pawvide Freeze-Dried Salmon Fillet 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [8, 'Pawvide Freeze-Dried Goat Milk Sticks 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [9, 'Pawvide Freeze-Dried Duck Liver 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [10, 'Pawvide Freeze-Dried Chicken Cubes 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [11, 'Pawvide Freeze-Dried Beef Liver 50g', 'Treats', 'Pawvide Freeze-Dried', 'pouches'],
    [12, 'Pawvide Wheat Bran Booster 35g', 'Food', 'Pawvide Boosters', 'pouches'],
    [13, 'Pawvide Turmeric Booster 35g', 'Food', 'Pawvide Boosters', 'pouches'],
    [14, 'Pawvide Moringa Booster 35g', 'Food', 'Pawvide Boosters', 'pouches'],
    [15, 'Pawvide Eggshell Booster 35g', 'Food', 'Pawvide Boosters', 'pouches'],
    [16, 'Pawvide Chia Seeds Booster 35g', 'Food', 'Pawvide Boosters', 'pouches'],
  ]
  return SHOP_ITEMS.map(([shopId, name, category, subcategory, unit]) => ({
    id: `shop-${shopId}`,
    shopProductId: shopId,
    name,
    category,
    subcategory,
    stock: unit === 'tubs' ? 12 : 20,
    unit,
    lowStockThreshold: 5,
    barcode: '',
    expiryDate: null,
    purchaseRequest: null,
    deliverySlip: null,
  }))
}

export const formatStock = (count, unit) =>
  `${count} ${count === 1 ? unit.replace(/s$/, '') : unit}`

export const getInventoryStatus = (item) => {
  if (item.stock <= 0) return 'Out of Stock'
  if (item.stock <= item.lowStockThreshold) return 'Low Stock'
  return 'In Stock'
}

export const getLowStockItems = (items) =>
  items.filter((i) => i.stock > 0 && i.stock <= i.lowStockThreshold)

export const getOutOfStockItems = (items) =>
  items.filter((i) => i.stock <= 0)

export const getInStockItems = (items) =>
  items.filter((i) => i.stock > i.lowStockThreshold)
