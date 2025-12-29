import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/menu">Menu</Link> |{" "}
      <Link href="/orders">Orders</Link>
    </nav>
  );
}