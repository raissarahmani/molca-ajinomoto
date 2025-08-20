import { createPublicApp } from "../../arch/network/router";
// V1 Routes
import guideline from "./guideline/app.controller.js";
import guidelines from "./guidelines/app.controller.js";

const app = createPublicApp();

const routes = [
  guideline,
  guidelines,
];

routes.forEach((route) => {
  app.route("/v1", route);
});

export default app;
