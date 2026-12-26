import { ambilToken, hapusToken } from './auth'
// URL API dari env, gak hardcode lagi
import { API_URL } from '../lib/api'

const URL_DRAF_ANAK = `${API_URL}/ai/draft-anak`

export async function buatDrafAnakAi(teks) {
  const token = ambilToken()
  const respon = await fetch(URL_DRAF_ANAK, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify({ teks }),
  })

  if (respon.status === 401) {
    hapusToken()
    throw new Error('Sesi Anda sudah berakhir. Silakan login kembali.')
  }

  if (respon.status === 429) {
    throw new Error('Terlalu banyak permintaan AI. Tunggu sebentar lalu coba lagi.')
  }

  if (!respon.ok) {
    let pesan = 'Gagal menghubungi layanan AI (HTTP ' + respon.status + ').'

    try {
      const data = await respon.json()

      if (data && data.message) {
        pesan = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message
      }
    } catch {
      pesan = 'Gagal menghubungi layanan AI (HTTP ' + respon.status + ').'
    }

    throw new Error(pesan)
  }

  return respon.json()
}
