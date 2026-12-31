# MI MALETA · Escuela de Guerreros 2027

Checklist digital para que cada participante de **Escuela de Guerreros 2027** (Castillo del Rey Honduras) prepare y verifique su equipaje.

- Acceso con nombre y apellido, sin cuentas tradicionales.
- Identificador privado por dispositivo (Firebase Anonymous Auth) + **código personal EDG-XXXX-XXXX** para recuperar la maleta en otro celular.
- Progreso guardado automáticamente en **Firebase Firestore** (funciona sin internet y sincroniza al reconectar).
- **Panel de directores** protegido con Firebase Authentication: estadísticas, buscador, filtros, artículos pendientes y exportación a Excel (CSV).
- Reglas de seguridad: nadie puede ver ni modificar la maleta de otra persona.

Tecnologías: React 19 · Vite · TypeScript · Tailwind CSS 4 · Firebase Auth · Firestore · Lucide Icons.

---

## 1. Estructura del proyecto

```
mi-maleta-edg2027/
├── public/
│   ├── favicon.svg
│   ├── infografia-mi-maleta.jpg     ← infografía oficial (se ve desde el menú de la app)
│   └── _redirects                   ← para Netlify
├── src/
│   ├── config/firebase.ts           ← inicializa Firebase con las variables de .env
│   ├── data/checklist.ts            ← LISTADO OFICIAL de artículos por categoría
│   ├── types/index.ts
│   ├── lib/
│   │   ├── utils.ts                 ← validaciones, códigos, cálculo de progreso
│   │   └── csv.ts                   ← exportación a Excel (CSV)
│   ├── services/
│   │   ├── firebaseBackend.ts       ← lectura/escritura en Firestore y Auth
│   │   ├── demoBackend.ts           ← modo demo sin Firebase (solo pruebas)
│   │   ├── types.ts
│   │   └── index.ts                 ← elige Firebase o demo automáticamente
│   ├── context/
│   │   ├── ParticipantContext.tsx   ← estado del participante y autoguardado
│   │   └── ToastContext.tsx         ← notificaciones
│   ├── components/
│   │   ├── ui/                      ← Button, Modal, ConfirmDialog, ProgressBar, ProgressRing, Emblem…
│   │   ├── checklist/               ← CategoryCard, ChecklistItemRow, ProgressPanel, PendingSheet…
│   │   └── admin/                   ← StatCard, ParticipantsTable
│   ├── pages/
│   │   ├── WelcomePage.tsx          ← pantalla de inicio
│   │   ├── ChecklistPage.tsx        ← checklist personal
│   │   ├── NotFoundPage.tsx
│   │   └── admin/                   ← AdminPage (protección), AdminLoginPage, AdminDashboardPage
│   ├── App.tsx  ·  main.tsx  ·  index.css
├── firestore.rules                  ← REGLAS DE SEGURIDAD
├── firestore.indexes.json
├── firebase.json                    ← Firebase Hosting + reglas
├── .firebaserc.example
├── .env.example                     ← plantilla de credenciales
├── vercel.json
└── package.json
```

Rutas de la web:

| Ruta | Para quién |
|---|---|
| `/` | Inicio: escribir nombre o recuperar con código |
| `/mi-maleta` | Checklist personal del participante |
| `/admin` | Panel privado de directores |

---

## 2. Instalar y ejecutar en tu computadora

