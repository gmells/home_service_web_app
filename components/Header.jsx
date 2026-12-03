"use client";
import { Button } from "@/components/ui/button";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

const Header = () => {
  const { data } = useSession();

  return (
    <div className="p-5 shadow-sm flex justify-between">
      <div className="flex items-center gap-8 ">
        <Link href={"/"}>
          {" "}
          <Image src="/logo.svg" alt="logo" width={180} height={100} />
        </Link>
        <div className="md:flex items-center gap-6 hidden">
          <Link
            href={"/"}
            className="hover:scale-105 hover:text-primary
                cursor-pointer"
          >
            Home
          </Link>
          <h2 className="hover:scale-105 hover:text-primary cursor-pointer">
            Services
          </h2>
          <h2 className="hover:scale-105 hover:text-primary cursor-pointer">
            About Us
          </h2>
        </div>
      </div>
      <div>
        {data?.user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {data.user.image ? (
                <Image
                  src={data.user.image}
                  alt="User"
                  width={40}
                  height={40}
                  className="rounded-full cursor-pointer"
                />
              ) : (
                <button className="w-10 h-10 rounded-full bg-primary text-white font-bold">
                  {(data.user.name || data.user.email || "?")[0].toUpperCase()}
                </button>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href={"/mybooking"}>My Booking</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => signOut()}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button onClick={() => signIn("descope")}>Login / Sign Up</Button>
        )}
      </div>
    </div>
  );
};

export default Header;
