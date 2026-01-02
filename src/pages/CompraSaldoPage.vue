<template>
  <q-page class="q-pa-md">
    <div class="text-h6 q-mb-md">Compra de Saldo</div>
    <q-card>
      <q-tabs v-model="tab" dense class="text-grey" active-color="primary" indicator-color="primary" align="justify" narrow-indicator>
        <q-tab name="nueva" label="Nueva Compra" />
        <q-tab name="historial" label="Historial (30d)" />
        <q-tab name="ganancia" label="Ganancia" />
      </q-tabs>

      <q-separator />

      <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="nueva">
          <q-form @submit="onSubmit" ref="formRef">
            <q-input 
              filled 
              v-model.number="monto" 
              label="Monto Compra" 
              type="number" 
              prefix="$" 
              :rules="[
                val => val !== null && val !== '' || 'Ingrese un monto',
                val => val >= 1 && val <= 100 || 'El monto debe ser entre $1.00 y $100.00'
              ]" 
            />
            <q-btn label="Registrar Compra" type="submit" color="primary" class="full-width q-mt-md" />
          </q-form>
        </q-tab-panel>

        <q-tab-panel name="historial">
          <q-list bordered separator>
            <q-item v-for="compra in store.historialCompras30" :key="compra.id">
              <q-item-section>
                <q-item-label>${{ compra.monto.toFixed(2) }}</q-item-label>
                <q-item-label caption>{{ new Date(compra.fecha).toLocaleString() }}</q-item-label>
              </q-item-section>
            </q-item>
             <q-item v-if="store.historialCompras30.length === 0">
              <q-item-section class="text-center text-grey">Sin compras en los últimos 30 días</q-item-section>
            </q-item>
          </q-list>
        </q-tab-panel>

        <q-tab-panel name="ganancia">
          <div class="text-center q-pa-lg">
            <div class="text-subtitle1">Ganancia Mensual Estimada (5%)</div>
            <div class="text-h3 text-green q-my-md">${{ store.gananciaMensual.toFixed(2) }}</div>
            <div class="text-caption text-grey">Basado en compras de los últimos 30 días</div>
          </div>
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
const store = useAppStore()
const $q = useQuasar()
const formRef = ref(null)

async function onSubmit() {
  const success = await formRef.value.validate()
  if (success) {
    store.addCompra(monto.value)
    
    $q.notify({ color: 'positive', message: 'Compra registrada' })

    // Reset fields and validation state
    monto.value = ''
    formRef.value.resetValidation()
  }
}
</script>
