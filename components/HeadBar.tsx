import Link from "next/link";

export default function HeadBar() {
  return (
    <header className="flex items-center justify-between py-5 px-20">
      <div className="">
        <h1 className="font-bold">کانون هموند</h1>
        <p className="text-xs font-light text-gray-500">کانون همیاری و نیکوکاری</p>
      </div>
      <div>
        <ul className="flex items-center text-sm p-1 justify-center gap-5 bg-white rounded-full">
          <li className="bg-primary py-3 px-6 rounded-full text-white shadow-xl shadow-primary/40">
            خانه
          </li>
          <li className="py-3 px-6 rounded-full hover:bg-primary/10 duration-200">
            برنامه ها
          </li>
          <li className="py-3 px-6 rounded-full hover:bg-primary/10 duration-200">
            کمپین ها
          </li>
          <li className="py-3 px-6 rounded-full hover:bg-primary/10 duration-200">
            درباره ما
          </li>
          <li className="py-3 px-6 rounded-full hover:bg-primary/10 duration-200">
            تماس با ما
          </li>
        </ul>
      </div>
      <div>
        <Link
          href={"/donate"}
          className="bg-primary text-white rounded-full text-sm py-3 px-5 shadow-xl shadow-primary/50"
        >
          شروع حمایت
        </Link>
      </div>
    </header>
  );
}
