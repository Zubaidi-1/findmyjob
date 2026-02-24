"use client";
import { createClient } from "@/util/client";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function NavBar() {
  // * sign out function
  const handleClick = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert("Something wrong happend, please try again");
    }
    redirect("/login");
  };
  return (
    <nav className="w-full  h-12 flex justify-around items-center bg-[#bbd1ea] text-[#04080f] text-sm">
      <div className="flex gap-4">
        <Link href={"/"}>الأعلانات</Link>
        <Link href={"/"}>طلباتي</Link>
      </div>
      <div>
        <button onClick={handleClick}>تسجيل خروج</button>
      </div>
    </nav>
  );
}
