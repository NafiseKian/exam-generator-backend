FROM node:18

# Set the working directory
WORKDIR /src

# Copy only the package.json and package-lock.json first to leverage Docker caching
COPY package*.json ./

# Install dependencies, including TypeScript
RUN npm install

# Install TypeScript globally for use in build scripts
RUN npm install -g typescript

# Copy the rest of the application
COPY . .

# Build the TypeScript project
RUN npm run build
RUN mkdir -p dist/config && cp src/config/config.json dist/config/
# Add wait-for-it script to ensure MySQL is ready before the app starts
ADD https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh /usr/local/bin/wait-for-it
RUN chmod +x /usr/local/bin/wait-for-it

# Expose the application port
EXPOSE 9100

# Start the application after waiting for MySQL to be ready
CMD ["wait-for-it", "mysql:3306", "--", "node", "dist/app.js"]
