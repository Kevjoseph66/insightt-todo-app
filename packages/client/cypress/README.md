# Cypress E2E Tests

Este directorio contiene los tests End-to-End de la aplicación usando Cypress.

## Ejecutar los tests

### Modo interactivo (desarrollo):
```bash
pnpm cypress:open
```

### Modo headless (CI/CD):
```bash
pnpm e2e:test
```

## Pre-requisitos

Antes de ejecutar los tests E2E, asegúrate de:

1. **Tener el frontend corriendo**:
   ```bash
   pnpm dev
   ```
   El servidor debe estar corriendo en `http://localhost:5173`

2. **Tener el backend corriendo**:
   ```bash
   cd ../server
   pnpm dev
   ```

## Tests Implementados

### `app.cy.ts`
- ✅ Verificación de pantalla de bienvenida
- ✅ Validación de estructura de la aplicación
- ✅ Verificación de integración con Material UI
- ✅ Health check de la aplicación

## Nota sobre Auth0

Los tests actuales validan la estructura y UI de la aplicación. Para tests completos de autenticación con Auth0 en Cypress, se requiere:

- Configurar `cy.session()` con credenciales de test de Auth0
- Usar el plugin `@auth0/cypress` (opcional)
- Crear usuarios de prueba en Auth0

Esto está fuera del alcance de esta prueba técnica básica, pero la estructura está lista para expandirse.

## Estructura

```
cypress/
├── e2e/
│   └── app.cy.ts        # Tests principales de la app
├── fixtures/            # Datos mock (opcional)
└── support/             # Helpers y comandos custom (opcional)
```
