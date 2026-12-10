import { describe, expect, it, vi, afterEach } from "vitest";
import { z } from "zod";
import { ApiError, apiRequest } from "~/lib/api-client";

const schema = z.object({ id: z.number(), name: z.string() });

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubFetch(body: unknown, init: ResponseInit = { status: 200 }) {
  vi.stubGlobal(
    "fetch",
    vi.fn(
      async () =>
        new Response(JSON.stringify(body), {
          ...init,
          headers: { "content-type": "application/json" },
        }),
    ),
  );
}

describe("apiRequest", () => {
  it("returns parsed data when the response matches the schema", async () => {
    stubFetch({ id: 1, name: "Ada" });
    await expect(apiRequest("https://example.test/users/1", schema)).resolves.toEqual({
      id: 1,
      name: "Ada",
    });
  });

  it("throws ApiError with the status when the request fails", async () => {
    stubFetch({ message: "nope" }, { status: 404 });
    await expect(apiRequest("https://example.test/users/9", schema)).rejects.toMatchObject({
      name: "ApiError",
      status: 404,
    });
  });

  it("throws ApiError when the response shape is wrong", async () => {
    stubFetch({ id: "not-a-number", name: "Ada" });
    await expect(apiRequest("https://example.test/users/1", schema)).rejects.toBeInstanceOf(
      ApiError,
    );
  });
});
