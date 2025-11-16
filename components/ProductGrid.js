export default function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer border border-gray-100"
          onClick={() => onAddToCart(product)}
        >
          <div className="p-4">
            <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg">🍴</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">
              {product.name}
            </h3>
            <p className="text-green-600 font-bold">
              ${product.price.toFixed(2)}
            </p>
            <div className="mt-2">
              <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                {product.category}
              </span>
            </div>
          </div>
          <div className="bg-blue-500 text-white text-center py-2 rounded-b-lg">
            <span className="text-sm font-medium">Add to Cart</span>
          </div>
        </div>
      ))}
    </div>
  );
}