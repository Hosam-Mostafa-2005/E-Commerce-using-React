import { Link } from "react-router-dom";

interface BookCardProps {
  id: number | string;
  title: string;
  price: number;
  image: string;
}

const BookCard: React.FC<BookCardProps> = ({ id, title, image, price }) => {
  return (
    <div className="rounded-xl shadow-lg overflow-hidden bg-white hover:shadow-2xl transition-all duration-300">
      <Link to={`/product/${id}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-40 sm:h-48 object-cover"
        />
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-orange-100">
          <h2 className="text-خق-700 font-semibold text-lg truncate">
            {title}
          </h2>
          <p className="text-indigo-500 font-medium mt-1">${price}</p>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;
