import { useEffect, useState, useMemo } from "react";
import { useFilter } from "./FilterContext";
import { TbTallymark3 } from "react-icons/tb";
import BookCard from "./BookCard";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineLoading } from "react-icons/ai";

const MainContent = () => {
  const { searchQuery, selectedCategory, maxPrice, minPrice, keyword } =
    useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [dropDownOpen, setDropDownOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const itemsPerPage = 12;

  useEffect(() => {
    setCurrentPage(1);
  }, [keyword]);

  useEffect(() => {
    const load = async () => {
      setLoading(true); // بدء التحميل
      try {
        const skip = (currentPage - 1) * itemsPerPage;
        let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${skip}`;
        if (keyword) {
          url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
            keyword
          )}&limit=${itemsPerPage}&skip=${skip}`;
        }

        const res = await fetch(url);
        const json = await res.json();
        setProducts(Array.isArray(json.products) ? json.products : []);
        setTotalProducts(Number.isFinite(json.total) ? json.total : 0);
      } catch (e) {
        console.error("fetch error:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentPage, keyword]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory)
      list = list.filter((p) => p.category === selectedCategory);
    if (minPrice !== undefined && !Number.isNaN(minPrice))
      list = list.filter((p) => p.price >= minPrice);
    if (maxPrice !== undefined && !Number.isNaN(maxPrice))
      list = list.filter((p) => p.price <= maxPrice);
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }

    switch (filter) {
      case "expensive":
        return [...list].sort((a, b) => b.price - a.price);
      case "cheap":
        return [...list].sort((a, b) => a.price - b.price);
      case "popular":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [products, selectedCategory, minPrice, maxPrice, searchQuery, filter]);

  const totalPages = Math.max(1, Math.ceil(totalProducts / itemsPerPage));

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) setCurrentPage(page);
  };

  const paginationButtons = () => {
    const buttons: number[] = [];
    const windowSize = 2;
    let startPage = Math.max(1, currentPage - windowSize);
    let endPage = Math.min(totalPages, currentPage + windowSize);

    while (
      endPage - startPage < windowSize * 2 &&
      (startPage > 1 || endPage < totalPages)
    ) {
      if (startPage > 1) startPage--;
      else if (endPage < totalPages) endPage++;
      else break;
    }

    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }
    return buttons;
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section className="flex-1 min-h-screen bg-white p-6 rounded-l-3xl">
      {/* Header + Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-4 sm:mb-0 flex items-center gap-2">
          🛍️ Explore Products
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
            {filteredProducts.length} Results
          </span>
        </h2>

        <div className="relative">
          <button
            onClick={() => setDropDownOpen(!dropDownOpen)}
            className="border-2 border-indigo-400 bg-indigo-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-[1.02]"
          >
            <TbTallymark3 size={22} className="text-white" />
            <span className="capitalize font-bold">
              {filter === "all" ? "Sort" : filter}
            </span>
          </button>
          <AnimatePresence>
            {" "}
            {dropDownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
                className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl w-44 overflow-hidden z-20"
              >
                {["all", "cheap", "expensive", "popular"].map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFilter(f);
                      setDropDownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 capitalize font-medium transition 
                      ${
                        filter === f
                          ? "bg-indigo-100 text-indigo-700 font-bold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    {f === "all" ? "Default" : f}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-indigo-500">
          <AiOutlineLoading className="animate-spin text-5xl mb-4" />
          <p className="text-lg font-semibold">Loading Products...</p>
        </div>
      ) : filteredProducts.length === 0 && !keyword ? (
        <div className="text-center py-20 text-gray-500">
          <h3 className="text-xl font-semibold">No Products Found</h3>
          <p>Please check your connection or try another category.</p>
        </div>
      ) : filteredProducts.length === 0 && keyword ? (
        <div className="text-center py-20 text-gray-500">
          <h3 className="text-xl font-semibold">No results for "{keyword}"</h3>
          <p>Try clearing the keyword filter.</p>
        </div>
      ) : (
        // Products Grid
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              }}
              whileTap={{ scale: 0.98 }}
              className="rounded-xl shadow-lg bg-white overflow-hidden cursor-pointer border border-gray-100"
            >
              <BookCard
                id={product.id}
                title={product.title}
                image={product.thumbnail}
                price={product.price}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="mt-12 flex flex-col items-center">
          <div className="flex gap-3 mb-3">
            {/* Previous Button */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-5 py-2 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600 font-medium hover:bg-indigo-100 disabled:opacity-50 transition shadow-sm"
            >
              Previous
            </button>
            {/* Next Button */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-5 py-2 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600 font-medium hover:bg-indigo-100 disabled:opacity-50 transition shadow-sm"
            >
              Next
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {paginationButtons().map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg border transition font-medium text-sm ${
                  page === currentPage
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105"
                    : "border-gray-200 text-indigo-600 bg-white hover:bg-indigo-50"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Page {currentPage} of {totalPages}
          </p>
        </div>
      )}
    </section>
  );
};

export default MainContent;
