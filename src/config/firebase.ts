import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore'

/**
 * Configuración de Firebase.
 * Los valores se leen del archivo .env (ver .env.example).
 * NO escribas las credenciales directamente aquí.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const looksConfigured = Object.values(firebaseConfig).every(
  (v) => typeof v === 'string' && v.length > 0 && !v.includes('PEGA_AQUI'),
)

/** true = la app usa el almacenamiento local de demostración */
export const IS_DEMO = import.meta.env.VITE_DEMO_MODE === 'true' || !looksConfigured

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null

if (!IS_DEMO) {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  // Caché local persistente: funciona sin internet y sincroniza al reconectar.
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  })
}

export function requireFirebase() {
  if (!auth || !db) throw new Error('Firebase no está configurado.')
  return { auth, db }
}
