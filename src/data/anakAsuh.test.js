import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatTanggal, hitungUsia, buatIdAnak } from './anakAsuh'

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-07'))
})

afterEach(() => {
  vi.useRealTimers()
})

describe('formatTanggal', () => {
  it('mengubah tanggal ISO jadi format Indonesia', () => {
    // Arrange
    const tanggal = '2024-03-07'

    // Act
    const hasil = formatTanggal(tanggal)

    // Assert
    expect(hasil).toBe('7 Maret 2024')
  })

  it('mengembalikan "-" saat tanggal kosong', () => {
    // Arrange
    const tanggal = ''

    // Act
    const hasil = formatTanggal(tanggal)

    // Assert
    expect(hasil).toBe('-')
  })

  it('tidak melempar error untuk input tidak valid', () => {
    // Arrange
    const tanggal = 'bukan-tanggal'

    // Act & Assert
    expect(() => formatTanggal(tanggal)).not.toThrow()
  })

  it('menangani tanggal ISO datetime dari API', () => {
    // Arrange
    const tanggal = '2025-09-09T00:00:00.000Z'

    // Act
    const hasil = formatTanggal(tanggal)

    // Assert
    expect(hasil).toBe('9 September 2025')
  })
})

describe('hitungUsia', () => {
  it('menghitung usia dari tanggal lahir', () => {
    // Arrange
    const tanggalLahir = '2010-05-01'

    // Act
    const hasil = hitungUsia(tanggalLahir)

    // Assert
    expect(hasil).toBe('16 Tahun')
  })

  it('mengembalikan string kosong saat tanggal lahir kosong', () => {
    // Arrange
    const tanggalLahir = ''

    // Act
    const hasil = hitungUsia(tanggalLahir)

    // Assert
    expect(hasil).toBe('')
  })

  it('mengembalikan string kosong untuk tanggal lahir di masa depan', () => {
    // Arrange
    const tanggalMasaDepan = '2030-01-01'

    // Act
    const hasil = hitungUsia(tanggalMasaDepan)

    // Assert
    expect(hasil).toBe('')
  })
})

describe('buatIdAnak', () => {
  it('membuat id pertama untuk daftar kosong', () => {
    // Arrange
    const daftar = []

    // Act
    const hasil = buatIdAnak(daftar)

    // Assert
    expect(hasil).toBe('AA-2026-001')
  })

  it('melanjutkan nomor dari id terbesar', () => {
    // Arrange
    const daftar = [{ id: 'AA-2026-003' }, { id: 'AA-2026-007' }]

    // Act
    const hasil = buatIdAnak(daftar)

    // Assert
    expect(hasil).toBe('AA-2026-008')
  })

  it('mengabaikan id rusak dan tetap mulai dari 001', () => {
    // Arrange
    const daftarRusak = [{ id: 'abc' }, { id: null }]

    // Act
    const hasil = buatIdAnak(daftarRusak)

    // Assert
    expect(hasil).toBe('AA-2026-001')
  })
})
