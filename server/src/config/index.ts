import 'dotenv/config'

export const config = {
  port: parseInt(process.env.PORT || '5000'),
  host: process.env.HOST || '0.0.0.0',
  
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/citysphere',
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'citysphere-dev-secret-change-in-production-32chars!',
    expiresIn: '7d',
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
  },

  cors: {
    origins: (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:3000').split(','),
  },

  rateLimit: {
    max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
    timeWindow: process.env.RATE_LIMIT_WINDOW || '1 minute',
  },
}
