<template>
  <q-page class="q-pa-md">
    <div class="text-h6 q-mb-md">Solicitar Visita</div>
    
    <q-card class="q-pa-md">
      <q-form @submit="onSubmit" class="q-gutter-md">
        
        <q-input
          filled
          v-model="pdv"
          label="Número de Recarga PDV"
          type="number"
          :rules="[val => val && val.length > 0 || 'Ingrese número PDV']"
        />

        <q-input
          filled
          v-model="contacto"
          label="Número de Contacto"
          type="number"
          hint="Diferente al de PDV"
          :rules="[val => val && val.length > 0 || 'Ingrese número de contacto']"
        />

        <q-select
          filled
          v-model="departamento"
          :options="departamentos"
          label="Departamento"
          :rules="[val => val && val.length > 0 || 'Seleccione departamento']"
        />

        <q-input
          filled
          v-model="municipio"
          label="Municipio"
          :rules="[val => val && val.length > 0 || 'Ingrese municipio']"
        />

        <div class="row items-center justify-between q-mt-sm box-geo q-pa-sm bg-grey-2 rounded-borders">
          <div class="col">
            <div class="text-subtitle2">Georreferencia</div>
            <div class="text-caption text-grey-8">
              {{ location ? `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}` : 'No capturada' }}
            </div>
          </div>
          <div class="col-auto">
             <q-btn round color="primary" icon="my_location" @click="capturarUbicacion" :loading="loadingLocation" />
          </div>
        </div>

        <div class="q-mt-lg">
          <q-btn label="Enviar Solicitud" type="submit" color="primary" class="full-width" icon-right="send"/>
        </div>

      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const pdv = ref('')
const contacto = ref('')
const departamento = ref('')
const municipio = ref('')
const location = ref(null)
const loadingLocation = ref(false)

const departamentos = [
  'Ahuachapán', 'Cabañas', 'Chalatenango', 'Cuscatlán', 
  'La Libertad', 'La Paz', 'La Unión', 'Morazán', 
  'San Miguel', 'San Salvador', 'San Vicente', 'Santa Ana', 
  'Sonsonate', 'Usulután'
]

function capturarUbicacion() {
  if (!navigator.geolocation) {
    $q.notify({ type: 'negative', message: 'Geolocalización no soportada' })
    return
  }
  
  loadingLocation.value = true
  navigator.geolocation.getCurrentPosition(
    (position) => {
      location.value = position.coords
      loadingLocation.value = false
      $q.notify({ type: 'positive', message: 'Ubicación capturada' })
    },
    (error) => {
      loadingLocation.value = false
      $q.notify({ type: 'negative', message: 'Error capturando ubicación: ' + error.message })
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  )
}

function onSubmit() {
  // Simulación de envío
  $q.loading.show({ message: 'Enviando solicitud...' })
  
  setTimeout(() => {
    $q.loading.hide()
    $q.notify({ type: 'positive', icon: 'check_circle', message: 'Solicitud enviada con éxito' })
    // Reset form
    pdv.value = ''
    contacto.value = ''
    departamento.value = ''
    municipio.value = ''
    location.value = null
  }, 1500)
}
</script>

<style scoped>
.box-geo {
  border: 1px dashed #bdbdbd;
}
</style>
