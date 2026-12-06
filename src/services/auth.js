const KUNCI_TOKEN = 'sipanti_token'
const EVENT_AUTH = 'sipanti-auth'

function beritahu() {
    window.dispatchEvent(new
        Event(EVENT_AUTH))
}

export function simpanToken(token) {
    localStorage.setItem(KUNCI_TOKEN, token)
    beritahu()
}

export function ambilToken() {
    return localStorage.getItem(KUNCI_TOKEN)
}

export function hapusToken() {
    localStorage.removeItem(KUNCI_TOKEN)
    beritahu()
}

export function sudahLogin() {
    return Boolean(ambilToken())
}

export function pantauAuth(callback) {
    window.addEventListener(EVENT_AUTH,
        callback)
    return () =>
        window.removeEventListener(EVENT_AUTH,
            callback)
}