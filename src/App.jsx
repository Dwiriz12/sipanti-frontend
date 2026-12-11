import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Login from './pages/Login'
import { ToastProvider } from './components/ToastProvider'
import ProtectedRoute from './components/ProtectedRoute'
import { pantauAuth, sudahLogin } from './services/auth'
import {
  ambilDaftarAnak,
  tambahAnak as tambahAnakApi,
  ubahAnak as ubahAnakApi,
  hapusAnak as hapusAnakApi,
} from './services/anakAsuhApi'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const DataAnak = lazy(() => import('./pages/DataAnak'))
const DetailAnak = lazy(() => import('./pages/DetailAnak'))
const TambahAnak = lazy(() => import('./pages/TambahAnak'))
const EditAnak = lazy(() => import('./pages/EditAnak'))

function App() {
  const [daftarAnak, setDaftarAnak] = useState([])
  const [memuat, setMemuat] = useState(sudahLogin())
  const [pesanError, setPesanError] = useState('')
  const [percobaan, setPercobaan] = useState(0)

  useEffect(() => {
    return pantauAuth(() => {
      setDaftarAnak([])
      setPesanError('')

      if (sudahLogin()) {
        setMemuat(true)
        setPercobaan((sebelumnya) => sebelumnya + 1)
      } else {
        setMemuat(false)
      }
    })
  }, [])

  useEffect(() => {
    let dibatalkan = false

    if (!sudahLogin()) {
      return
    }

    ambilDaftarAnak()
      .then((data) => {
        if (dibatalkan) return
        setDaftarAnak(data)
      })
      .catch((error) => {
        if (dibatalkan) return
        setPesanError(error.message)
      })
      .finally(() => {
        if (dibatalkan) return
        setMemuat(false)
      })

    return () => {
      dibatalkan = true
    }
  }, [percobaan])

  function muatUlang() {
    setMemuat(true)
    setPesanError('')
    setPercobaan((sebelumnya) => sebelumnya + 1)
  }

  async function tambahAnak(data) {
    try {
      const anakBaru = await tambahAnakApi(data)
      setDaftarAnak((sebelumnya) => [anakBaru,
        ...sebelumnya])
    } catch (error) {
      alert(error.message)
    }
  }

  async function updateAnak(id, data) {
    try {
      const hasil = await ubahAnakApi(id, data)
      setDaftarAnak((sebelumnya) =>
        sebelumnya.map((anak) => (anak.id === id ? hasil :
          anak))
      )
    } catch (error) {
      alert(error.message)
    }
  }

  async function hapusAnak(id) {
    try {
      await hapusAnakApi(id)
      setDaftarAnak((sebelumnya) =>
        sebelumnya.filter((anak) => anak.id !== id)
      )
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<p style={{ padding: 24 }}>Memuat halaman…</p>}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/data-anak"
              element={
                <ProtectedRoute>
                  <DataAnak
                    daftarAnak={daftarAnak}
                    onHapus={hapusAnak}
                    memuat={memuat}
                    pesanError={pesanError}
                    onMuatUlang={muatUlang}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/data-anak/:id"
              element={
                <ProtectedRoute>
                  <DetailAnak
                    daftarAnak={daftarAnak}
                    memuat={memuat}
                    pesanError={pesanError}
                    onMuatUlang={muatUlang}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tambah-anak"
              element={
                <ProtectedRoute>
                  <TambahAnak onTambah={tambahAnak} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-anak/:id"
              element={
                <ProtectedRoute>
                  <EditAnak
                    daftarAnak={daftarAnak}
                    onUpdate={updateAnak}
                    memuat={memuat}
                    pesanError={pesanError}
                    onMuatUlang={muatUlang}
                  />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </ToastProvider>
    </BrowserRouter>
  )
}

export default App
