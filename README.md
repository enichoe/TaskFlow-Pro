# TaskFlow Pro 🚀

Una aplicación profesional de gestión de tareas tipo Notion, diseñada para organizar tu día de manera eficiente.

**⚡ Versión 100% Simplificada - Solo frontend con localStorage**

## ✨ Características

### 📋 Gestión de Tareas Completa
- **Crear, editar y eliminar tareas** con interfaz intuitiva
- **Organización por estados**: Por hacer, En progreso, Completadas
- **Prioridades**: Baja, Media, Alta, Urgente con colores distintivos
- **Categorías**: Trabajo, Personal, Salud, Aprendizaje, Otros
- **Fechas límite** con alertas de tareas vencidas
- **Horas programadas** - Asigna una hora específica a cada tarea
- **Almacenamiento local** - Todos los datos se guardan en localStorage

### 📅 Horario Diario Profesional
- **Vista de horario** de 6:00 AM a 10:00 PM
- **Tareas programadas** aparecen automáticamente en su hora
- **Notas personalizadas** para cada hora del día
- **Organización visual** de todo tu día en un solo lugar
- **Completar tareas directamente** desde el horario

### 📊 Estadísticas Avanzadas
- **Barra de progreso** de completitud en tiempo real
- **Estadísticas por categoría** con barras visuales
- **Estadísticas por prioridad** con colores distintivos
- **Resumen general** con métricas clave
- **Dashboard interactivo** con 3 secciones

### 🎨 Interfaz Profesional
- **Diseño minimal y moderno** inspirado en Notion
- **Tres pestañas principales**: Tareas, Horario, Estadísticas
- **Vistas múltiples**: Lista y Kanban (tablero)
- **Modo Dark/Light** para mayor comodidad
- **100% Responsive** - Funciona en móvil, tablet y escritorio
- **Animaciones suaves** y transiciones fluidas
- **Sticky header** que se mantiene al hacer scroll

### 🔍 Búsqueda y Filtrado
- Búsqueda en tiempo real por título y descripción
- Filtros por estado y categoría
- Estadísticas visuales en tarjetas con gradientes
- Alertas de tareas vencidas

### 💾 Almacenamiento 100% Local

**SIN BACKEND - Solo localStorage**

- ✅ **Solo localStorage** - No hay servidor, no hay API
- ✅ **Datos persistentes** en el navegador del usuario
- ✅ **Funciona completamente offline** - No necesita internet
- ✅ **Cero costos de infraestructura** - No hosting necesario
- ✅ **Instalación instantánea** - Copia, pega, listo

## 🛠️ Tecnología (SIMPLE)

- **Next.js 15** con App Router (solo frontend)
- **TypeScript** para tipado seguro
- **Tailwind CSS 4** con diseño atómico
- **shadcn/ui** - Componentes UI profesionales
- **next-themes** para modo dark/light
- **Lucide React** - Iconos modernos
- **LocalStorage API** - ÚNICO método de almacenamiento

## 📦 Instalación y Uso

### Requisitos Mínimos
- Node.js 18+ o Bun
- npm, yarn o bun
- Un navegador moderno (Chrome, Firefox, Safari, Edge)

### Pasos de instalación

1. **Copia los archivos a tu computadora**
2. **Abre la carpeta en Visual Studio Code**
3. **Instala dependencias**: `npm install` o `bun install`
4. **Ejecuta**: `npm run dev` o `bun run dev`
5. **Abre el navegador**: `http://localhost:3000`

## 🚀 Scripts Disponibles

```bash
bun run dev      # Inicia el servidor de desarrollo
bun run build    # Construye para producción
bun run start    # Inicia el servidor de producción
bun run lint     # Ejecuta ESLint
```

## 📁 Estructura del Proyecto

```
taskflow-pro/
├── src/
│   ├── app/
│   │   ├── globals.css        # Estilos globales con Tailwind
│   │   ├── layout.tsx         # Layout principal con ThemeProvider
│   │   └── page.tsx           # Aplicación principal (localStorage - solo frontend)
│   ├── components/
│   │   └── ui/               # Componentes shadcn/ui
│   ├── hooks/                # React hooks personalizados
│   └── lib/
│       └── utils.ts          # Utilidades
└── public/                  # Archivos estáticos
```

## 🎯 Uso de la Aplicación

### 📋 Pestaña de Tareas

#### Crear una Tarea
1. Haz clic en el botón "Nueva Tarea"
2. Completa el formulario:
   - **Título** (obligatorio)
   - **Descripción** (opcional)
   - **Prioridad** (Baja, Media, Alta, Urgente)
   - **Categoría** (Trabajo, Personal, Salud, Aprendizaje, Otros)
   - **Fecha límite** (opcional)
   - **Hora programada** (opcional - 6:00 AM a 10:00 PM)
3. Haz clic en "Crear"

#### Editar una Tarea
1. Haz clic en el icono de edición (✏️) en la tarjeta de la tarea
2. Modifica los campos deseados
3. Haz clic en "Actualizar"

