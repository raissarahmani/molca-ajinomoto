export interface ApiError {
  getMessage: () => string;
  getCode: () => number;
  getError: () => string;
  unwrap: () => Error;
}
