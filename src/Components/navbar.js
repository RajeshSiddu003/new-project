import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <Link to="/"> Home</Link>
      <Link to="/pageOne"> page 1</Link>
      <Link to="/pageTwo"> page 2</Link>
    </>
  );
};