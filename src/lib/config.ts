// The only file that reads process.env. Import from here everywhere else.
// `||`, not `??`: a variable that is set but empty should also fall back.
export const config = {
  env: process.env.VERCEL_ENV || "development",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
};
