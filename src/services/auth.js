import api from './api'

function makeToken(user){
  // mocked JWT: base64 payload
  const payload = { id: user.id, email: user.email, role: user.role || 'user', exp: Date.now() + 1000*60*60*24 }
  return btoa(JSON.stringify(payload))
}

export async function register(user){
  const res = await api.post('/users', user)
  const token = makeToken(res.data)
  return { user: res.data, token }
}

export async function login({email, password}){
  const res = await api.get('/users', { params: { email, password } })
  const users = res.data
  if(users.length === 0) throw new Error('Invalid credentials')
  const user = users[0]
  const token = makeToken(user)
  return { user, token }
}

export function decodeToken(token){
  try{
    return JSON.parse(atob(token))
  }catch(e){return null}
}

export default { register, login, decodeToken }
