import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "کانون همیاری و نیکوکاری هموند",
    short_name: "هموند",
    description: "همراهی با برنامه‌ها و خدمات کانون هموند",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f7f7f2",
    theme_color: "#17633b",
    lang: "fa",
    dir: "rtl",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
    categories: ["lifestyle", "social"],
    shortcuts: [
      { name: "حساب کاربری", short_name: "پروفایل", url: "/dashboard/profile", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] },
      { name: "حمایت", short_name: "حمایت", url: "/dashboard/donate", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] },
    ],
  };
}
