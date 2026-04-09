# Use Node.js version 20 as the base
FROM node:20-alpine

# Set the directory inside the container
WORKDIR /usr/src/app

# Copy the dependency lists first for faster building
COPY package*.json ./

# Install the necessary tools
RUN npm install

# Copy all your code (including apps and libs)
COPY . .

# Build the project
RUN npm run build