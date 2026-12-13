
/** @type {import('next').NextConfig} */
const nextConfig = {
  // The in-browser TTS engine (Piper/Emscripten) mentions Node's fs/path in code paths that
  // never run in the browser. Point them at an empty module so the client bundle builds.
  turbopack: {
    resolveAlias: {
      fs: { browser: "./lib/empty-module.cjs" },
      path: { browser: "./lib/empty-module.cjs" },
    },
  },
  async redirects() {
    return [
      // Legacy /tools/:slug URLs ko new slug URLs par redirect karo
      {
        source: "/tools/:slug*",
        destination: "/:slug*",
        permanent: true,
      },
      // Old blog URL that 404s: send it to the Password Generator tool
      {
        source: "/blog/password-gen",
        destination: "/password-gen",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;



































// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   async redirects() {
//     return [
//       // 🔥 Specific PDF tool redirects (priority high)
//       {
//         source: "/tools/image-to-pdf",
//         destination: "/image-to-pdf",
//         permanent: true,
//       },
//       {
//         source: "/tools/pdf-to-jpg",
//         destination: "/pdf-to-jpg",
//         permanent: true,
//       },
//       {
//         source: "/tools/compress-pdf",
//         destination: "/compress-pdf",
//         permanent: true,
//       },

//       // {
//       //   source: "/tools/text-to-pdf",
//       //   destination: "/text-to-pdf",
//       //   permanent: true,
//       // },

//       // ⚠️ Generic fallback (LAST mein hona chahiye)
//       {
//         source: "/tools/:slug*",
//         destination: "/:slug*",
//         permanent: true,
//       },
//     ];
//   },
// };

// export default nextConfig;






























// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   async redirects() {
//     return [
//       // agar pehle /tools/slug routes thay aur ab /slug pe shift kar diya:
//       { source: "/tools/:slug*", destination: "/:slug*", permanent: true },
//     ];
//   },
// };

// export default nextConfig;

















// // /** @type {import('next').NextConfig} */
// // const nextConfig = {
// //   async rewrites() {
// //     return [

// //       {
// //       source: "/api/converted/:path*",
// //       destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/converted/:path*`,
// //     },
// //       {
// //         source: "/convert/:path*",
// //         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/convert/:path*`,
// //       },

// //       {
// //         source: "/api/:path((?!convert).*)",
// //         destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/:path*`,
// //       },

// //     ];
// //   },

// //   async redirects() {
// //     return [
// //       { source: "/tools/:slug*", destination: "/:slug*", permanent: true },
// //     ];
// //   },
// // };

// // export default nextConfig;

