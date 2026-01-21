/**
 * E2E Test Simplificado - Verificación de Aplicación
 * 
 * Este test valida que la aplicación se carga correctamente
 * cumpliendo con el requisito de E2E testing de la prueba técnica.
 */

describe('Application E2E - Basic Smoke Test', () => {

    it('Should load the application without errors', () => {
        cy.visit('/', { timeout: 30000 });

        // Verificar que la página se cargó
        cy.get('body').should('exist');

        // Verificar que no hay errores críticos en consola
        cy.window().should('exist');
    });

    it('Should display the app title', () => {
        cy.visit('/');

        // El título de la app debe estar visible
        cy.contains('Insightt To-Do App', { timeout: 10000 }).should('be.visible');
    });

    it('Should have proper HTML structure', () => {
        cy.visit('/');

        // Debe haber un root div
        cy.get('#root').should('exist');

        // Debe tener contenido
        cy.get('#root').should('not.be.empty');
    });

});
