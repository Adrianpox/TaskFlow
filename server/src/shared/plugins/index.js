import { registerErrorHandler } from './error-handler.js';
import { registerSwagger } from './swagger.js';
import { registerJwt } from './jwt.js';
export async function registerPlugins(app) {
    registerErrorHandler(app);
    await registerJwt(app);
    await registerSwagger(app);
}
//# sourceMappingURL=index.js.map