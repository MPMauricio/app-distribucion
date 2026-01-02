<template>
  <q-page class="q-pa-md">
    <div class="text-h6 q-mb-md">Venta de Saldo</div>
    <q-card>
      <q-tabs v-model="tab" dense class="text-grey" active-color="primary" indicator-color="primary" align="justify" narrow-indicator>
        <q-tab name="nueva" label="Nueva Venta" />
        <q-tab name="historial" label="Historial" />
        <q-tab name="ultima" label="Última Transacción" />
      </q-tabs>

      <q-separator />

      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="nueva">
          <q-form @submit="onSubmit" ref="formRef" class="q-gutter-md">
            <q-input 
              filled 
              v-model="numeroCliente" 
              label="Número de Cliente" 
              type="tel"
              mask="########"
              hint="Ej: 71197119"
              :rules="[
                val => val && val.length === 8 || 'Ingrese un número válido de 8 dígitos'
              ]" 
            />

            <q-input 
              filled 
              v-model.number="monto" 
              label="Monto" 
              type="number" 
              prefix="$" 
              :rules="[
                val => val !== null && val !== '' || 'Ingrese un monto',
                val => val >= 1 && val <= 100 || 'El monto debe ser entre $1.00 y $100.00'
              ]" 
            />
            <q-btn label="Registrar Venta" type="submit" color="primary" class="full-width" />
          </q-form>
        </q-tab-panel>

        <q-tab-panel name="historial">
          <q-list bordered separator>
            <q-item v-for="venta in store.ventas.slice().reverse()" :key="venta.id">
              <q-item-section>
                <q-item-label>${{ venta.monto.toFixed(2) }}</q-item-label>
                <q-item-label caption>{{ new Date(venta.fecha).toLocaleString() }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item v-if="store.ventas.length === 0">
              <q-item-section class="text-center text-grey">Sin ventas registradas</q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>

        <q-tab-panel name="ultima">
          <div v-if="store.ultimaVenta" class="text-center q-pa-lg">
            <div class="text-h4 text-primary">${{ store.ultimaVenta.monto.toFixed(2) }}</div>
            <div class="text-subtitle1">{{ new Date(store.ultimaVenta.fecha).toLocaleString() }}</div>
            <div class="text-caption q-mt-sm">ID: {{ store.ultimaVenta.id }}</div>
          </div>
          <div v-else class="text-center text-grey">No hay transacciones recientes</div>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import { useQuasar } from 'quasar'

const tab = ref('nueva')
const monto = ref('')
const numeroCliente = ref('')
const store = useAppStore()
const $q = useQuasar()
const formRef = ref(null)

async function onSubmit() {
  const success = await formRef.value.validate()
  if (success) {
    store.addVenta(monto.value) // Podrías querer pasar numeroCliente en el futuro al store
    
    $q.notify({ 
      color: 'positive', 
      icon: 'check_circle',
      message: `Venta de $${parseFloat(monto.value).toFixed(2)} realizada con éxito`
    })

    // Reset fields
    monto.value = ''
    numeroCliente.value = ''
    
    // Reset validation state specifically
    formRef.value.resetValidation()
  }
}
</script>
