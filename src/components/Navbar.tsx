const Navbar = () => {
  return (
    // Header

    <div className="flex-1">
      {" "}
      {/* Flex container */}
      <div className="max-w-full mx-auto flex justify-between items-center py-4 px-4">
        <div className="flex items-center space-x-2 md:hidden">
          {/* Icon */}
          <span className="text-2xl text-purple-600">🛒</span>
          {/* Title */}
          <a
            href="/"
            className="text-2xl font-bold text-gray-800 hover:text-purple-700 transition duration-150"
          >
            Hosso Store
          </a>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-lg mx-4">
          {/* Search Icon */}
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Profile */}
          <a
            href="#"
            className="text-gray-600 hover:text-purple-600 transition duration-150 relative"
          >
            {/* User Icon */}
            <span className="text-xl">👤</span>
          </a>

          {/* Cart */}

          {/* Filter */}
          {/* Note: This button is redundant now as the sidebar button handles mobile filter */}
          <button className="md:hidden text-gray-600 hover:text-purple-600 transition duration-150">
            {/* Settings Icon */}
            <span className="text-xl">⚙️</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
