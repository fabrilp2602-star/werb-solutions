## [2026-11-19] - WERB Solutions NYC - Codex
**Qué se hizo:** Se implementó autenticación administrativa server-side con cookie httpOnly firmada, protección de leads/usuarios/eventos, tracking consentido de llamadas, WhatsApp, CTA y envíos del wizard, y panel de métricas/actividad reciente.
**Resultado:** Se eliminaron accesos demo y credenciales embebidas; los endpoints protegidos devuelven 401 anónimo; el build de producción pasa; se mejoró el error visible del formulario y se modularizó el nombre de servicios del wizard.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar en el hosting `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET` y migrar el adaptador JSON a una base de datos gestionada antes de campañas, porque Vercel no garantiza persistencia del filesystem.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/app/api/admin/login/route.ts, C:/dev/proyectos/werbsolutions/app/api/admin/session/route.ts, C:/dev/proyectos/werbsolutions/app/api/admin/logout/route.ts, C:/dev/proyectos/werbsolutions/app/api/events/route.ts, C:/dev/proyectos/werbsolutions/app/api/leads/route.ts, C:/dev/proyectos/werbsolutions/app/api/users/route.ts, C:/dev/proyectos/werbsolutions/lib/auth.ts, C:/dev/proyectos/werbsolutions/components/analytics/AnalyticsTracking.tsx, C:/dev/proyectos/werbsolutions/components/admin/AdminLeadsTab.tsx, C:/dev/proyectos/werbsolutions/components/features/NycLeadWizard.tsx, C:/dev/proyectos/werbsolutions/components/features/leadWizardServiceName.ts, C:/dev/proyectos/werbsolutions/context/SiteContext.tsx, C:/dev/proyectos/werbsolutions/components/admin/AdminLoginForm.tsx, C:/dev/proyectos/werbsolutions/app/admin/page.tsx, C:/dev/proyectos/werbsolutions/.env.example, C:/dev/proyectos/werbsolutions/scripts/hash-password.mjs

## [2026-11-25] - WERB Solutions NYC - Codex
**Qué se hizo:** Se conectó el SDK web de Firebase al proyecto `nexo-talento-ec` mediante variables públicas de configuración y se añadió el cliente reutilizable de Firebase Auth/Firestore.
**Resultado:** La aplicación compila correctamente con la conexión web preparada. No se creó todavía ningún usuario ni documento Firestore porque la configuración web no autoriza operaciones administrativas desde el servidor.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Añadir una credencial privada de Firebase Admin mediante el gestor de secretos del hosting y completar Auth/Firestore server-side con reglas y cambio obligatorio de contraseña.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/lib/firebase/client.ts, C:/dev/proyectos/werbsolutions/.env.example, C:/dev/proyectos/werbsolutions/.env, C:/dev/proyectos/werbsolutions/package.json, C:/dev/proyectos/werbsolutions/package-lock.json

## [2026-12-10] - WERB Solutions NYC - Codex
**Qué se hizo:** Se extendieron los reveals por scroll, el stagger de tarjetas, los reflejos dorados y los spotlights industriales a secciones públicas de WERB. Se eliminó la reproducción automática y las transiciones del hero, y se documentó una regla estática respaldada por un guard en `predev` y `prebuild`.
**Resultado:** La regla de hero estático pasó y `npm run build` compiló correctamente, incluyendo las rutas de servicios, términos y privacidad.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Ninguno para esta tarea.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/AGENTS.md, C:/dev/proyectos/werbsolutions/app/globals.css, C:/dev/proyectos/werbsolutions/app/services/page.tsx, C:/dev/proyectos/werbsolutions/app/terms/page.tsx, C:/dev/proyectos/werbsolutions/app/privacy/page.tsx, C:/dev/proyectos/werbsolutions/components/features/HeroSlider.tsx, C:/dev/proyectos/werbsolutions/components/features/hero/HeroControls.tsx, C:/dev/proyectos/werbsolutions/components/features/hero/HeroDesktopRail.tsx, C:/dev/proyectos/werbsolutions/components/features/hero/HeroNarrative.tsx, C:/dev/proyectos/werbsolutions/components/features/hero/HeroMobilePills.tsx, C:/dev/proyectos/werbsolutions/components/features/hero/HeroStatsStrip.tsx, C:/dev/proyectos/werbsolutions/components/ui/IndustrialMotion.tsx, C:/dev/proyectos/werbsolutions/scripts/check-static-hero.mjs, C:/dev/proyectos/werbsolutions/package.json

