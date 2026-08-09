var Environments;
(function (Environments) {
    Environments["LOCAL"] = "https://localhost:4200";
    Environments["DEVELOPMENT"] = "https://dev.app.com";
    Environments["STAGING"] = "https://staging.app.com";
    Environments["PRODUCTION"] = "https://production.app.com";
})(Environments || (Environments = {}));
function runTests(env) {
    console.log("Application runs on ".concat(env));
}
runTests(Environments.LOCAL);
runTests(Environments.DEVELOPMENT);
runTests(Environments.STAGING);
runTests(Environments.PRODUCTION);
