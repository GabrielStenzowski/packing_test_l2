# Packing Service

API em NestJS que calcula as caixas ideais para pedidos de produtos, baseada nas dimensões de cada produto.

## Features

- Empacotamento automático de pedidos em caixas disponíveis
- Endpoints separados para criar pedidos (POST) e listar pedidos (GET)
- Arquitetura seguindo princípios SOLID e Clean Architecture
- Swagger integrado para documentação da API
- Docker e Docker Compose prontos para rodar o serviço


## Endpoints

- **POST /packing/pack-orders**  
  Empacota os pedidos enviados no corpo da requisição.

- **GET /packing/orders**  
  Retorna todos os pedidos empacotados.

## Exemplo de POST

```json
{
  "orders": [
    {
      "orderId": "order-1",
      "products": [
        { "id": "p1", "name": "Game A", "altura": 10, "largura": 20, "comprimento": 30 },
        { "id": "p2", "name": "Game B", "altura": 15, "largura": 25, "comprimento": 35 }
      ]
    }
  ]
}
