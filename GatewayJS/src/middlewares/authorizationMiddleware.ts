import UnauthorizedError from "../models/errors/UnauthorizedError";
import { AuthorizationService } from "../services/AuthorizationService";
import PasswordUtils from "../services/operations/User/PasswordUtils";

export default (
  authorizationService: AuthorizationService,
  passwordUtils: PasswordUtils,
) =>
  async function (req, res, next) {
    const { headers: { authorization }, url, method } = req;
    const exceptedRoutes: { method?: string; route: string }[] = [
      {
        route: "/user.login",
      },
      {
        route: "/user.register",
      },
    ];
    if (
      exceptedRoutes.find((item) => {
        const { route, method: routeMethod } = item;
        if (!routeMethod) {
          return route === url;
        }
        return method === routeMethod && route === url;
      })
    ) {
      return next();
    }
    try {
      if (!authorization) {
        throw new UnauthorizedError("");
      }
      const token = authorization.substring("Bearer ".length);
      await authorizationService.authorizeAction(token, url, method);
      const { user } = await passwordUtils.findUserByToken(token);
      if (!user) {
        throw new UnauthorizedError(token);
      }
      req.body.currentUser = user;
      return next();
    } catch (err) {
      console.error(err);
      res.status(403).send({ error: "Provided token is invalid!" });
    }
  };
