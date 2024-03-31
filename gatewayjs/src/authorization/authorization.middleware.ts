import {
  Inject,
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from "@nestjs/common";
import { IUserService } from "../old_files/user/user.interface";
import { UserService } from "../old_files/user/user.service";
import { AuthorizationService } from "./services/authorization.service";

@Injectable()
export class AuthorizationMiddleware implements NestMiddleware {
  constructor(
    @Inject(AuthorizationService)
    private authorizationService: AuthorizationService,
    @Inject(UserService) private userService: IUserService,
  ) { }
  async use(req: any, res: any, next: () => void) {
    const {
      headers: { authorization },
      baseUrl: url,
      method,
    } = req;
    try {
      if (!authorization) {
        throw new UnauthorizedException("No Bearer token provided");
      }
      const token = authorization.substring("Bearer ".length);
      await this.authorizationService.authorizeAction(token, url, method);
      const user = await this.userService.findUserByToken(token);
      if (!user) {
        throw new UnauthorizedException({
          token,
        });
      }
      req.body.currentUser = user;
      return next();
    } catch (err) {
      console.error(err);
      res.status(403).send({ error: "Provided token is invalid!" });
    }
  }
}
