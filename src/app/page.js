import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#04080f]">
      <main className="flex max-w-3xl flex-col items-center gap-4">
        <h1 className="text-3xl  text-[#dae3e5]">وظّفني</h1>
        <h3 className="text-[#bbd1ea]">احصل على وظائف جديدة يوميا</h3>
        <div className="flex gap-4">
          <button className="bg-[#507dbc] text-[#dae3e5] px-4 py-2 rounded">
            تصفح الوظائف
          </button>
          <Link
            href={"login"}
            className="border-2 border-[#507dbc] text-[#dae3e5] px-4 py-2 rounded"
          >
            اعمل حساب
          </Link>
        </div>
      </main>
    </div>
  );
}
