import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const Stars = ({ rating = 0 }) => {
  const numericRating = Number(rating) || 0;

  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {[...Array(5)].map((_, index) => {
        if (numericRating >= index + 1) {
          return <FaStar key={index} color="#f8b400" size={18} />;
        } else if (numericRating >= index + 0.5) {
          return <FaStarHalfAlt key={index} color="#f8b400" size={18} />;
        } else {
          return <FaRegStar key={index} color="#e4e5e9" size={18} />;
        }
      })}
    </div>
  );
};

export default Stars;