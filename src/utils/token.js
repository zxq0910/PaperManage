// 封装和token相关的操作

function setToken(token) {
  localStorage.setItem('token_jike', token)
}

function getToken() {
  return localStorage.getItem('token_jike')
}

function removeToken() {
  localStorage.removeItem('token_jike')
}

export {
  setToken,
  getToken,
  removeToken
}
