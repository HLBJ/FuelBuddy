<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/tabs/settings" />
        </ion-buttons>
        <ion-title>Sources &amp; disclaimer</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding sources">
      <div class="fb-card disclaimer" role="note">
        <h2>Not a government app</h2>
        <p>{{ GOVERNMENT_DISCLAIMER }}</p>
        <p>
          FuelBuddy copies publicly available information from the official sources below so you can use it offline.
          Always check the official source before relying on it.
        </p>
      </div>

      <h2>Official sources</h2>
      <ion-list lines="full">
        <ion-item v-for="s in officialSources" :key="s.key" button detail @click="open(s.url)">
          <ion-label class="ion-text-wrap">
            <h3>{{ s.topic }}</h3>
            <p><strong>{{ s.publisher }}</strong></p>
            <p class="url">{{ s.url }}</p>
            <p>{{ s.note }}</p>
          </ion-label>
        </ion-item>
      </ion-list>

      <p class="fb-muted small">
        Official consumption figures for vehicles come from the manufacturers' published specifications, not from a
        government body.
      </p>
      <p v-if="error" class="fb-muted small">{{ error }}</p>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import {
  IonBackButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar,
} from '@ionic/vue'
import { GOVERNMENT_DISCLAIMER, officialSources } from '../config/sources.js'
import { openExternalNavigation } from '../services/geoService.js'

const error = ref('')

async function open(url) {
  error.value = ''
  try {
    await openExternalNavigation(url)
  } catch {
    error.value = `Couldn't open the browser. The address is ${url}`
  }
}
</script>

<style scoped>
.sources h2 { font-size: 1.1rem; margin: 20px 0 8px; }
.disclaimer h2 { margin-top: 0; }
.url { word-break: break-all; color: var(--ion-color-primary); }
.small { font-size: 0.85rem; margin-top: 16px; }
</style>
