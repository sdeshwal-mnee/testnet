# frontend/Dockerfile
# Use a Node.js base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
# and install dependencies. This is a common practice to leverage Docker's cache.
COPY package.json ./

# Install npm dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Expose the port that the React app runs on
EXPOSE 3000

# Command to start the application in development mode
CMD ["npm", "start"]
