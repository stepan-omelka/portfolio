import { createServer } from "node:http";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import wakeDovolena from "./wake-dovolena.js";

const get = () => request(createServer(wakeDovolena)).get("/");

afterEach(() => vi.unstubAllGlobals());

describe("the morning wake-up of the holiday planner", () => {
  it("requests the health check that leaves the planner's database asleep", async () => {
    const fetchStub = vi.fn(async () => new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchStub);

    const response = await get();

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ dovolena: 200 });
    expect(fetchStub).toHaveBeenCalledExactlyOnceWith(
      "https://dovolena.onrender.com/actuator/health/liveness",
      expect.anything(),
    );
  });

  it("fails visibly in the cron log when the planner doesn't answer", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));

    const response = await get();

    expect(response.status).toBe(502);
    expect(response.body).toEqual({ dovolena: "unreachable" });
  });
});
