export default function ProductCard({ product }) {
  return (
    <div className="w-full sm:w-[46%] lg:w-[22%] flex flex-col items-center bg-white">
      <div className="w-full h-[360px] lg:h-[300px] overflow-hidden bg-[#F5F5F5]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="w-full flex flex-col items-center text-center gap-2.5 py-6 px-4">
        <h3 className="text-base font-bold text-[#252B42]">{product.title}</h3>
        <p className="text-sm font-bold text-[#737373]">{product.department}</p>

        <div className="flex items-center gap-2 text-base font-bold">
          <span className="text-[#BDBDBD]">{product.oldPrice}</span>
          <span className="text-[#23856D]">{product.price}</span>
        </div>

        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.map((color) => (
            <span
              key={color}
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}