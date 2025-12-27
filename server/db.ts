import { eq, and, or, like, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  vocabulary, 
  grammar, 
  verbConjugation, 
  texts, 
  learningProgress, 
  favorites,
  type Vocabulary,
  type Grammar,
  type VerbConjugation,
  type Text,
  type LearningProgress,
  type Favorite
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ========== 词汇相关查询 ==========

/**
 * 获取所有词汇，支持按单元和课文筛选
 */
export async function getVocabulary(params?: { unit?: string; lesson?: string }) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(vocabulary);
  
  if (params?.unit && params?.lesson) {
    query = query.where(and(
      eq(vocabulary.unit, params.unit),
      eq(vocabulary.lesson, params.lesson)
    )) as any;
  } else if (params?.unit) {
    query = query.where(eq(vocabulary.unit, params.unit)) as any;
  }

  return await query;
}

/**
 * 搜索词汇（支持法语、中文、词性搜索）
 */
export async function searchVocabulary(keyword: string) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(vocabulary).where(
    or(
      like(vocabulary.french, `%${keyword}%`),
      like(vocabulary.chinese, `%${keyword}%`),
      like(vocabulary.partOfSpeech, `%${keyword}%`)
    )
  );
}

/**
 * 根据ID获取词汇
 */
export async function getVocabularyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(vocabulary).where(eq(vocabulary.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ========== 语法相关查询 ==========

/**
 * 获取所有语法点，支持按类别筛选
 */
export async function getGrammar(params?: { category?: string; unit?: string }) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(grammar).orderBy(asc(grammar.order));
  
  if (params?.category && params?.unit) {
    query = query.where(and(
      eq(grammar.category, params.category),
      eq(grammar.unit, params.unit)
    )) as any;
  } else if (params?.category) {
    query = query.where(eq(grammar.category, params.category)) as any;
  } else if (params?.unit) {
    query = query.where(eq(grammar.unit, params.unit)) as any;
  }

  return await query;
}

/**
 * 获取所有语法分类
 */
export async function getGrammarCategories() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({ category: grammar.category }).from(grammar).groupBy(grammar.category);
  return result.map(r => r.category);
}

/**
 * 根据ID获取语法点
 */
export async function getGrammarById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(grammar).where(eq(grammar.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ========== 动词变位相关查询 ==========

/**
 * 获取所有动词变位，支持按组筛选
 */
export async function getVerbConjugations(group?: "first" | "second" | "third") {
  const db = await getDb();
  if (!db) return [];

  if (group) {
    return await db.select().from(verbConjugation).where(eq(verbConjugation.group, group));
  }
  
  return await db.select().from(verbConjugation);
}

/**
 * 搜索动词变位
 */
export async function searchVerbs(keyword: string) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(verbConjugation).where(
    or(
      like(verbConjugation.verb, `%${keyword}%`),
      like(verbConjugation.chinese, `%${keyword}%`)
    )
  );
}

/**
 * 根据ID获取动词变位
 */
export async function getVerbById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(verbConjugation).where(eq(verbConjugation.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ========== 课文相关查询 ==========

/**
 * 获取所有课文，支持按单元和课文筛选
 */
export async function getTexts(params?: { unit?: string; lesson?: string }) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(texts).orderBy(asc(texts.order));
  
  if (params?.unit && params?.lesson) {
    query = query.where(and(
      eq(texts.unit, params.unit),
      eq(texts.lesson, params.lesson)
    )) as any;
  } else if (params?.unit) {
    query = query.where(eq(texts.unit, params.unit)) as any;
  }

  return await query;
}

/**
 * 根据ID获取课文
 */
export async function getTextById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(texts).where(eq(texts.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ========== 学习进度相关查询 ==========

/**
 * 获取用户的学习进度
 */
export async function getUserProgress(userId: number, itemType?: "vocabulary" | "grammar" | "text") {
  const db = await getDb();
  if (!db) return [];

  if (itemType) {
    return await db.select().from(learningProgress).where(
      and(
        eq(learningProgress.userId, userId),
        eq(learningProgress.itemType, itemType)
      )
    );
  }

  return await db.select().from(learningProgress).where(eq(learningProgress.userId, userId));
}

/**
 * 记录或更新学习进度
 */
export async function upsertProgress(userId: number, itemType: "vocabulary" | "grammar" | "text", itemId: number, completed: boolean) {
  const db = await getDb();
  if (!db) return;

  const existing = await db.select().from(learningProgress).where(
    and(
      eq(learningProgress.userId, userId),
      eq(learningProgress.itemType, itemType),
      eq(learningProgress.itemId, itemId)
    )
  ).limit(1);

  if (existing.length > 0) {
    await db.update(learningProgress)
      .set({ completed, lastStudiedAt: new Date() })
      .where(eq(learningProgress.id, existing[0].id));
  } else {
    await db.insert(learningProgress).values({
      userId,
      itemType,
      itemId,
      completed,
      lastStudiedAt: new Date()
    });
  }
}

/**
 * 获取用户学习统计
 */
export async function getUserStats(userId: number) {
  const db = await getDb();
  if (!db) return { vocabulary: 0, grammar: 0, text: 0 };

  const progress = await getUserProgress(userId);
  
  return {
    vocabulary: progress.filter(p => p.itemType === "vocabulary" && p.completed).length,
    grammar: progress.filter(p => p.itemType === "grammar" && p.completed).length,
    text: progress.filter(p => p.itemType === "text" && p.completed).length
  };
}

// ========== 收藏相关查询 ==========

/**
 * 获取用户的收藏
 */
export async function getUserFavorites(userId: number, itemType?: "vocabulary" | "grammar") {
  const db = await getDb();
  if (!db) return [];

  if (itemType) {
    return await db.select().from(favorites).where(
      and(
        eq(favorites.userId, userId),
        eq(favorites.itemType, itemType)
      )
    ).orderBy(desc(favorites.createdAt));
  }

  return await db.select().from(favorites).where(eq(favorites.userId, userId)).orderBy(desc(favorites.createdAt));
}

/**
 * 添加收藏
 */
export async function addFavorite(userId: number, itemType: "vocabulary" | "grammar", itemId: number) {
  const db = await getDb();
  if (!db) return;

  // 检查是否已收藏
  const existing = await db.select().from(favorites).where(
    and(
      eq(favorites.userId, userId),
      eq(favorites.itemType, itemType),
      eq(favorites.itemId, itemId)
    )
  ).limit(1);

  if (existing.length === 0) {
    await db.insert(favorites).values({
      userId,
      itemType,
      itemId
    });
  }
}

/**
 * 删除收藏
 */
export async function removeFavorite(userId: number, itemType: "vocabulary" | "grammar", itemId: number) {
  const db = await getDb();
  if (!db) return;

  await db.delete(favorites).where(
    and(
      eq(favorites.userId, userId),
      eq(favorites.itemType, itemType),
      eq(favorites.itemId, itemId)
    )
  );
}

/**
 * 检查是否已收藏
 */
export async function isFavorited(userId: number, itemType: "vocabulary" | "grammar", itemId: number) {
  const db = await getDb();
  if (!db) return false;

  const result = await db.select().from(favorites).where(
    and(
      eq(favorites.userId, userId),
      eq(favorites.itemType, itemType),
      eq(favorites.itemId, itemId)
    )
  ).limit(1);

  return result.length > 0;
}
