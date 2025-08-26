"use client";

import React from "react";
import Logo from "./ui/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const link = (
    <>
      <li>
        <Link
          href="/"
          className={
            pathname === "/" ? "text-blue-500 font-bold" : "text-gray-700"
          }
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          href="/"
          className={
            pathname === "/about" ? "text-blue-500 font-bold" : "text-gray-700"
          }
        >
          About
        </Link>
      </li>
      <li>
        <Link
          href="/"
          className={
            pathname === "/services" ? "text-blue-500 font-bold" : "text-gray-700"
          }
        >
          Services
        </Link>
      </li>
      <li>
        <Link
          href="/"
          className={
            pathname === "/blog" ? "text-blue-500 font-bold" : "text-gray-700"
          }
        >
          Blog
        </Link>
      </li>
      <li>
        <Link
          href="/"
          className={
            pathname === "/contact" ? "text-blue-500 font-bold" : "text-gray-700"
          }
        >
          Contact
        </Link>
      </li>
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar w-[1200] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {link}
            </ul>
          </div>
          <Logo />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{link}</ul>
        </div>
        <div className="navbar-end">
          <a className="btn text-orange-400 border-orange-400">Appointment</a>
        </div>
      </div>
    </div>
  );
}
