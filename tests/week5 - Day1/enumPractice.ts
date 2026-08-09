enum Environments{
    "LOCAL"="https://localhost:4200",
    "DEVELOPMENT"="https://dev.app.com",
    "STAGING"="https://staging.app.com",
    "PRODUCTION"="https://production.app.com"
}

function runTests(env:Environments):void
{
    console.log(`Application runs on ${env}`);
}

runTests(Environments.LOCAL);
runTests(Environments.DEVELOPMENT);
runTests(Environments.STAGING);
runTests(Environments.PRODUCTION);