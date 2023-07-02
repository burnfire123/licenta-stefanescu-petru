import RateLimitingService from "../services/RateLimitingService"

export default (rateLimitingService: RateLimitingService) => async function (req, res, next) {
    const { MAX_REQUESTS_PER_MINUTE, REQUESTS_COOLDOWN_TIME_MINUTES } =
      process.env;
    const requestsMade = await rateLimitingService.rateLimit(
      req.ip,
      +REQUESTS_COOLDOWN_TIME_MINUTES,
      +MAX_REQUESTS_PER_MINUTE,
    );
    if (requestsMade === -1) {
      res.status(429).setHeader(
        "retry-after",
        +REQUESTS_COOLDOWN_TIME_MINUTES * 60,
      )
        .send();
      return;
    }
    return next();
}
