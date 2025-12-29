import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, index } from "drizzle-orm/mysql-core";

/**
 * 用户表
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * 词汇表 - 存储所有法语词汇
 */
export const vocabulary = mysqlTable("vocabulary", {
  id: int("id").autoincrement().primaryKey(),
  unit: varchar("unit", { length: 10 }).notNull(), // U1, U2
  lesson: varchar("lesson", { length: 10 }).notNull(), // L1, L2, L3, L4, L5
  french: varchar("french", { length: 200 }).notNull(), // 法语单词
  partOfSpeech: varchar("partOfSpeech", { length: 50 }), // 词性: n.m., n.f., v.t., adj., adv., etc.
  chinese: text("chinese").notNull(), // 中文释义
  phonetic: varchar("phonetic", { length: 100 }), // 音标
  exampleFr: text("exampleFr"), // 法语例句
  exampleZh: text("exampleZh"), // 中文例句翻译
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  unitIdx: index("unit_idx").on(table.unit),
  lessonIdx: index("lesson_idx").on(table.lesson),
  frenchIdx: index("french_idx").on(table.french),
}));

export type Vocabulary = typeof vocabulary.$inferSelect;
export type InsertVocabulary = typeof vocabulary.$inferInsert;

/**
 * 语法点表 - 存储语法规则和说明
 */
export const grammar = mysqlTable("grammar", {
  id: int("id").autoincrement().primaryKey(),
  category: varchar("category", { length: 50 }).notNull(), // 分类: 动词变位, 倒装句, 命令式, 疑问句, etc.
  title: varchar("title", { length: 200 }).notNull(), // 标题
  content: text("content").notNull(), // 详细说明
  examples: text("examples"), // 例句（JSON格式存储）
  unit: varchar("unit", { length: 10 }), // 关联单元
  lesson: varchar("lesson", { length: 10 }), // 关联课文
  order: int("order").default(0), // 排序
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  categoryIdx: index("category_idx").on(table.category),
  unitIdx: index("grammar_unit_idx").on(table.unit),
}));

export type Grammar = typeof grammar.$inferSelect;
export type InsertGrammar = typeof grammar.$inferInsert;

/**
 * 动词变位表 - 存储动词变位详情
 */
export const verbConjugation = mysqlTable("verb_conjugation", {
  id: int("id").autoincrement().primaryKey(),
  verb: varchar("verb", { length: 100 }).notNull(), // 动词原形
  chinese: varchar("chinese", { length: 200 }).notNull(), // 中文意思
  group: mysqlEnum("group", ["first", "second", "third"]).notNull(), // 第一、二、三组
  je: varchar("je", { length: 100 }),
  tu: varchar("tu", { length: 100 }),
  il: varchar("il", { length: 100 }),
  nous: varchar("nous", { length: 100 }),
  vous: varchar("vous", { length: 100 }),
  ils: varchar("ils", { length: 100 }),
  notes: text("notes"), // 特殊说明
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  verbIdx: index("verb_idx").on(table.verb),
  groupIdx: index("group_idx").on(table.group),
}));

export type VerbConjugation = typeof verbConjugation.$inferSelect;
export type InsertVerbConjugation = typeof verbConjugation.$inferInsert;

/**
 * 课文表 - 存储课文原文和翻译
 */
export const texts = mysqlTable("texts", {
  id: int("id").autoincrement().primaryKey(),
  unit: varchar("unit", { length: 10 }).notNull(), // U1, U2
  lesson: varchar("lesson", { length: 10 }).notNull(), // L1, L2, L3, L4, L5
  section: varchar("section", { length: 10 }), // A, B, C (课文分段)
  title: varchar("title", { length: 200 }), // 课文标题
  frenchText: text("frenchText").notNull(), // 法语原文
  chineseText: text("chineseText").notNull(), // 中文翻译
  order: int("order").default(0), // 排序
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  unitLessonIdx: index("unit_lesson_idx").on(table.unit, table.lesson),
}));

export type Text = typeof texts.$inferSelect;
export type InsertText = typeof texts.$inferInsert;

/**
 * 学习进度表 - 记录用户学习进度
 */
export const learningProgress = mysqlTable("learning_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemType: mysqlEnum("itemType", ["vocabulary", "grammar", "text"]).notNull(), // 学习项类型
  itemId: int("itemId").notNull(), // 学习项ID
  completed: boolean("completed").default(false).notNull(), // 是否完成
  lastStudiedAt: timestamp("lastStudiedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userItemIdx: index("user_item_idx").on(table.userId, table.itemType, table.itemId),
}));

export type LearningProgress = typeof learningProgress.$inferSelect;
export type InsertLearningProgress = typeof learningProgress.$inferInsert;

/**
 * 收藏表 - 用户收藏的词汇和语法点
 */
export const favorites = mysqlTable("favorites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemType: mysqlEnum("itemType", ["vocabulary", "grammar"]).notNull(), // 收藏项类型
  itemId: int("itemId").notNull(), // 收藏项ID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userItemIdx: index("favorite_user_item_idx").on(table.userId, table.itemType, table.itemId),
}));

export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = typeof favorites.$inferInsert;
