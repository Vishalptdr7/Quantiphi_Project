import express from 'express';
import { products } from '../src/mock/products.js';
import { CATEGORIES } from '../src/constants/categories.js';

const app = express();
const port = process.env.API_PORT || 5174;

app.use(express.json());
app.use((request, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok', service: 'marketlane-products' });
});

app.get('/api/products', (request, response) => {
  response.json({
    count: products.length,
    products,
  });
});

app.get('/api/categories', (request, response) => {
  response.json({
    count: CATEGORIES.length,
    categories: CATEGORIES,
  });
});

app.listen(port, () => {
  console.log(`Mock product API running at http://localhost:${port}/api`);
});
