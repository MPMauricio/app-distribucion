import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/login' },
      { path: 'login', component: () => import('../pages/LoginPage.vue') },
      { path: 'dashboard', component: () => import('../pages/DashboardPage.vue') },
      { path: 'venta-saldo', component: () => import('../pages/VentaSaldoPage.vue') },
      { path: 'compra-saldo', component: () => import('../pages/CompraSaldoPage.vue') },
      { path: 'activacion-sim', component: () => import('../pages/ActivacionSimPage.vue') },
      { path: 'solicitud-visita', component: () => import('../pages/SolicitudVisitaPage.vue') },
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
