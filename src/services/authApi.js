import { simpanToken } from './auth'

const URL_LOGIN =
    'http://localhost:3000/auth/login'

function ambilPesan(data, bawaan) {
    if (!data || !data.message) {
        return bawaan
    }

    if (Array.isArray(data.message)) {
        return data.message.join(', ')
    }

    return data.message
}

export async function login(email,
    password) {
    const respon = await fetch(URL_LOGIN, {
        method: 'POST',
        headers: {
            'Content-Type':
                'application/json'
        },
        body: JSON.stringify({
            email, password
        }),
    })

    if (respon.status === 429) {
        throw new Error(
            'Terlalu banyak percobaan login. Tunggu satu menit lalu coba lagi.',
        )
    }

    if (!respon.ok) {
        let pesan = 'Email atau password salah.'

        try {
            pesan = ambilPesan(await
                respon.json(), pesan)
        } catch {
            pesan = 'Gagal menghubungi server.'
        }

        throw new Error(pesan)
    }

    const data = await respon.json()
    simpanToken(data.accessToken)

    return data.user
}