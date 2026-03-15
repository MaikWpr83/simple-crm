import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyDSR1GzxfoOmVET-y5ZEy2kWe8B-1BEB3s',
        authDomain: 'simplecrm-9128b.firebaseapp.com',
        projectId: 'simplecrm-9128b',
        storageBucket: 'simplecrm-9128b.firebasestorage.app',
        messagingSenderId: '384498140224',
        appId: '1:384498140224:web:d6d693f6860dab90898ba5',
      }),
    ),
    provideFirestore(() => getFirestore()),
  ],
};
