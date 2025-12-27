import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // 词汇相关API
  vocabulary: router({
    // 获取词汇列表
    list: publicProcedure
      .input(z.object({
        unit: z.string().optional(),
        lesson: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.getVocabulary(input);
      }),
    
    // 搜索词汇
    search: publicProcedure
      .input(z.object({
        keyword: z.string().min(1),
      }))
      .query(async ({ input }) => {
        return await db.searchVocabulary(input.keyword);
      }),
    
    // 获取单个词汇
    getById: publicProcedure
      .input(z.object({
        id: z.number(),
      }))
      .query(async ({ input }) => {
        return await db.getVocabularyById(input.id);
      }),
  }),

  // 语法相关API
  grammar: router({
    // 获取语法点列表
    list: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        unit: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.getGrammar(input);
      }),
    
    // 获取语法分类
    categories: publicProcedure.query(async () => {
      return await db.getGrammarCategories();
    }),
    
    // 获取单个语法点
    getById: publicProcedure
      .input(z.object({
        id: z.number(),
      }))
      .query(async ({ input }) => {
        return await db.getGrammarById(input.id);
      }),
  }),

  // 动词变位相关API
  verbs: router({
    // 获取动词变位列表
    list: publicProcedure
      .input(z.object({
        group: z.enum(["first", "second", "third"]).optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.getVerbConjugations(input?.group);
      }),
    
    // 搜索动词
    search: publicProcedure
      .input(z.object({
        keyword: z.string().min(1),
      }))
      .query(async ({ input }) => {
        return await db.searchVerbs(input.keyword);
      }),
    
    // 获取单个动词变位
    getById: publicProcedure
      .input(z.object({
        id: z.number(),
      }))
      .query(async ({ input }) => {
        return await db.getVerbById(input.id);
      }),
  }),

  // 课文相关API
  texts: router({
    // 获取课文列表
    list: publicProcedure
      .input(z.object({
        unit: z.string().optional(),
        lesson: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.getTexts(input);
      }),
    
    // 获取单个课文
    getById: publicProcedure
      .input(z.object({
        id: z.number(),
      }))
      .query(async ({ input }) => {
        return await db.getTextById(input.id);
      }),
  }),

  // 学习进度相关API（需要登录）
  progress: router({
    // 获取用户学习进度
    list: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar", "text"]).optional(),
      }).optional())
      .query(async ({ ctx, input }) => {
        return await db.getUserProgress(ctx.user.id, input?.itemType);
      }),
    
    // 获取学习统计
    stats: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserStats(ctx.user.id);
    }),
    
    // 更新学习进度
    update: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar", "text"]),
        itemId: z.number(),
        completed: z.boolean(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.upsertProgress(ctx.user.id, input.itemType, input.itemId, input.completed);
        return { success: true };
      }),
  }),

  // 收藏相关API（需要登录）
  favorites: router({
    // 获取用户收藏
    list: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar"]).optional(),
      }).optional())
      .query(async ({ ctx, input }) => {
        return await db.getUserFavorites(ctx.user.id, input?.itemType);
      }),
    
    // 添加收藏
    add: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar"]),
        itemId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.addFavorite(ctx.user.id, input.itemType, input.itemId);
        return { success: true };
      }),
    
    // 删除收藏
    remove: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar"]),
        itemId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.removeFavorite(ctx.user.id, input.itemType, input.itemId);
        return { success: true };
      }),
    
    // 检查是否已收藏
    check: protectedProcedure
      .input(z.object({
        itemType: z.enum(["vocabulary", "grammar"]),
        itemId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        return await db.isFavorited(ctx.user.id, input.itemType, input.itemId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
