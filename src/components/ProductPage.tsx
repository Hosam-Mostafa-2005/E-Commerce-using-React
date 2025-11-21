import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { IoStar, IoCart, IoFlash } from "react-icons/io5"; // أيقونات جديدة

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  images: string[];
  thumbnail: string;
  brand?: string;
  category?: string;
  stock?: number;
}

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data: Product) => {
        setProduct(data);
        // استخدام أول صورة متاحة إذا لم تتوفر thumbnail
        setSelectedImg(data?.thumbnail || data?.images?.[0] || null);
      })
      .catch((err) => console.error("fetch product error:", err));
  }, [id]);

  if (!product) {
    // 💡 تصميم هيكل تحميل أكثر وضوحًا
    return (
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl animate-pulse">
        <div className="mb-8 h-4 w-3/4 bg-gray-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-square bg-gray-200 rounded-2xl" />
          <div className="space-y-6">
            <div className="h-10 bg-gray-200 rounded w-4/5" />
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-12 bg-gray-300 rounded-lg w-56" />
            <div className="h-32 bg-gray-100 rounded-xl" />
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-40 bg-indigo-200 rounded-xl" />
              <div className="h-12 w-40 bg-gray-200 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  const imgs = product.images?.length ? product.images : [product.thumbnail];

  return (
    // 💡 حاوية أنيقة وواضحة
    <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-500 flex flex-wrap gap-1 items-center">
        <Link
          to="/"
          className="text-indigo-600 hover:text-indigo-800 hover:underline transition"
        >
          Home
        </Link>
        <span className="text-gray-400">/</span>
        {product.category && (
          <>
            <span className="capitalize text-indigo-500">
              {product.category}
            </span>
            <span className="text-gray-400">/</span>
          </>
        )}
        <span className="font-medium text-gray-800 line-clamp-1">
          {product.title}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Images Column */}
        <div>
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl transition-shadow duration-300 hover:shadow-indigo-300/50">
            <img
              src={selectedImg ?? product.thumbnail}
              alt={product.title}
              className="w-full h-full object-contain bg-gray-50 p-4 transition-transform duration-500 hover:scale-110"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
            {imgs.map((src, i) => {
              const active = src === selectedImg;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedImg(src)}
                  className={`relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 transform hover:scale-105 ${
                    active
                      ? "ring-2 ring-indigo-600 border-indigo-600 shadow-lg shadow-indigo-200/50"
                      : "border-gray-200 hover:border-indigo-300"
                  }`}
                  title={`Image ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`${product.title}-${i}`}
                    className="w-full h-full object-contain bg-white p-1"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Column */}
        <div className="flex flex-col justify-start pt-2">
          {/* Title + Brand + Stock */}
          <div className="mb-4">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-2 text-gray-900">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              {/* Rating */}
              <div className="flex items-center gap-1 bg-indigo-50 px-3 py-1 rounded-full shadow-sm">
                <IoStar className="text-yellow-500" />
                <span className="text-md font-bold text-indigo-700">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-sm text-gray-500">/ 5</span>
              </div>

              {/* Brand & Category */}
              {product.brand && (
                <span className="text-sm px-3 py-1 rounded-full bg-gray-100 font-medium text-gray-700">
                  Brand: {product.brand}
                </span>
              )}
              {product.category && (
                <span className="text-sm px-3 py-1 rounded-full bg-gray-100 capitalize font-medium text-gray-700">
                  {product.category}
                </span>
              )}
            </div>

            {/* Stock */}
            {typeof product.stock === "number" && (
              <span
                className={`text-sm font-semibold px-3 py-1 rounded-full shadow-md ${
                  product.stock > 10
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : product.stock > 0
                    ? "bg-orange-50 text-orange-700 border border-orange-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {product.stock > 0
                  ? `In Stock (${product.stock} left)`
                  : "Out of stock"}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-8 p-5 bg-gray-50 rounded-xl border border-gray-200 shadow-inner">
            <h2 className="text-xl font-bold mb-2 text-gray-800">
              Product Overview
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price + CTA Buttons */}
          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="text-6xl font-extrabold text-indigo-700 mb-6">
              ${product.price}
            </div>
            <div className="flex flex-wrap gap-4">
              {/* Add to Cart Button */}
              <button
                className="flex items-center justify-center gap-2 bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-indigo-800 transition shadow-xl shadow-indigo-300/50 transform hover:scale-[1.02] disabled:bg-gray-400"
                disabled={product.stock === 0}
              >
                <IoCart className="text-xl" />
                Add to Cart
              </button>

              {/* Buy Now Button */}
              <button
                className="flex items-center justify-center gap-2 border-2 border-indigo-700 text-indigo-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-indigo-50 transition transform hover:scale-[1.02] disabled:border-gray-400 disabled:text-gray-400"
                disabled={product.stock === 0}
              >
                <IoFlash className="text-xl" />
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
