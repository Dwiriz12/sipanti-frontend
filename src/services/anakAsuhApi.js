import { ambilToken, hapusToken } from './auth'
// URL API dari env, gak hardcode lagi
import { API_URL } from '../lib/api'

const URL_ANAK_ASUH = `${API_URL}/anak-asuh`

function header(tambahan = {}) {
  const token = ambilToken()

  return {
    ...tambahan,
    ...(token ? { Authorization: 'Bearer ' + token } : {}),
  }
}

async function bacaJson(respon) {
  if (respon.status === 401) {
    hapusToken()
    throw new Error('Sesi Anda sudah berakhir. Silakan login kembali.')
  }

  if (respon.status === 429) {
    throw new Error('Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.')
  }

  if (!respon.ok) {
    let pesan = 'Gagal mengakses server (HTTP ' + respon.status + ').'

    try {
      const data = await respon.json()

      if (data && data.message) {
        pesan = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message
      }
    } catch {
      pesan = 'Gagal mengakses server (HTTP ' + respon.status + ').'
    }

    throw new Error(pesan)
  }

  return respon.json()
}

export async function ambilDaftarAnak() {
  const respon = await fetch(URL_ANAK_ASUH,
    { headers: header() })
  return bacaJson(respon)
}

export async function tambahAnak(data) {
  const respon = await fetch(URL_ANAK_ASUH,
    {
      method: 'POST',
      headers: header({
        'Content-Type':
          'application/json'
      }),
      body: JSON.stringify(rapikan(data)),
    })

  return bacaJson(respon)
}

export async function ubahAnak(id, data) {
  const respon = await
    fetch(`${URL_ANAK_ASUH}/${id}`, {
      method: 'PATCH',
      headers: header({
        'Content-Type':
          'application/json'
      }),
      body: JSON.stringify(rapikan(data)),
    })

  return bacaJson(respon)
}

export async function hapusAnak(id) {
  const respon = await
    fetch(`${URL_ANAK_ASUH}/${id}`, {
      method: 'DELETE',
      headers: header(),
    })

  return bacaJson(respon)
}

function rapikan(data) {
  const hasil = { ...data }

  delete hasil.usia
  delete hasil.foto

  Object.keys(hasil).forEach((kunci) => {
    if (hasil[kunci] === '' || hasil[kunci]
      === null) {
      delete hasil[kunci]
    }
  })

  return hasil
}