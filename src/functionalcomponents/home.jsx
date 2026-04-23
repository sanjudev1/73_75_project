import { useState } from "react"
import { MobileNav, MobileNavHeader, MobileNavMenu, MobileNavToggle, Navbar, NavbarButton, NavbarLogo, NavBody, NavItems } from "../acerternityui/customnavbar"
import CustomCorousel from "../components/customCorousels"
import CustomHeader from "../components/customNavbar"
import TimerApp from "../components/timerApp"
import Getproducts from "./fetchRecipes"



function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Products", link: "#" },
    { name: "Contact", link: "#" },
  ];

  return (
    <>
      <Navbar>

        {/* Desktop */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <NavbarButton>Login</NavbarButton>
        </NavBody>

        {/* Mobile */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isOpen}>
            {navItems.map((item, idx) => (
              <a key={idx} href={item.link}>
                {item.name}
              </a>
            ))}
          </MobileNavMenu>
        </MobileNav>

      </Navbar>

      {/* Your existing content */}
      <CustomCorousel />

      <Getproducts />
    </>
  );
}

export default Home;