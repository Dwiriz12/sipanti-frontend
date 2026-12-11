import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages/Login.css'
import { Users, Lock, Mail, ShieldCheck, Headphones, Eye, EyeOff } from 'lucide-react'
import { login } from '../services/authApi'

function LoginPengurus() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] =
    useState('')
  const [errors, setErrors] = useState({})
  const [pesanGagal, setPesanGagal] =
    useState('')
  const [mengirim, setMengirim] =
    useState(false)
  const [lihatPassword, setLihatPassword] =
    useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!email.trim()) {
      newErrors.email = 'Email wajib diisi'
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Format email tidak valid'
    }

    if (!password.trim()) {
      newErrors.password = 'Password wajib diisi'
    }

    setErrors(newErrors)
    setPesanGagal('')

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setMengirim(true)

    try {
      await login(email.trim(), password)
      navigate('/dashboard')
    } catch (error) {
      setPesanGagal(error.message)
    } finally {
      setMengirim(false)
    }
  }

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-help">
          <Headphones size={16} />
          <span>Butuh bantuan?</span>
          <a href="#kontak">Hubungi
            Kami</a>
        </div>

        <div className="login-card">

          <div className="login-header">

            <div className="login-logo">
              <img

                src="/images/logo-panti.webp"
                alt="Logo Panti Asuhan Amal Mulia Qurani"
              />
            </div>

            <div className="login-heading">
              <h1>Selamat Datang
                Kembali</h1>

              <p>
                Silakan login untuk
                melanjutkan
                <br />
                ke sistem pengelolaan
                panti.
              </p>
            </div>

          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            <div className="form-group">
              <label htmlFor="email">
                Email atau Username
              </label>

              <div
                className={`input-wrapper ${errors.email ?
                  'input-error-wrapper' : ''}`}>
                <div
                  className="input-icon">
                  <Mail size={18} />
                </div>

                <input
                  type="text"
                  id="email"
                  placeholder="Masukkan email atau username Anda"
                  value={email}
                  onChange={(e) => {

                    setEmail(e.target.value)

                    if (errors.email) {
                      setErrors({
                        ...errors,
                        email: ''
                      })
                    }
                  }}
                />
              </div>

              {errors.email && (
                <span
                  className="input-error">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password
              </label>

              <div
                className="input-wrapper">
                <div
                  className="input-icon">
                  <Lock size={18} />
                </div>

                <input
                  type={lihatPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Masukkan password Anda"
                  value={password}
                  onChange={(e) => {

                    setPassword(e.target.value)

                    if (errors.password) {
                      setErrors({
                        ...errors,
                        password: ''
                      })
                    }
                  }}
                />

                <button
                  type="button"
                  className="password-eye"
                  onClick={() => setLihatPassword(!lihatPassword)}
                  aria-label={
                    lihatPassword
                      ? 'Sembunyikan password'
                      : 'Tampilkan password'
                  }
                >
                  {lihatPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {errors.password && (
                <span
                  className="input-error">
                  {errors.password}
                </span>
              )}
            </div>


            <div className="login-options">

              <label
                className="remember-me">
                <input type="checkbox" />
                <span>Ingat saya</span>
              </label>

              <a href="#lupa-password">
                Lupa Password?
              </a>

            </div>


            {pesanGagal && (
              <div className="login-alert">
                {pesanGagal}
              </div>
            )}


            <button
              type="submit"
              className="login-submit"
              disabled={mengirim}
            >
              <Users size={18} />
              <span>{mengirim ?
                'Memproses...' : 'Login'}</span>
            </button>

          </form>


          <div className="security-info">
            <div className="security-icon">
              <ShieldCheck size={17} />
            </div>

            <div>
              <strong>Login Aman</strong>
              <p>
                Data login hanya dapat
                diakses oleh
                pengurus yang memiliki
                izin.
              </p>
            </div>
          </div>


          <div className="login-footer">
            <a href="/">
              Kembali ke Homepage
            </a>
          </div>

        </div>


        <p className="login-copy">
          © 2026 Panti Asuhan Amal Mulia
          Qurani. Semua hak dilindungi.
        </p>

      </div>

    </div>
  )
}

export default LoginPengurus