## [2026-12-10] - WERB Solutions NYC - Codex
**Qué se hizo:** Se ajustó el velo del hero para conservar contraste en el lado izquierdo y dejar la fotografía casi libre a la derecha; se aplicó el mismo tratamiento al hero de servicios. Se reunieron las dos frases de copyright en una sola línea.
**Resultado:** El localhost muestra el degradado nuevo y el pie presenta ambas frases juntas; la comprobación de hero estático sigue pasando.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Ninguno para esta corrección.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/app/globals.css, C:/dev/proyectos/werbsolutions/app/services/page.tsx, C:/dev/proyectos/werbsolutions/components/features/HeroSlider.tsx, C:/dev/proyectos/werbsolutions/components/Footer.tsx

## [2026-12-10] - WERB Solutions NYC - Codex
**Qué se hizo:** Se elevó la composición de la página para acercarla al nivel editorial e interactivo de Carrocerías: selector visual de servicios, red de cobertura NYC, proceso de ejecución y panel editorial de la empresa. Se añadieron llamados a la acción al hero de servicios, se reforzó el degradado fotográfico y se incorporaron animaciones por scroll y hover en secciones fuera del hero.
**Resultado:** El hero permanece estático y legible; el build de producción y la regla de hero estático pasan. La página de servicios queda abierta en http://localhost:3003/services.
**Skills usadas/modificadas:** reglas-seguridad, modern-web-guidance, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente en el navegador y ajustar según feedback.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/app/page.tsx, C:/dev/proyectos/werbsolutions/app/services/page.tsx, C:/dev/proyectos/werbsolutions/app/globals.css, C:/dev/proyectos/werbsolutions/app/layout.tsx, C:/dev/proyectos/werbsolutions/components/features/NycServicesShowcase.tsx, C:/dev/proyectos/werbsolutions/components/features/NycCoverageNetwork.tsx, C:/dev/proyectos/werbsolutions/components/features/NycEngineeringProcess.tsx, C:/dev/proyectos/werbsolutions/components/features/HeroSlider.tsx, C:/dev/proyectos/werbsolutions/components/ui/IndustrialMotion.tsx, C:/dev/proyectos/werbsolutions/scripts/check-static-hero.mjs, C:/dev/proyectos/werbsolutions/AGENTS.md, C:/dev/proyectos/werbsolutions/package.json

## [2026-12-10] - WERB Solutions NYC - Codex
**Qué se hizo:** Se conservó la franja de indicadores del hero y se colocó debajo de los CTA; se retiró el teléfono de la cabecera, dejando acciones de WhatsApp y llamada como widgets de escritorio visibles solo fuera del hero y del footer. El hero sigue estático. El showcase de servicios cambia de disciplina cada 5 segundos, se pausa al interactuar y ocupa menos alto.
**Resultado:** El build de producción y la regla de hero estático pasan. Se verificaron visualmente la rotación, la posición de indicadores/CTA y el ocultamiento de widgets en móvil, hero y footer.
**Skills usadas/modificadas:** reglas-seguridad, modern-web-guidance, modularidad-archivos, registrar-avance.
**Próximos pasos:** Push de los cambios pendientes solicitados.
**Archivos modificados:** C:/dev/proyectos/werbsolutions/components/features/hero/HeroNarrative.tsx, C:/dev/proyectos/werbsolutions/components/features/HeroSlider.tsx, C:/dev/proyectos/werbsolutions/components/features/NycServicesShowcase.tsx, C:/dev/proyectos/werbsolutions/components/navigation/Header.tsx, C:/dev/proyectos/werbsolutions/components/navigation/FloatingContactWidgets.tsx, C:/dev/proyectos/werbsolutions/app/layout.tsx, C:/dev/proyectos/werbsolutions/AVANCE.md
