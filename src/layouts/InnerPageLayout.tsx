import { Link, NavLink, Outlet } from "react-router";

import Footer from "../components/Footer";
import SectionsContainer from "../components/SectionsContainer";
import { cn } from "../lib/utils";
import Photo from "../assets/images/profile-photo.png?width=80&format=webp";

const HeaderLink = (props: React.ComponentProps<typeof NavLink>) => (
  <NavLink
    {...props}
    className={({ isActive }) =>
      cn(
        "uppercase",
        isActive
          ? "text-green-500 font-bold"
          : "text-stone-300 hover:underline hover:text-green-400",
      )
    }
  />
);

export default function InnerPageLayout() {
  return (
    <>
      <header className="bg-stone-800">
        <div
          className={cn(
            "flex flex-col md:flex-row",
            "items-center justify-between gap-4 px-4 py-10 mx-auto max-w-7xl",
          )}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={Photo}
              alt="Sadiq Salau"
              className="size-10 rounded-full"
            />
            <span className="text-green-300 text-xl font-fredoka-one">
              Sadiq Salau
            </span>
          </Link>

          <div className="flex flex-wrap justify-center gap-4">
            {/* Navigation Links */}
            <HeaderLink to="/about">About</HeaderLink>
            <HeaderLink to="/projects">Projects</HeaderLink>
            <HeaderLink to="/contact">Contact</HeaderLink>
          </div>
        </div>
      </header>
      <SectionsContainer>
        <Outlet />
      </SectionsContainer>
      <Footer />
    </>
  );
}
