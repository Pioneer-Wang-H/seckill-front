import request from '../utils/request'

export function initStock(productId, totalStock) {
  return request({
    url: '/stock/init',
    method: 'POST',
    params: { productId, totalStock }
  })
}

export function getStock(productId) {
  return request({
    url: `/stock/${productId}`,
    method: 'GET'
  })
}

export function decreaseStock(productId, quantity) {
  return request({
    url: '/stock/decrease',
    method: 'POST',
    params: { productId, quantity }
  })
}

export function rollbackStock(productId, quantity) {
  return request({
    url: '/stock/rollback',
    method: 'POST',
    params: { productId, quantity }
  })
}

export function heatStock(productId) {
  return request({
    url: '/stock/heat',
    method: 'POST',
    params: { productId }
  })
}