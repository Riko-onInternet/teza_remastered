/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
"use client";

import "./style.css";

import Link from "next/link";
import { Glass } from "@/components/glass";

import { Menu, X } from "lucide-react";

import {
  Discord,
  Instagram,
  TikTok,
  Twitch,
  XTwitter,
  Youtube,
  Ita,
  Gb,
} from "@/svg";

import { useState } from "react";

const social = [
  { href: "#", icon: <Discord fill="currentColor" /> },
  { href: "#", icon: <Instagram fill="currentColor" /> },
  { href: "#", icon: <TikTok fill="currentColor" /> },
  { href: "#", icon: <Twitch fill="currentColor" /> },
  { href: "#", icon: <XTwitter fill="currentColor" /> },
  { href: "#", icon: <Youtube fill="currentColor" /> },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "Sponsor", href: "/sponsor" },
  { name: "Shop", href: "/shop" },
  { name: "Team Roster", href: "/team" },
  { name: "About Us", href: "/about" },
  { name: "Join us", href: "/join" },
];

export function Header() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  const toggleSideMenu = () => {
    setIsSideMenuOpen(!isSideMenuOpen);
  };

  /* const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  }; */

  return (
    // Position header
    <>
      <div className="max-w-[1400px] w-full fixed z-30 left-[50%] -translate-x-1/2">
        {/* Header content */}
        <div className="m-4 flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/"
            onTouchEnd={(e) => e.currentTarget.blur()}
          >
            <Glass
              className="h-20 rounded-full flex items-center justify-center !text-white !text-base"
              classNameContent="!px-4"
            >
              <img src="/img/logo.png" alt="logo" className="w-3xl" />
            </Glass>
          </Link>

          {/* Navigation */}
          <Glass
            className="h-20 rounded-full !hidden xl:!flex items-center justify-center !text-white"
            classNameContent="!p-0"
          >
            <ul className="flex items-center justify-center gap-1 px-4 py-[9.6px]">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="!p-4 hover:text-red-500 transition-colors duration-300 ease-in-out"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Glass>

          <div className="flex items-center justify-end gap-4 xl:gap-0">
            {/* Social */}
            <Glass
              className="h-20 rounded-full !hidden sm:!flex items-center justify-center !text-white"
              classNameContent="!px-4"
            >
              {social.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="size-7 hover:text-red-500 transition-colors duration-300 ease-in-out"
                >
                  {item.icon}
                </Link>
              ))}
            </Glass>

            {/* Bottone Menu */}
            <button
              onClick={toggleSideMenu}
              onTouchEnd={(e) => e.currentTarget.blur()}
            >
              <Glass
                className="h-20 rounded-full flex xl:hidden items-center justify-center !text-white"
                classNameContent="!px-4"
              >
                <Menu className="size-6" />
              </Glass>
            </button>
          </div>
        </div>
      </div>

      {/* Menu laterale */}
      <div
        className={`fixed top-4 w-fit z-50 transform transition-transform duration-300 ease-in-out ${
          isSideMenuOpen ? "translate-x-0 right-4" : "translate-x-full right-0"
        }`}
      >
        <div className="h-full w-fit">
          <Glass
            className="rounded-xl !text-white"
            classNameContent="!p-2 flex !flex-col"
          >
            {/* Header del menu con bottone chiudi */}
            <button
              onClick={toggleSideMenu}
              className="hover:text-red-500 transition-colors duration-300 flex items-center justify-center gap-2 ml-auto"
            >
              <Glass classNameContent="!p-0">
                <X className="size-6" />
              </Glass>
            </button>

            {/* Navigazione */}
            <nav className="my-4">
              <ul className="flex flex-col items-center w-full gap-4">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Glass className="!h-10 w-full" classNameContent="!w-full">
                      <Link
                        href={item.href}
                        className="block py-3 px-4"
                        onClick={() => setIsSideMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </Glass>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social links */}
            <div className="mt-4 block sm:hidden">
              <h3 className="text-sm font-semibold mb-4 text-gray-300">
                Seguici su
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {social.map((item, index) => (
                  <Glass key={index} classNameContent="!p-0">
                    <Link
                      href={item.href}
                      className="flex items-center justify-center rounded-lg hover:text-red-500 hover:bg-white/10 transition-all duration-300 ease-in-out"
                    >
                      <div className="size-6">{item.icon}</div>
                    </Link>
                  </Glass>
                ))}
              </div>
            </div>
          </Glass>
        </div>
      </div>

      {/* Overlay per chiudere il menu */}
      {isSideMenuOpen && (
        <div
          className="fixed inset-0 w-full h-full bg-black/50 transition-opacity duration-300 ease-in-out z-40"
          onClick={toggleSideMenu}
        />
      )}
    </>
  );
}
