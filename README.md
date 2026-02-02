# Servidor de Votación de Cumpleaños

Servidor backend para sincronizar votos en tiempo real.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

El servidor corre en puerto 3000.

## API Endpoints

- `GET /api/votes` - Obtener todos los votos
- `POST /api/vote` - Guardar un voto
- `GET /api/reset` - Reiniciar los votos

## Ejemplo de Voto

```json
{
  "name": "María",
  "votes": {
    "none": false,
    "friday": true,
    "saturday": false,
    "sunday": false
  }
}
```
