import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div>
      <nav style={{padding:12, display:"flex", flexWrap: "wrap", gap:16, borderBottom:"1px solid #eee", alignItems: 'center' }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <main style={{padding:24}}>
        <Outlet />
      </main>
    </div>
  );
}
