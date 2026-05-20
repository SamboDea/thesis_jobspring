export const env = {
  // Base URL for backend API (Spring Boot)
  // Must use NEXT_PUBLIC_ to be accessible in browser
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',

  // Current environment (development / production)
  NODE_ENV: process.env.NODE_ENV || 'development',
};