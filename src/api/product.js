import request from '../utils/request'

export function getProductList(params) {
  return request({
    url: '/product/list',
    method: 'GET',
    params
  })
}

export function getProductDetail(id) {
  return request({
    url: `/product/${id}`,
    method: 'GET'
  })
}

export function createProduct(data) {
  return request({
    url: '/product',
    method: 'POST',
    data
  })
}

export function getSeckillList() {
  return request({
    url: '/product/seckill/list',
    method: 'GET'
  })
}

export function getSeckillDetail(id) {
  return request({
    url: `/product/seckill/${id}`,
    method: 'GET'
  })
}

export function createSeckillProduct(data) {
  return request({
    url: '/product/seckill',
    method: 'POST',
    data
  })
}