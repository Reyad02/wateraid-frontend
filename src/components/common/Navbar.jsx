import { NavLink } from "react-router";
import nav_img from "../../assets/save-water.png";

const Navbar = () => {
  return (
    <div className=" text-black bg-white">
      <div className=" flex max-w-7xl mx-auto items-center py-4 ">
        <div className="w-2/3 flex items-center">
          <img src={nav_img} alt="Logo" className="w-10 inline-block mr-2" />
          <span className="font-bold text-2xl">Rainwater Convention</span>
        </div>
        <div className="flex justify-between w-1/3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : ""
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/faq"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : ""
            }
          >
            FAQ
          </NavLink>
          <NavLink
            to="/registration"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : ""
            }
          >
            Registration
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : ""
            }
          >
            Admin
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
