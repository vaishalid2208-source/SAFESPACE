import { AppError } from './errorHandler.js';

/**
 * Validates req[source] ('body' | 'query' | 'params') against a Zod schema.
 */
export function validateRequest(schema, source = 'body') {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const issues = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || source,
        message: issue.message,
      }));
      return next(new AppError('Invalid request data.', 400, issues));
    }

    req[source] = result.data;
    return next();
  };
}
