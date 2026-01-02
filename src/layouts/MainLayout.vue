<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>App Distribución</q-toolbar-title>
        <q-btn flat round dense icon="logout" v-if="store.user" @click="handleLogout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>Menu</q-item-label>
        
        <q-item clickable v-ripple to="/dashboard" v-if="store.user">
          <q-item-section avatar><q-icon name="dashboard" /></q-item-section>
          <q-item-section>Dashboard</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/venta-saldo" v-if="store.user">
          <q-item-section avatar><q-icon name="attach_money" /></q-item-section>
          <q-item-section>Venta de Saldo</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/compra-saldo" v-if="store.user">
          <q-item-section avatar><q-icon name="shopping_cart" /></q-item-section>
          <q-item-section>Compra de Saldo</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/activacion-sim" v-if="store.user">
          <q-item-section avatar><q-icon name="sim_card" /></q-item-section>
          <q-item-section>Activación SIM</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/login" v-if="!store.user">
          <q-item-section avatar><q-icon name="login" /></q-item-section>
          <q-item-section>Login</q-item-section>
        </q-item>

      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'

const leftDrawerOpen = ref(false)
const store = useAppStore()
const router = useRouter()

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function handleLogout() {
  store.logout()
  router.push('/login')
}
</script>
