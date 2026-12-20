import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro: {
    preset: "vercel",
    noExternals: ["tslib", "@supabase/supabase-js", "@supabase/functions-js"],
    externals: {
      inline: ["tslib", "@supabase/supabase-js", "@supabase/functions-js"],
    },
  },
  vite: {
    ssr: {
      noExternal: ["tslib", "@supabase/supabase-js", "@supabase/functions-js"],
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
  },
});
 
