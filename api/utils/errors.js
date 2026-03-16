export const notFound = (msg = "Resource not found") => {
  const err = new Error(msg);
  err.status = 404;
  return err;
};
