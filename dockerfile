# Use lightweight image
FROM node:22-alpine

WORKDIR /app

# Copy only dependency files first (for caching)
COPY package.json package-lock.json ./


RUN npm install

# Copy rest of the project
COPY . .

# Expose Vite dev port
EXPOSE 5173

# Run dev server
CMD ["npm", "run", "dev", "--", "--host"]
