import { onError, ORPCError, os, ValidationError } from "@orpc/server";
import { env } from "@blink/env/server";

import type { Context } from "./context";

export { ORPCError };

function parseVersion(version: string): [number, number, number] {
  const [major = 0, minor = 0, patch = 0] = version.split(".").map(Number);
  return [major, minor, patch];
}

function isOutdated(current: string, minimum: string): boolean {
  const [curMajor, curMinor, curPatch] = parseVersion(current);
  const [minMajor, minMinor, minPatch] = parseVersion(minimum);

  if (curMajor !== minMajor) return curMajor < minMajor;
  if (curMinor !== minMinor) return curMinor < minMinor;
  return curPatch < minPatch;
}

const base = os
  .$context<Context>()
  .errors({
    VERSION_BLOCKED: { status: 403 },
    INPUT_VALIDATION_FAILED: { status: 422 },
    OUTPUT_VALIDATION_FAILED: { status: 500 },
  })
  .use(
    onError((error) => {
      const isORPCError = error instanceof ORPCError;
      const isValidationError = isORPCError && error.cause instanceof ValidationError;

      if (isValidationError && error.code === "BAD_REQUEST") {
        const issues = (error.cause as ValidationError).issues;
        throw new ORPCError("INPUT_VALIDATION_FAILED", {
          status: 422,
          message: "Input validation failed",
          data: { issues },
          cause: error.cause,
        });
      }

      if (isValidationError && error.code === "INTERNAL_SERVER_ERROR") {
        const issues = (error.cause as ValidationError).issues;
        throw new ORPCError("OUTPUT_VALIDATION_FAILED", {
          status: 500,
          message: "Output validation failed",
          data: { issues },
          cause: error.cause,
        });
      }
    }),
  )
  .use(async ({ next, context }) => {
    const version = context.req.headers["x-app-version"];
    const platform = context.req.headers["x-app-platform"];

    if (
      !version ||
      typeof version !== "string" ||
      !platform ||
      (platform !== "ios" && platform !== "android")
    ) {
      return next();
    }

    if (env.NODE_ENV === "test") {
      return next();
    }

    const minVersion =
      platform === "ios" ? env.MIN_IOS_VERSION : env.MIN_ANDROID_VERSION;

    if (isOutdated(version, minVersion)) {
      throw new ORPCError("VERSION_BLOCKED", {
        message: "Your app version is outdated. Please update to continue.",
      });
    }

    return next();
  });

export const publicProcedure = base;

const requireAuth = base.middleware(async ({ context, next }) => {
  if (!context.session?.user) {
    throw new ORPCError("UNAUTHORIZED");
  }
  return next({
    context: {
      session: context.session,
    },
  });
});

export const protectedProcedure = publicProcedure.use(requireAuth);
