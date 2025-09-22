# 1. Usar imagem oficial do Node
FROM node:20-alpine

# 2. Diretório de trabalho
WORKDIR /usr/src/app

# 3. Copiar package.json e package-lock.json
COPY package*.json ./

# 4. Instalar dependências
RUN npm install --frozen-lockfile

# 5. Copiar todo o código
COPY . .

# 6. Build do TypeScript
RUN npm run build

# 7. Expor porta
EXPOSE 3000

# 8. Comando para rodar a aplicação
CMD ["node", "dist/main.js"]
