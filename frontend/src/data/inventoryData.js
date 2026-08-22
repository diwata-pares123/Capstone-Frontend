export const INVENTORY_CATEGORIES = [
  'Pet foods',
  'Shampoos',
  'Soaps',
  'Essentials',
]

export const defaultInventory = [
  {
    id: 'inv-1',
    name: 'Blue Wilderness Treats',
    category: 'Pet foods',
    stock: 3,
    unit: 'pieces',
    lowStockThreshold: 5,
    barcode: '840123400011',
  },
  {
    id: 'inv-2',
    name: 'Grain-Free Wet Food',
    category: 'Pet foods',
    stock: 8,
    unit: 'cans',
    lowStockThreshold: 5,
    barcode: '840123400028',
  },
  {
    id: 'inv-3',
    name: 'Premium Wet Food Tub',
    category: 'Pet foods',
    stock: 0,
    unit: 'tubs',
    lowStockThreshold: 5,
    barcode: '840123400035',
  },
  {
    id: 'inv-4',
    name: 'Oatmeal Shampoo',
    category: 'Shampoos',
    stock: 2,
    unit: 'bottles',
    lowStockThreshold: 3,
    barcode: '840123400042',
  },
  {
    id: 'inv-5',
    name: 'Hypoallergenic Shampoo',
    category: 'Shampoos',
    stock: 0,
    unit: 'bottles',
    lowStockThreshold: 3,
    barcode: '840123400059',
  },
  {
    id: 'inv-6',
    name: 'Dog Soap Bar',
    category: 'Soaps',
    stock: 20,
    unit: 'pieces',
    lowStockThreshold: 5,
    barcode: '840123400066',
  },
  {
    id: 'inv-7',
    name: 'Cat Soap Bar',
    category: 'Soaps',
    stock: 4,
    unit: 'pieces',
    lowStockThreshold: 5,
    barcode: '840123400073',
  },
  {
    id: 'inv-8',
    name: 'Waste Bags',
    category: 'Essentials',
    stock: 50,
    unit: 'rolls',
    lowStockThreshold: 10,
    barcode: '840123400080',
  },
  {
    id: 'inv-9',
    name: 'Pet Wipes',
    category: 'Essentials',
    stock: 3,
    unit: 'packs',
    lowStockThreshold: 5,
    barcode: '840123400097',
  },
  {
    id: 'inv-10',
    name: 'Flea & Tick Spray',
    category: 'Essentials',
    stock: 0,
    unit: 'bottles',
    lowStockThreshold: 4,
    barcode: '840123400103',
  },
  {
    id: 'inv-11',
    name: 'Whimzees Dental Chews',
    category: 'Pet foods',
    stock: 1,
    unit: 'pieces',
    lowStockThreshold: 5,
    barcode: '840123400110',
  },
  {
    id: 'inv-12',
    name: 'Medicated Dog Shampoo',
    category: 'Shampoos',
    stock: 14,
    unit: 'bottles',
    lowStockThreshold: 3,
    barcode: '840123400127',
  },
]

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
