import Header from "./Header";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      <main className="page-container">{children}</main>
    </>
  );
}

export default Layout;
