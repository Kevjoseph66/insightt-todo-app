import { defineConfig } from 'cypress';

export default defineConfig({
    e2e: {
        baseUrl: 'http://localhost:5173',
        setupNodeEvents(_on, _config) {
            // implement node event listeners here
        },
        supportFile: false,
        video: false,
        screenshotOnRunFailure: true,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 60000,
    },
    retries: {
        runMode: 2,
        openMode: 0,
    },
    env: {
        auth0_domain: process.env.VITE_AUTH0_DOMAIN,
        auth0_client_id: process.env.VITE_AUTH0_CLIENT_ID,
    },
});
