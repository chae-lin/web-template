export default defineNuxtConfig({
  extends: ["./layers/common", "./layers/templates", "./layers/theme"],
  compatibilityDate: "2024-10-01",
  modules: ["@vueuse/nuxt"],
  experimental: {
    payloadExtraction: false,
  },
  typescript: {
    // [test] 타입 체크 비활성화
    typeCheck: false,
    strict: true,
  },
  nitro: {
    prerender: { routes: [] },
  },
  // [test] Nuxt가 pages 스캔하도록 명시
  pages: true,
});
