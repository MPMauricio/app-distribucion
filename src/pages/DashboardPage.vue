<template>
  <q-page class="q-pa-md">
    <div class="text-h5 q-mb-md">Bienvenido, {{ store.user?.name }}</div>
    
    <div class="row q-col-gutter-md">
      <div class="col-6 col-md-3" v-for="menu in menuItems" :key="menu.title">
        <q-card class="my-card text-center cursor-pointer" v-ripple @click="$router.push(menu.route)">
          <q-card-section>
            <q-icon :name="menu.icon" size="3em" :color="menu.color" />
            <div class="text-subtitle1 q-mt-sm">{{ menu.title }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useAppStore } from '../stores/appStore'

const store = useAppStore()

const menuItems = [
  { title: 'Venta de Saldo', icon: 'attach_money', color: 'green', route: '/venta-saldo' },
  { title: 'Activación SIM', icon: 'sim_card', color: 'orange', route: '/activacion-sim' },
  { title: 'Compra de Saldo', icon: 'shopping_cart', color: 'blue', route: '/compra-saldo' },
  { title: 'Solicitar Visita', icon: 'directions_car', color: 'purple', route: '/solicitud-visita' },
]
</script>

<style scoped>
.my-card:hover {
  background: #f5f5f5;
}
</style>
