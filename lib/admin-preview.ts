export function isLocalAdminPreview(host: string) {
  return (
    process.env.NODE_ENV === "development" &&
    /^(?:localhost|127\.0\.0\.1|\[::1\]|local-recruit\.cotato\.kr)(?::\d+)?$/i.test(
      host,
    )
  );
}
