export default function Stars({ rating }) {
  return (
    <span style={{ color: "#f5a623", fontSize: 11 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}