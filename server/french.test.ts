import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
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

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("French Learning Site API", () => {
  describe("vocabulary", () => {
    it("should list all vocabulary", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.vocabulary.list();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      
      // Check first vocabulary item structure
      const firstVocab = result[0];
      expect(firstVocab).toHaveProperty("id");
      expect(firstVocab).toHaveProperty("french");
      expect(firstVocab).toHaveProperty("chinese");
      expect(firstVocab).toHaveProperty("unit");
      expect(firstVocab).toHaveProperty("lesson");
    });

    it("should search vocabulary by keyword", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.vocabulary.search({ keyword: "lundi" });

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("grammar", () => {
    it("should list all grammar points", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.grammar.list();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      
      // Check first grammar item structure
      const firstGrammar = result[0];
      expect(firstGrammar).toHaveProperty("id");
      expect(firstGrammar).toHaveProperty("title");
      expect(firstGrammar).toHaveProperty("category");
      expect(firstGrammar).toHaveProperty("unit");
    });
  });

  describe("verbs", () => {
    it("should list all verbs", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.verbs.list();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      
      // Check first verb structure
      const firstVerb = result[0];
      expect(firstVerb).toHaveProperty("id");
      expect(firstVerb).toHaveProperty("infinitive");
      expect(firstVerb).toHaveProperty("chinese");
      expect(firstVerb).toHaveProperty("group");
      expect(firstVerb).toHaveProperty("je");
      expect(firstVerb).toHaveProperty("tu");
      expect(firstVerb).toHaveProperty("il");
      expect(firstVerb).toHaveProperty("nous");
      expect(firstVerb).toHaveProperty("vous");
      expect(firstVerb).toHaveProperty("ils");
    });

    it("should search verbs by keyword", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.verbs.search({ keyword: "habiter" });

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("texts", () => {
    it("should list all texts", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.texts.list();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("progress", () => {
    it("should get user progress stats", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.progress.stats();

      expect(result).toBeDefined();
      expect(result).toHaveProperty("vocabulary");
      expect(result).toHaveProperty("grammar");
      expect(result).toHaveProperty("text");
      expect(typeof result.vocabulary).toBe("number");
      expect(typeof result.grammar).toBe("number");
      expect(typeof result.text).toBe("number");
    });

    it("should update vocabulary progress", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.progress.update({
        itemType: "vocabulary",
        itemId: 1,
        completed: true,
      });

      expect(result).toBeDefined();
      expect(result).toHaveProperty("success");
      expect(result.success).toBe(true);
    });
  });

  describe("favorites", () => {
    it("should add item to favorites", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.favorites.add({
        itemType: "vocabulary",
        itemId: 1,
      });

      expect(result).toBeDefined();
      expect(result).toHaveProperty("success");
      expect(result.success).toBe(true);
    });

    it("should list user favorites", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.favorites.list();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should remove item from favorites", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // First add an item
      await caller.favorites.add({
        itemType: "vocabulary",
        itemId: 2,
      });

      // Then remove it
      const result = await caller.favorites.remove({
        itemType: "vocabulary",
        itemId: 2,
      });

      expect(result).toBeDefined();
      expect(result).toHaveProperty("success");
      expect(result.success).toBe(true);
    });
  });
});
