import React from "react";
import "./Header.sass";

import Logo from "../Logo";
import SignInBtn from "../SignInBtn";

const Header = () => (
  <header className="header">
    <SignInBtn />
    <Logo />
  </header>
);
export default Header;
