import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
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
