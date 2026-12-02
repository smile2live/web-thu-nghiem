import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PoraRu — Đã đến lúc học tiếng Nga",
    short_name: "PoraRu",
    description:
      "PoraRu — Ứng dụng tự học tiếng Nga tương tác với 33 chữ cái Cyrillic, phát âm ru-RU và trắc nghiệm nhanh, hỗ trợ học ngoại tuyến (Offline).",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f8fafc",
    theme_color: "#4f46e5",
    lang: "vi",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