**Requisitos:** [Node.js 20 o superior](https://nodejs.org) (versión LTS).

```bash
# 1. Entra a la carpeta del proyecto
cd mi-maleta-edg2027

# 2. Instala las dependencias
npm install

# 3. Crea tu archivo de configuración
cp .env.example .env        # en Windows: copy .env.example .env

# 4. Inicia la app
npm run dev
```

Abre `http://localhost:5173`.

> **Modo demo:** si todavía no completaste el `.env`, la app arranca en *modo demo* (franja naranja arriba). Todo funciona, pero los datos se guardan solo en ese navegador. Sirve para ver el diseño y probar. En `/admin` puedes entrar con cualquier correo.

---

## 3. Configurar Firebase (paso a paso)

### 3.1 Crear el proyecto
1. Entra a <https://console.firebase.google.com> con una cuenta de Google del ministerio.
2. **Agregar proyecto** → nombre, por ejemplo `mi-maleta-edg2027` → puedes desactivar Google Analytics → **Crear**.

### 3.2 Registrar la app web y obtener las credenciales
1. En la página del proyecto, haz clic en el ícono **`</>` (Web)**.
2. Apodo: `MI MALETA` → **Registrar app** (no marques Hosting todavía).
3. Firebase te muestra un bloque `firebaseConfig`. Copia cada valor en tu `.env`:

| En firebaseConfig | En .env |
|---|---|
| `apiKey` | `VITE_FIREBASE_API_KEY` |
| `authDomain` | `VITE_FIREBASE_AUTH_DOMAIN` |
| `projectId` | `VITE_FIREBASE_PROJECT_ID` |
| `storageBucket` | `VITE_FIREBASE_STORAGE_BUCKET` |
| `messagingSenderId` | `VITE_FIREBASE_MESSAGING_SENDER_ID` |
| `appId` | `VITE_FIREBASE_APP_ID` |

Deja `VITE_DEMO_MODE=false`. Reinicia `npm run dev` después de editar `.env`.

### 3.3 Activar la autenticación
**Compilación → Authentication → Comenzar → Método de acceso** y habilita:
1. **Anónimo** → Habilitar → Guardar. *(Es el identificador privado de cada participante.)*
2. **Correo electrónico/contraseña** → Habilitar → Guardar. *(Solo para directores.)*

### 3.4 Crear la base de datos Firestore
1. **Compilación → Firestore Database → Crear base de datos**.
2. Ubicación: `nam5 (United States)` o la más cercana.
3. Elige **modo de producción** → Crear.

### 3.5 Publicar las reglas de seguridad
**Opción A – desde la consola:** Firestore → pestaña **Reglas** → borra lo que hay, pega todo el contenido del archivo `firestore.rules` → **Publicar**.

**Opción B – con la terminal:**
```bash
npm install -g firebase-tools
firebase login
cp .firebaserc.example .firebaserc     # y escribe tu projectId dentro
npm run deploy:rules
```

### 3.6 Crear las cuentas de directores

**Opción recomendada – con Google (sin contraseñas nuevas):**
1. En **Authentication → Método de acceso** debe estar habilitado **Google**.
2. El director abre `/admin` y toca **Entrar con Google**.
3. La primera vez la app le dice que todavía no tiene permisos y le muestra su **ID** (con botón para copiarlo).
4. En **Firestore → Datos**, crea (o abre) la colección `admins` y agrega un documento cuyo **ID sea ese código**, con un campo `name` (string). Listo: al volver a tocar **Entrar con Google**, entra al panel.

**Opción con correo y contraseña:**
1. **Authentication → Usuarios → Agregar usuario** → correo y contraseña del director → Agregar.
2. Copia el **UID** que aparece en la lista (columna "UID de usuario").
3. **Firestore → Iniciar colección** → ID de colección: `admins`.
4. ID del documento: **pega el UID**. Agrega un campo, por ejemplo `name` (string) = `Nombre del director`. Guardar.
5. Repite para cada director.

Solo las cuentas que tengan un documento en `admins/{UID}` pueden entrar a `/admin`. Si alguien inicia sesión con un correo que no está ahí, la app lo rechaza y las reglas tampoco le dejan leer datos.

### 3.7 Dominios autorizados
Cuando publiques la web, ve a **Authentication → Configuración → Dominios autorizados** y agrega tu dominio (por ejemplo `mimaleta-edg.netlify.app` o tu dominio propio). `localhost` y los dominios de Firebase Hosting ya vienen incluidos.

---

## 4. Publicar la web en internet

Primero genera la versión final:
```bash
npm run build
```
Esto crea la carpeta `dist/`.

### Opción 1 – Firebase Hosting (recomendada, mismo proyecto)
```bash
npm install -g firebase-tools      # si no lo instalaste antes
firebase login
cp .firebaserc.example .firebaserc # escribe tu projectId
npm run deploy                     # compila y publica web + reglas
```
Tu web quedará en `https://TU-PROJECT-ID.web.app`. Puedes conectar un dominio propio en **Hosting → Agregar dominio personalizado**.

### Opción 2 – Netlify
1. Sube el proyecto a GitHub (el `.env` NO se sube; ya está en `.gitignore`).
2. En <https://app.netlify.com> → **Add new site → Import from Git** → elige el repositorio.
3. Build command: `npm run build` · Publish directory: `dist`.
4. **Site settings → Environment variables**: agrega las 6 variables `VITE_FIREBASE_…` con sus valores.
5. Deploy. Agrega el dominio de Netlify en *Dominios autorizados* de Firebase (paso 3.7).

### Opción 3 – Vercel
Igual que Netlify: importa el repositorio en <https://vercel.com>, framework **Vite**, agrega las variables de entorno y publica. El archivo `vercel.json` ya resuelve las rutas.

---

## 5. Cómo funciona la identificación y la seguridad

- Al escribir su nombre, el participante recibe una **sesión anónima de Firebase**: un identificador privado (`uid`) que queda guardado en su navegador. No hay que crear cuenta.
- Cada maleta tiene un `participantId` único (UUID) y un **código personal** `EDG-XXXX-XXXX`. Dos personas con el mismo nombre tienen maletas distintas.
- **Sin duplicados accidentales:** un dispositivo tiene una sola maleta activa. Si alguien escribe otro nombre en un celular que ya tiene maleta, la app pregunta si es la misma persona o si quiere crear una maleta nueva.
- **Otro celular:** con *“¿Cambiaste de celular? Usa tu código”* la maleta se mueve al nuevo dispositivo. Las reglas solo permiten este cambio si se presenta el código correcto.
- **Reglas de Firestore (`firestore.rules`):**
  - Un participante solo lee y edita el documento cuyo `ownerUid` es su `uid`, y solo los campos de progreso.
  - Los códigos no se pueden listar; solo se consultan conociendo el código exacto.
  - Solo los directores (cuenta con correo + documento en `admins`) pueden ver todos los registros. Las sesiones anónimas nunca son administradoras.
  - Todo lo demás está bloqueado.

### Estructura en Firestore

```
participants/{participantId}
  participantId, fullName, normalizedName, accessCode, ownerUid,
  completedItems[], completedCount, totalItems, progress,
  createdAt, updatedAt

accessCodes/{EDG-XXXX-XXXX}  → { participantId, createdAt }
admins/{uid}                 → { name }
```

### Cálculo del progreso
El porcentaje cuenta los artículos necesarios de cada grupo (**46 para Alumnos, 48 para Líderes**). La sección **Logística** es opcional (según la infografía), así que se puede marcar pero no impide llegar al 100 %. Si quieres que cuente, en `src/data/checklist.ts` quita `optional: true` de esa categoría.

---

## 6. Personalizar

- **Lista de artículos:** `src/data/checklist.ts`. Puedes cambiar textos, pero **no cambies los `id`** (si no, se pierde el progreso guardado de ese artículo).
- **Logo:** el guerrero está en `public/logo-edg.webp`. Para cambiarlo, reemplaza ese archivo (PNG/WebP con fondo transparente).
- **Colores y tipografías:** `src/index.css` (bloque `@theme`).
- **Frase bíblica / organización:** constante `EVENT` en `src/data/checklist.ts`.

---

## 7. Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor local de desarrollo |
| `npm run build` | Compila para producción en `dist/` |
| `npm run preview` | Prueba localmente la versión compilada |
| `npm run deploy` | Compila y publica en Firebase Hosting + reglas |
| `npm run deploy:rules` | Publica solo las reglas de Firestore |

---

## 8. Problemas frecuentes

| Mensaje | Solución |
|---|---|
| Franja naranja "Modo demo" | Falta completar `.env` o `VITE_DEMO_MODE=true`. Revisa y reinicia `npm run dev`. |
| "El acceso anónimo no está activado" | Activa **Anónimo** en Authentication (paso 3.3). |
| "No tienes permiso…" | Publica las reglas de `firestore.rules` (paso 3.5). |
| "Esta cuenta no tiene permisos de director" | Falta el documento `admins/{UID}` (paso 3.6). |
| El inicio de sesión falla en la web publicada | Agrega el dominio en *Dominios autorizados* (paso 3.7). |

---

*“Llamados por amor a los escogidos para Salvación eterna.”* · Castillo del Rey Honduras
