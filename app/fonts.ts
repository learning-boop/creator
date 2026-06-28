import localFont from "next/font/local";

// PP Neue Montreal — drop your .woff2 files into public/fonts/
// Expected files:
//   public/fonts/montreal-regular.woff2      (weight 400)
//   public/fonts/montreal-medium.woff2       (weight 500)
//   public/fonts/montreal-bold.woff2         (weight 700)
//
// File names may differ depending on your download — update the `path` values below to match.

export const montreal = localFont({
  src: [
    {
      path: "../public/fonts/montreal-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/montreal-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/montreal-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-montreal",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});
