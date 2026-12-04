import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LogoutBtn } from "../Index";
import Logo from "../Logo";

const Header = () => {
  const authstatus = useSelector((state) => state.authSlice.status);

  const navigate = useNavigate();

  const navitems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authstatus,
    },
    {
      name: "SignUp",
      slug: "/signup",
      active: !authstatus,
    },
    {
      name: "AddPost",
      slug: "/addpost",
      active: authstatus,
    },
    {
      name: "AllPost",
      slug: "/allpost",
      active: authstatus,
    },
  ];

  return (
    <>
      <header className="py-3 shadow bg-gray-500">
        <nav className="flex">
          <div className="mr-4">
            <Link to="/">
              <Logo width="70px" />
            </Link>
          </div>

          <ul className="flex ml-auto">
            {navitems.map((elem) =>
              elem.active ? (
                <li key={elem.name}>
                  <button
                    onClick={() => navigate(elem.slug)}
                    className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  >
                    {elem.name}
                  </button>
                </li>
              ) : null,
            )}

            {authstatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
