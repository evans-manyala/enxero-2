"use client";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
export function Logo() {
  const { theme } = useTheme();
  return (
    <Link href="/" className="text-lg font-bold">
      <Image
        src={`/images/${
          theme === "dark"
            ? "logo-detailed-light.svg"
            : "logo-detailed-dark.svg"
        }`}
        alt="Logo"
        width={100}
        height={100}
        className="mx-auto"
      />
    </Link>
  );
}
