const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  NODE_ENV: import.meta.env.MODE,
  IS_PRODUCTION: import.meta.env.PROD,
  IS_DEVELOPMENT: import.meta.env.DEV,
}

export default ENV
