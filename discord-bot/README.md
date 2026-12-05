# CHAOS DESTROYER — modo seguro

Bot de Discord con comandos de simulación. No expulsa miembros ni elimina o modifica canales, roles o configuración del servidor.

## Requisitos
- Node.js 20 o superior
- Una aplicación y un bot creados en Discord Developer Portal

## Instalación
1. Entra en la carpeta `discord-bot`.
2. Ejecuta `npm install`.
3. Copia `.env.example` como `.env`.
4. Completa `DISCORD_TOKEN`, `CLIENT_ID`, `OWNER_ID` y, para pruebas rápidas, `GUILD_ID`.
5. Invita el bot al servidor de pruebas con el scope `bot` y `applications.commands`.
6. Ejecuta `npm start`.

## Comandos
- `/caos`: muestra una simulación ficticia.
- `/emergencia`: muestra la confirmación de parada.

Los comandos solo los puede usar el ID configurado en `OWNER_ID`.

**Seguridad:** nunca subas tu archivo `.env` ni compartas el token del bot. Si el token se filtra, regénéralo desde Discord Developer Portal.
