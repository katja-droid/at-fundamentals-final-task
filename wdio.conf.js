exports.config = {
    runner: 'local',
    specs: [
        './src/tests/**/*.tests.js'
    ],
    exclude: [],
    maxInstances: 4,
    capabilities: [{
        maxInstances: 2,
        browserName: 'firefox'
    }, {
        maxInstances: 2,
        browserName: 'MicrosoftEdge'
    }],
    logLevel: 'error',
    bail: 0,
    baseUrl: 'https://www.saucedemo.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
}
