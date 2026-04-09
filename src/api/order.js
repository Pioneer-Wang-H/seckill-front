import request from '../utils/request'

export function createOrder(data) {
  return request({
    url: '/order/create',
    method: 'POST',
    data
  })
}

export function getOrderDetail(id) {
  return request({
    url: `/order/${id}`,
    method: 'GET'
  })
}

export function getOrderList(params) {
  return request({
    url: '/order/list',
    method: 'GET',
    params
  })
}

export function cancelOrder(id) {
  return request({
    url: `/order/cancel/${id}`,
    method: 'POST'
  })
}