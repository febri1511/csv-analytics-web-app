/**
 * Sample sales dataset with 100+ rows
 * Contains: numeric, categorical, date columns, some missing values, and duplicate rows
 */

const products = ['Laptop', 'Mouse', 'Keyboard', 'Monitor', 'Headphones', 'Webcam', 'USB Hub', 'Tablet', 'Printer', 'Speaker'];
const categories = ['Electronics', 'Accessories', 'Peripherals', 'Computing'];
const regions = ['North', 'South', 'East', 'West', 'Central'];
const segments = ['Consumer', 'Corporate', 'Home Office', 'Small Business'];

const generateDate = (index) => {
  const start = new Date('2023-01-01');
  const days = Math.floor(index * 3.5);
  const date = new Date(start.getTime() + days * 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0];
};

const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const generateRow = (index) => {
  const r1 = seededRandom(index * 7 + 1);
  const r2 = seededRandom(index * 13 + 2);
  const r3 = seededRandom(index * 17 + 3);
  const r4 = seededRandom(index * 23 + 4);
  const r5 = seededRandom(index * 29 + 5);
  const r6 = seededRandom(index * 31 + 6);
  const r7 = seededRandom(index * 37 + 7);

  const quantity = Math.floor(r1 * 20) + 1;
  const basePrice = Math.floor(r2 * 500) + 50;
  const discount = Number((r3 * 0.3).toFixed(2));
  const sales = Number((basePrice * quantity * (1 - discount)).toFixed(2));
  const profit = Number((sales * (r4 * 0.4 - 0.05)).toFixed(2));
  const age = Math.floor(r5 * 50) + 18;

  return {
    order_id: `ORD-${String(1000 + index).padStart(5, '0')}`,
    date: generateDate(index),
    product: products[Math.floor(r6 * products.length)],
    category: categories[Math.floor(r7 * categories.length)],
    region: regions[Math.floor(seededRandom(index * 41 + 8) * regions.length)],
    sales,
    quantity,
    profit,
    discount,
    customer_age: age,
    customer_segment: segments[Math.floor(seededRandom(index * 43 + 9) * segments.length)],
  };
};

const generateSampleData = () => {
  const data = [];

  // Generate 105 rows
  for (let i = 0; i < 105; i++) {
    data.push(generateRow(i));
  }

  // Add some missing values (about 5-8% of data)
  const missingIndices = [3, 7, 12, 18, 24, 31, 38, 45, 52, 61, 70, 78, 85, 92, 99];
  missingIndices.forEach((idx) => {
    if (data[idx]) {
      data[idx].customer_age = null;
    }
  });

  const missingIndices2 = [5, 15, 25, 35, 55, 65, 75, 88, 95];
  missingIndices2.forEach((idx) => {
    if (data[idx]) {
      data[idx].profit = null;
    }
  });

  const missingIndices3 = [8, 22, 44, 66, 82];
  missingIndices3.forEach((idx) => {
    if (data[idx]) {
      data[idx].region = null;
    }
  });

  // Add duplicate rows
  if (data[10]) data.push({ ...data[10] });
  if (data[20]) data.push({ ...data[20] });
  if (data[30]) data.push({ ...data[30] });
  if (data[40]) data.push({ ...data[40] });
  if (data[50]) data.push({ ...data[50] });

  return data;
};

export const sampleData = generateSampleData();

export const sampleFields = [
  'order_id',
  'date',
  'product',
  'category',
  'region',
  'sales',
  'quantity',
  'profit',
  'discount',
  'customer_age',
  'customer_segment',
];
