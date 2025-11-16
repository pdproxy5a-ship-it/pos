// Sample products data
const products = [
  { id: 1, name: 'Coffee', price: 3.50, category: 'beverages', stock: 50, image: '/icons/coffee.svg' },
  { id: 2, name: 'Tea', price: 2.50, category: 'beverages', stock: 45, image: '/icons/tea.svg' },
  { id: 3, name: 'Sandwich', price: 5.99, category: 'food', stock: 25, image: '/icons/sandwich.svg' },
  { id: 4, name: 'Croissant', price: 2.99, category: 'food', stock: 30, image: '/icons/croissant.svg' },
  { id: 5, name: 'Cake', price: 4.50, category: 'desserts', stock: 20, image: '/icons/cake.svg' },
  { id: 6, name: 'Cookie', price: 1.50, category: 'desserts', stock: 60, image: '/icons/cookie.svg' },
  { id: 7, name: 'Soda', price: 1.99, category: 'beverages', stock: 40, image: '/icons/soda.svg' },
  { id: 8, name: 'Water', price: 1.00, category: 'beverages', stock: 100, image: '/icons/water.svg' },
  { id: 9, name: 'Salad', price: 6.50, category: 'food', stock: 15, image: '/icons/salad.svg' },
  { id: 10, name: 'Smoothie', price: 4.99, category: 'beverages', stock: 35, image: '/icons/smoothie.svg' },
];

export default function handler(req, res) {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      // Filter by category if provided
      if (query.category && query.category !== 'all') {
        const filteredProducts = products.filter(
          product => product.category === query.category
        );
        return res.status(200).json(filteredProducts);
      }

      // Search products if search term provided
      if (query.search) {
        const searchedProducts = products.filter(product =>
          product.name.toLowerCase().includes(query.search.toLowerCase())
        );
        return res.status(200).json(searchedProducts);
      }

      // Return all products
      return res.status(200).json(products);

    default:
      res.setHeader('Allow', ['GET']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}