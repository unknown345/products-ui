import { request } from '../../../shared/api/httpClient.js'

export async function listProducts(signal) {
  const response = await request('/api/v1/products', { method: 'GET', signal })
  return response.products
}

export function createProduct(product) {
  return request('/api/v1/products', {
    method: 'POST',
    body: product,
  })
}
