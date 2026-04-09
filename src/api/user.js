import request from '../utils/request'

export function register(data) {
  return request({
    url: '/user/register',
    method: 'POST',
    data
  })
}

export function login(data) {
  return request({
    url: '/user/login',
    method: 'POST',
    data
  })
}

export function getUserInfo() {
  return request({
    url: '/user/info',
    method: 'GET'
  })
}

export function getUserPoints() {
  return request({
    url: '/user/points',
    method: 'GET'
  })
}