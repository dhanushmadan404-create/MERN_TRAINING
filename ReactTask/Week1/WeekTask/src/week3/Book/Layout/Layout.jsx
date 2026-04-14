import { Outlet } from "react-router-dom";
import Nav from "../Components/Nav";

function Layout() {
  return (
    <>
      <Nav /><br/><br/>
      <h1>Book App</h1>
      <Outlet />
    </>
  );
}

export default Layout;