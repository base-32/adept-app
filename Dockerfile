FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install dependencies only when needed
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Expose port 3000
EXPOSE 3000

# Set environment to development by default
ENV NODE_ENV=development

# Start Next.js in development mode
CMD ["npm", "run", "dev"]
