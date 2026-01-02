<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card class="q-pa-md shadow-2 my_card" bordered>
      <q-card-section class="text-center">
        <div class="text-h5 text-primary text-weight-bold">App Distribución</div>
        <div class="text-subtitle2">Ingreso al Sistema</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input filled v-model="username" label="Usuario" hint="Usuario: admin" lazy-rules :rules="[ val => val && val.length > 0 || 'Ingrese usuario']"/>
          <q-input filled type="password" v-model="password" label="Contraseña" hint="Contraseña: 1234" lazy-rules :rules="[ val => val && val.length > 0 || 'Ingrese contraseña']"/>
          
          <div>
            <q-btn label="Ingresar" type="submit" color="primary" class="full-width"/>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { useQuasar } from 'quasar'

const username = ref('')
const password = ref('')
const store = useAppStore()
const router = useRouter()
const $q = useQuasar()

function onSubmit() {
  if (store.login(username.value, password.value)) {
    router.push('/dashboard')
    $q.notify({ color: 'green-4', message: 'Bienvenido' })
  } else {
    $q.notify({ color: 'red-5', message: 'Credenciales inválidas' })
  }
}
</script>

<style scoped>
.my_card {
  width: 100%;
  max-width: 400px;
}
</style>