#### Cambiar Estado
- Haz clic en el checkbox en la tarjeta para ciclar entre estados
- O haz clic en la tarjeta en vista Kanban

#### Eliminar una Tarea
1. Haz clic en el icono de eliminación (🗑️) en la tarjeta
2. Confirma la acción

### 📅 Pestaña de Horario

#### Ver tu Horario
1. Haz clic en la pestaña "Horario"
2. Verás todas las horas del día de 6:00 AM a 10:00 PM
3. Las tareas programadas aparecen automáticamente en su hora asignada

#### Programar una Tarea
1. Ve a la pestaña "Tareas"
2. Crea o edita una tarea
3. Selecciona una hora en el campo "Hora programada"
4. La tarea aparecerá automáticamente en esa hora del horario

#### Completar Tareas desde el Horario
- Haz clic en el checkbox de la tarea directamente en el horario

### 📊 Pestaña de Estadísticas

#### Ver tu Progreso
1. Haz clic en la pestaña "Estadísticas"
2. Verás métricas visuales de tu productividad

#### Estadísticas por Categoría
- Barras de progreso para cada categoría
- Cantidad de tareas por categoría

#### Estadísticas por Prioridad
- Barras de colores para cada nivel de prioridad
- Distribución de tareas por urgencia

#### Resumen General
- Total de tareas
- Tasa de completitud (%)
- Tareas en progreso

### Otras Funciones

#### Filtrar Tareas
- Usa la barra de búsqueda para buscar por texto
- Usa el selector de "Estado" para filtrar por estado
- Usa el selector de "Categoría" para filtrar por categoría

#### Cambiar Vista
- Haz clic en el icono de Lista (📋) para vista de lista
- Haz clic en el icono de Kanban (📊) para vista de tablero

#### Modo Oscuro/Claro
- Haz clic en el icono de sol/luna en la esquina superior derecha

#### Eliminar Todos los Datos
1. Ve a la pestaña "Tareas"
2. Desplázate hasta el final de la página
3. Haz clic en "Eliminar todos los datos"
4. Confirma la acción

## 📊 Modelo de Datos

### Task (almacenado en localStorage)
```typescript
{
  id: string              // ID único (timestamp)
  title: string          // Título de la tarea
  description: string    // Descripción detallada
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'todo' | 'in_progress' | 'completed'
  category: 'work' | 'personal' | 'health' | 'learning' | 'other'
  dueDate: string        // Fecha límite (ISO format)
  scheduledTime: string  // Hora programada (ej: "9:00")
  createdAt: string      // Fecha de creación (ISO format)
}
```

### Schedule (horario en localStorage)
```typescript
{
  "6:00": "Nota opcional",
  "9:00": "Iniciar trabajo",
  // ...
}
```

## 💾 Almacenamiento 100% Local

**IMPORTANTE: Esta versión NO usa backend.**

- **Clave tareas**: `taskflow-tasks`
- **Clave horario**: `taskflow-schedule`
- **Formato**: JSON stringificado
- **Límite**: ~5-10MB (depende del navegador)
- **Persistencia**: Los datos permanecen entre sesiones
- **Privacidad**: Los datos nunca salen del navegador del usuario

### Ventajas de Solo LocalStorage
✅ **Sin servidor** - No hay que configurar nada
✅ **Sin base de datos** - No hay que instalar nada
✅ **Sin API** - No hay que crear endpoints
✅ **Funciona offline** - No necesita internet
✅ **Datos privados** - Nunca salen del navegador
✅ **Instalación instantánea** - Copia y pega
✅ **Cero costos** - No hosting, no database

### Limitaciones de Solo LocalStorage
⚠️ Los datos no se sincronizan entre dispositivos
⚠️ Almacenamiento limitado (~5-10MB)
⚠️ Los datos se pierden si se borra el historial del navegador
⚠️ No hay respaldo automático

## 🚀 Despliegue

### Vercel (Recomendado) - GRATIS para sitios estáticos

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Netlify - GRATIS para sitios estáticos

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Construir y desplegar
netlify deploy --prod
```

### GitHub Pages - GRATIS

1. Construye el proyecto: `bun run build`
2. Sube la carpeta `.next` a GitHub
3. Configura GitHub Pages en la configuración del repositorio

### Hosting Estático Cualquiera

```bash
# Construir para producción
bun run build

