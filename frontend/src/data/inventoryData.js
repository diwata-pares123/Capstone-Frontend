export const INVENTORY_CATEGORIES = [
  'Pet foods',
  'Shampoos',
  'Soaps for dogs and cats',
  'Other essentials',
]

export const defaultInventory = [
  {
    id: 'inv-1',
    name: 'Blue Wilderness Treats',
    category: 'Pet foods',
    stock: 12,
    unit: 'pcs',
    lowStockThreshold: 5,
  },
  {
    id: 'inv-2',
    name: 'Grain-Free Wet Food',
    category: 'Pet foods',
    stock: 8,
    unit: 'cans',
    lowStockThreshold: 5,
  },
  {
    id: 'inv-3',
    name: 'Premium Wet Food Tub',
    category: 'Pet foods',
    stock: 15,
    unit: 'tubs',
    lowStockThreshold: 5,
  },
  {
    id: 'inv-4',
    name: 'Oatmeal Shampoo',
    category: 'Shampoos',
    stock: 6,
    unit: 'bottles',
    lowStockThreshold: 3,
  },
  {
    id: 'inv-5',
    name: 'Hypoallergenic Shampoo',
    category: 'Shampoos',
    stock: 4,
    unit: 'bottles',
    lowStockThreshold: 3,
  },
  {
    id: 'inv-6',
    name: 'Dog Soap Bar',
    category: 'Soaps for dogs and cats',
    stock: 20,
    unit: 'pcs',
    lowStockThreshold: 5,
  },
  {
    id: 'inv-7',
    name: 'Cat Soap Bar',
    category: 'Soaps for dogs and cats',
    stock: 2,
    unit: 'pcs',
    lowStockThreshold: 5,
  },
  {
    id: 'inv-8',
    name: 'Waste Bags',
    category: 'Other essentials',
    stock: 50,
    unit: 'rolls',
    lowStockThreshold: 10,
  },
  {
    id: 'inv-9',
    name: 'Pet Wipes',
    category: 'Other essentials',
    stock: 18,
    unit: 'packs',
    lowStockThreshold: 5,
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
