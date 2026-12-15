export default defineNuxtConfig({
  // css: ['@/assets/css/main.css'],
  compatibilityDate: '2025-09-28',
  modules: [],
  runtimeConfig: {
    public: {
      projectId: 'kmof6iu8',
      dataset: 'production',
      shopifyBasketUrl: '',
      shopifyBlueCheckoutUrl: '',
      shopifyBlackCheckoutUrl: '',
      shopifyBeigeCheckoutUrl: '',
      shopifyCuff01CheckoutUrl: '',
      shopifyCuff02CheckoutUrl: '',
    },
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/node_modules/**', '**/.git/**'],
      },
    },
  },
})
