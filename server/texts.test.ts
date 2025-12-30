import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("texts API", () => {
  it("应该能够获取所有课文列表", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.texts.list({ unit: undefined });

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("应该能够按单元筛选课文", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const u1Texts = await caller.texts.list({ unit: "U1" });
    const u2Texts = await caller.texts.list({ unit: "U2" });

    expect(u1Texts.length).toBeGreaterThan(0);
    expect(u2Texts.length).toBeGreaterThan(0);
    
    // 验证单元筛选正确
    u1Texts.forEach(text => {
      expect(text.unit).toBe("U1");
    });
    
    u2Texts.forEach(text => {
      expect(text.unit).toBe("U2");
    });
  });

  it("应该能够按课文筛选", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const l1Texts = await caller.texts.list({ unit: "U1", lesson: "L1" });

    expect(l1Texts.length).toBeGreaterThan(0);
    l1Texts.forEach(text => {
      expect(text.unit).toBe("U1");
      expect(text.lesson).toBe("L1");
    });
  });

  it("课文应该包含必要的字段", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const texts = await caller.texts.list({ unit: "U1" });
    const firstText = texts[0];

    expect(firstText).toBeDefined();
    expect(firstText?.id).toBeDefined();
    expect(firstText?.unit).toBeDefined();
    expect(firstText?.lesson).toBeDefined();
    expect(firstText?.title).toBeDefined();
    expect(firstText?.frenchText).toBeDefined();
    expect(firstText?.chineseText).toBeDefined();
  });
});
