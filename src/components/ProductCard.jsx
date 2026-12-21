import { Link } from 'react-router-dom';

export default function ProductCard({
  product,
  align = 'center',
  showColors = true,
}) {
  const isLeft = align === 'left';

  return (
    <Link
      to={`/product/${product.id}`}
      className={`w-full sm:w-[46%] lg:w-[22%] flex flex-col bg-white group hover:shadow-sm transition-shadow ${
        isLeft ? 'items-start' : 'items-center'
      }`}
    >
      <div className="w-full h-[360px] lg:h-[280px] overflow-hidden bg-[#F5F5F5]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div
        className={`w-full flex flex-col gap-2.5 py-6 px-5 ${
          isLeft ? 'items-start text-left' : 'items-center text-center'
        }`}
      >
        <h3 className="text-base font-bold text-dark">{product.title}</h3>
        <p className="text-sm font-bold text-muted">{product.department}</p>

        <div className="flex items-center gap-2 text-base font-bold">
          <span className="text-[#BDBDBD]">{product.oldPrice}</span>
          <span className="text-secondary">{product.price}</span>
        </div>

        {showColors && product.colors && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.map((color) => (
              <span
                key={color}
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}