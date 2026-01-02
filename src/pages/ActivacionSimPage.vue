<template>
  <q-page class="q-pa-md">
    <div class="text-h6 q-mb-md">Activación de SIM</div>

    <q-stepper v-model="step" vertical color="primary" animated>
      <q-step :name="1" title="Seleccione Tipo de SIM" icon="settings" :done="step > 1">
        <div class="row q-gutter-sm justify-center">
          <q-btn push color="primary" label="SP (Smartphone)" @click="selectType('SP')" />
          <q-btn push color="secondary" label="SIM Smartchips" @click="selectType('Smartchips')" />
          <q-btn push color="accent" label="SIM Normal" @click="selectType('Normal')" />
        </div>
      </q-step>

      <q-step :name="2" title="Datos del Cliente" icon="person" :done="step > 2">
        <q-form @submit="onSubmit" class="q-gutter-md">
          <div class="text-subtitle2 text-grey">Tipo Seleccionado: {{ form.tipo }}</div>
          
          <q-input filled v-model="form.cda" label="CDA (Máx 9 números)" mask="#########" :rules="[val => val.length > 0 || 'Requerido']" />
          
          <div class="row q-col-gutter-sm">
            <div class="col-6"><q-input filled v-model="form.nombre1" label="Primer Nombre" :rules="[val => !!val || 'Requerido']" /></div>
            <div class="col-6"><q-input filled v-model="form.nombre2" label="Segundo Nombre" /></div>
          </div>

          <div class="row q-col-gutter-sm">
            <div class="col-6"><q-input filled v-model="form.apellido1" label="Primer Apellido" :rules="[val => !!val || 'Requerido']" /></div>
            <div class="col-6"><q-input filled v-model="form.apellido2" label="Segundo Apellido" /></div>
          </div>

          <q-input filled v-model="form.dui" label="DUI" mask="######## #" fill-mask hint="Formato: 00000000 0" :rules="[val => val.length === 10 || 'DUI incompleto']" />

          <q-stepper-navigation>
            <q-btn color="primary" label="Activar" type="submit" />
            <q-btn flat @click="step = 1" color="primary" label="Atrás" class="q-ml-sm" />
          </q-stepper-navigation>
        </q-form>
      </q-step>
    </q-stepper>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useQuasar } from 'quasar'

const step = ref(1)
const $q = useQuasar()

const form = reactive({
  tipo: '',
  cda: '',
  nombre1: '',
  nombre2: '',
  apellido1: '',
  apellido2: '',
  dui: ''
})

function selectType(type) {
  form.tipo = type
  step.value = 2
}

function onSubmit() {
  $q.loading.show({ message: 'Activando SIM...' })
  setTimeout(() => {
    $q.loading.hide()
    $q.notify({ type: 'positive', message: 'SIM Activada exitosamente' })
    step.value = 1
    // Reset form
    Object.keys(form).forEach(k => form[k] = '')
  }, 1500)
}
</script>
