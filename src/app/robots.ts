import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/cart",
          "/checkout/",
          "/orders/",
          "/dashboard",
          "/profile/",
          "/login",
          "/register",
          "/payment",
          "/wishlist",
        ],
      },
    ],
    sitemap: "https://www.theurbancasual.com/sitemap.xml",
  };
}
