FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm i --omit=dev
COPY . .
EXPOSE 3002
ENV NOTES_URL=http://service-a:3001/api/notes
CMD ["npm","start"]
