import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { release, siteUrl } from "./app/config/site.ts";
import { defineConfig } from "vite";

export default defineConfig({
  define: {
    "process.env.MEZ_BUILD": JSON.stringify(release ? "release" : "draft"),
    __SITE_ORIGIN__: JSON.stringify(siteUrl),
  },
  plugins: [tailwindcss(), reactRouter()],
  server: {
    fs: {
      // Custom rules replace Vite's defaults, so keep its sensitive-file list.
      deny: [
        ".env", ".env.*", "*.{crt,pem,key,p12,pfx,cer,der}", ".npmrc", ".yarnrc.yml",
        "**/.git/**", "**/.claude/**", "**/Documents/**", "**/references/**",
        "**/MEZ_Photos/**", "Minimalist White MG Logo with MEZ Group.png",
      ],
    },
  },
});
