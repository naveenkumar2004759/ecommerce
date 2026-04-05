import Link from "next/link";


export default function Navbar() {
  const { count } = useCart();

  return (
    <nav className="nav">
      <h2>NovaMart</h2>

      <div>
        <Link href="/">Home</Link>
        <Link href="/cart">Cart ({count})</Link>
      </div>
    </nav>
  );
}