# Los archivos están en .next/
# Subir a cualquier hosting de archivos estáticos
```

**IMPORTANTE**: Como es 100% frontend, puedes desplegarlo GRATIS en cualquier hosting estático.

## 🎨 Personalización

### Colores y Tema
Los colores se definen en `src/app/globals.css` usando variables CSS:
- Tema claro: `:root`
- Tema oscuro: `.dark`

Modifica los colores para personalizar la apariencia:
```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  /* ... */
}
```

### Componentes UI
Todos los componentes están en `src/components/ui/` y pueden ser personalizados según tus necesidades.

### Horarios Personalizados
Puedes modificar el array `HOURS` en `src/app/page.tsx` para cambiar las horas disponibles:
```typescript
const HOURS = [
  '5:00', '6:00', '7:00', '8:00', // Agrega más horas
  // ...
];
```

## 🔄 Exportar/Importar Datos

### Exportar Tareas y Horario
```javascript
// Abre la consola del navegador y ejecuta:
const tasks = JSON.parse(localStorage.getItem('taskflow-tasks'));
const schedule = JSON.parse(localStorage.getItem('taskflow-schedule'));
const data = { tasks, schedule };
const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
const downloadAnchorNode = document.createElement('a');
downloadAnchorNode.setAttribute("href", dataStr);
downloadAnchorNode.setAttribute("download", "taskflow-backup.json");
document.body.appendChild(downloadAnchorNode);
downloadAnchorNode.click();
downloadAnchorNode.remove();
```

### Importar Tareas y Horario
```javascript
// Abre la consola del navegador y ejecuta:
const input = document.createElement('input');
input.type = 'file';
input.accept = 'application/json';
input.onchange = e => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = event => {
    const data = JSON.parse(event.target.result);
    if (data.tasks) localStorage.setItem('taskflow-tasks', JSON.stringify(data.tasks));
    if (data.schedule) localStorage.setItem('taskflow-schedule', JSON.stringify(data.schedule));
    location.reload();
  };
  reader.readAsText(file);
};
input.click();
```

## 📝 Casos de Uso

### Para uso personal
- Gestión de tareas diarias
- Planificación de horarios
- Seguimiento de metas y objetivos
- Organización de proyectos personales

### Para estudiantes
- Planificación de clases y horarios
- Gestión de tareas académicas
- Organización de tiempos de estudio
- Preparación de exámenes

### Para freelancers
- Gestión de proyectos de clientes
- Planificación de reuniones
- Seguimiento de entregables
- Organización de tiempos y plazos

### Para equipos pequeños
- Asignación de tareas con horarios
- Planificación de reuniones
- Seguimiento de proyectos simples
- Organización de sprints

## 🔒 Privacidad

**Esta versión es 100% PRIVADA:**

✅ **Los datos nunca salen del navegador**
✅ **No hay tracking ni analytics**
✅ **No hay cookies ni seguimiento**
✅ **No hay servidor que guarde tus datos**
✅ **Funciona completamente offline**
✅ **Código abierto y auditable**

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos
- ✅ Desktop (Windows, macOS, Linux)
- ✅ Tablet (iPad, Android tablets)
- ✅ Mobile (iPhone, Android phones)

## 🐛 Solución de Problemas

### Las tareas no se guardan
- Verifica que tu navegador tenga localStorage habilitado
- Limpia la caché del navegador y recarga
- Verifica la consola para errores

### Las tareas desaparecieron
- Si borras el historial del navegador, se pierden los datos
- Usa la función de exportar datos regularmente como respaldo

### El horario no muestra tareas
- Asegúrate de haber asignado una hora programada a la tarea
- Verifica que la tarea no esté eliminada
- Recarga la página

### La aplicación no carga
- Asegúrate de tener JavaScript habilitado
- Intenta con otro navegador
- Limpia la caché del navegador

## 💰 Estrategias de Monetización

### Venta de Licencia Única
- **Personal**: $19-29 - Para uso individual
- **Comercial**: $49-99 - Para uso comercial
- **Enterprise**: $99-149 - Para empresas grandes

### Ventajas de Vender Esta Versión
1. **Despliegue GRATIS** - Puedes venderlo sin costos de hosting
2. **Sin mantenimiento** - No hay servidor ni base de datos que mantener
3. **Instalación instantánea** - El cliente solo tiene que copiar archivos
4. **100% privado** - Tus clientes no comparten datos con ningún servidor
5. **Funciona offline** - Perfecto para viajes o conexiones lentas

### Mercado Objetivo
- **Freelancers** que organizan proyectos
- **Estudiantes** que gestionan tareas académicas
- **Profesionales** que necesitan planificar horarios
- **Personas** que quieren organizar su día
- **Pequeños equipos** que comparten la misma computadora

### Opciones de Precios

#### Versión Basic ($19-29)
- Gestión de tareas completa
- Horario diario
- Estadísticas básicas
- Modo dark/light

#### Versión Pro ($49-99)
- Todas las características básicas
- Prioridad en soporte
- Guías de uso
- Videos tutoriales

#### Versión Enterprise ($99-149)
- Todo de Pro
- Personalización de marca
- Features custom
- Contrato de soporte

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo, modificarlo y venderlo libremente.

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) - Framework React
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Lucide](https://lucide.dev/) - Iconos

---

## ✨ Lo Hace Único

**TaskFlow Pro es 100% local y privado:**

1. **Sin servidor** - Nada que configurar ni mantener
2. **Sin base de datos** - Todo se guarda en el navegador
3. **Sin API** - Todo es JavaScript puro y localStorage
4. **Sin costos** - Despliegue totalmente GRATIS
5. **Sin tracking** - Tus datos son 100% tuyos
6. **100% offline** - Funciona sin internet

**Hecho con ❤️ y TypeScript**
**100% Frontend • 0% Backend • 100% LocalStorage**
