import { ApiError } from "../utils/ApiError.js";

export function validate(schema) {
  return (req, _res, next) => {
    const parsed = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues.map((issue) => issue.message).join("; "));
    }

    req.validated = parsed.data;
    next();
  };
}
