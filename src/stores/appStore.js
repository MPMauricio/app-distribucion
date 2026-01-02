import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // Mock Data
  const user = ref(null)
  
  // Sales & Purchases
  const ventas = ref(JSON.parse(localStorage.getItem('ventas') || '[]'))
  const compras = ref(JSON.parse(localStorage.getItem('compras') || '[]'))

  // Actions
  function login(username, password) {
    const cleanUser = username?.trim().toLowerCase()
    const cleanPass = password?.trim()
    
    if (cleanUser === 'admin' && cleanPass === '1234') {
      user.value = { username, name: 'Usuario Genérico' }
      return true
    }
    return false
  }

  function logout() {
    user.value = null
  }

  function addVenta(monto) {
    ventas.value.push({
      id: Date.now(),
      monto: parseFloat(monto),
      fecha: new Date().toISOString()
    })
    localStorage.setItem('ventas', JSON.stringify(ventas.value))
  }

  function addCompra(monto) {
    compras.value.push({
      id: Date.now(),
      monto: parseFloat(monto),
      fecha: new Date().toISOString()
    })
    localStorage.setItem('compras', JSON.stringify(compras.value))
  }

  // Getters
  const ultimaVenta = computed(() => ventas.value.length ? ventas.value[ventas.value.length - 1] : null)
  const ultimaCompra = computed(() => compras.value.length ? compras.value[compras.value.length - 1] : null)

  const historialVentas30 = computed(() => {
    return ventas.value.filter(v => {
      const dias = (new Date() - new Date(v.fecha)) / (1000 * 60 * 60 * 24)
      return dias <= 30
    }).reverse()
  })

  const historialCompras30 = computed(() => {
    return compras.value.filter(c => {
      const dias = (new Date() - new Date(c.fecha)) / (1000 * 60 * 60 * 24)
      return dias <= 30
    }).reverse()
  })

  const gananciaMensual = computed(() => {
    const totalCompras30 = historialCompras30.value.reduce((sum, c) => sum + c.monto, 0)
    return totalCompras30 * 0.05
  })

  return {
    user,
    ventas,
    compras,
    login,
    logout,
    addVenta,
    addCompra,
    ultimaVenta,
    ultimaCompra,
    historialVentas30,
    historialCompras30,
    gananciaMensual
  }
})
