# Gemelo Digital CD

Gemelo digital 3D de un centro de distribución: simulación por turnos, KPIs por cliente, predicción, optimización, escenarios y simulación de ahorro.

Página publicada: https://gemelo-digital-cd.vercel.app

## Cómo funciona
- index.html: la aplicación completa (Three.js, carga de Excel con SheetJS).
- nube.js: acceso libre, sin usuario ni contraseña. Guarda solo los cambios de cada persona en su propio navegador (localStorage).
- api/config.js: quedó de la versión con cuentas de Supabase; la página ya no lo usa.

## Datos
Cada persona que entra arranca con datos de ejemplo. Su configuración, layout, escenarios, inventario y pedidos se guardan en su navegador: no se comparten con otros ni pasan entre dispositivos. "Empezar de cero" borra esos cambios.
