import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export async function submitFlag(challenge, flag) {
  const response = await axios.post(`${API_URL}/submit`, {
    challenge,
    flag,
  })

  return response.data
}
