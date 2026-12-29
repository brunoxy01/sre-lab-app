FROM node:24-alpine
WORKDIR /app
COPY coffee/package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY --chown=node:node coffee/ ./
USER node
ENV HOST=0.0.0.0 PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s CMD node -e "fetch('http://127.0.0.1:8080/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.mjs"]
