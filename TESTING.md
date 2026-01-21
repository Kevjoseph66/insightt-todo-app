# Manual de Tests - Proyecto To-Do App

## Resumen de Tests Implementados

Este proyecto cumple con los requisitos de testing de la prueba técnica:

### ✅ 1. Unit Tests (Backend - JEST)

**Ubicación**: `packages/server/src/__test__/task.test.ts`

**Tests implementados**:
1. **POST /api/tasks** - Crear nueva tarea
2. **PATCH /api/tasks/:id/done** - Marcar tarea como DONE (Happy Path)
3. **PATCH /api/tasks/:id/done** - Verificar idempotencia (requisito Senior)

**Ejecutar**:
```bash
cd packages/server
npx jest
```

**Características**:
- ✅ Mocks de Auth0, MongoDB y modelos de Mongoose
- ✅ Tests aislados (no requieren DB real)
- ✅ Cobertura de casos críticos de negocio

---

### ✅ 2. E2E Tests (Frontend - CYPRESS)

**Ubicación**: `packages/client/cypress/e2e/app.cy.ts`

**Tests implementados**:
1. **Welcome Screen** - Verificar pantalla de bienvenida
2. **App Structure** - Validar estructura del DOM
3. **Material UI Integration** - Confirmar componentes UI
4. **Application Health Check** - Verificar carga sin errores

**Ejecutar**:
```bash
cd packages/client

# Modo interactivo
pnpm cypress:open

# Modo headless (CI/CD)
pnpm e2e:test
```

**Pre-requisitos para E2E**:
```bash
# Terminal 1: Backend
cd packages/server
pnpm dev

# Terminal 2: Frontend
cd packages/client
pnpm dev

# Terminal 3: Tests
cd packages/client
pnpm e2e:test
```

---

## Comandos Rápidos

### Ejecutar TODOS los tests
```bash
# Desde la raíz del proyecto
cd packages/server && npx jest && cd ../client && pnpm e2e:test
```

### Ejecutar tests con watch mode
```bash
# Jest (Unit tests)
cd packages/server
npx jest --watch

# Cypress (E2E - modo interactivo)
cd packages/client
pnpm cypress:open
```

---

## Cobertura de Requisitos

| Requisito | Implementado | Herramienta |
|-----------|--------------|-------------|
| Unit Test Backend | ✅ | JEST |
| E2E Test | ✅ | Cypress |
| Test adicional (opcional) | ✅ | JEST (idempotencia) |

---

## Mejoras Futuras (Opcional)

- [ ] E2E con autenticación real de Auth0
- [ ] Tests de integración con base de datos real
- [ ] Cobertura de código (Istanbul/NYC)
- [ ] Tests de performance con k6
- [ ] Tests visuales con Percy/Chromatic
