import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import { Search, Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Vocabulary() {
  const { isAuthenticated } = useAuth();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<string>("all");
  const [selectedLesson, setSelectedLesson] = useState<string>("all");

  // 获取词汇数据
  const { data: allVocabulary, isLoading } = trpc.vocabulary.list.useQuery();
  
  // 获取收藏数据
  const { data: favorites } = trpc.favorites.list.useQuery(
    { itemType: "vocabulary" },
    { enabled: isAuthenticated }
  );

  // 添加/删除收藏
  const addFavoriteMutation = trpc.favorites.add.useMutation();
  const removeFavoriteMutation = trpc.favorites.remove.useMutation();
  const utils = trpc.useUtils();

  const handleToggleFavorite = async (vocabId: number, isFavorited: boolean) => {
    if (!isAuthenticated) {
      toast.error("请先登录");
      return;
    }

    try {
      if (isFavorited) {
        await removeFavoriteMutation.mutateAsync({
          itemType: "vocabulary",
          itemId: vocabId
        });
        toast.success("已取消收藏");
      } else {
        await addFavoriteMutation.mutateAsync({
          itemType: "vocabulary",
          itemId: vocabId
        });
        toast.success("已添加到收藏");
      }
      utils.favorites.list.invalidate();
    } catch (error) {
      toast.error("操作失败");
    }
  };

  // 筛选和搜索逻辑
  const filteredVocabulary = useMemo(() => {
    if (!allVocabulary) return [];

    let filtered = allVocabulary;

    // 按单元筛选
    if (selectedUnit !== "all") {
      filtered = filtered.filter(v => v.unit === selectedUnit);
    }

    // 按课文筛选
    if (selectedLesson !== "all") {
      filtered = filtered.filter(v => v.lesson === selectedLesson);
    }

    // 搜索
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(v =>
        v.french.toLowerCase().includes(keyword) ||
        v.chinese.toLowerCase().includes(keyword) ||
        v.partOfSpeech?.toLowerCase().includes(keyword)
      );
    }

    return filtered;
  }, [allVocabulary, selectedUnit, selectedLesson, searchKeyword]);

  // 按课文分组
  const groupedByLesson = useMemo(() => {
    const groups: Record<string, typeof filteredVocabulary> = {};
    filteredVocabulary.forEach(vocab => {
      const key = `${vocab.unit}-${vocab.lesson}`;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(vocab);
    });
    return groups;
  }, [filteredVocabulary]);

  const favoriteIds = useMemo(() => {
    return new Set(favorites?.map(f => f.itemId) || []);
  }, [favorites]);

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">词汇库</h1>
          <p className="text-muted-foreground">
            第一、二单元共 {allVocabulary?.length || 0} 个词汇
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="搜索法语、中文或词性..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <Tabs value={selectedUnit} onValueChange={setSelectedUnit}>
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="all">全部单元</TabsTrigger>
                  <TabsTrigger value="U1">第一单元</TabsTrigger>
                  <TabsTrigger value="U2">第二单元</TabsTrigger>
                </TabsList>
              </Tabs>

              {selectedUnit !== "all" && (
                <Tabs value={selectedLesson} onValueChange={setSelectedLesson}>
                  <TabsList className="w-full justify-start flex-wrap h-auto">
                    <TabsTrigger value="all">全部课文</TabsTrigger>
                    <TabsTrigger value="L1">Leçon 1</TabsTrigger>
                    <TabsTrigger value="L2">Leçon 2</TabsTrigger>
                    <TabsTrigger value="L3">Leçon 3</TabsTrigger>
                    <TabsTrigger value="L4">Leçon 4</TabsTrigger>
                    <TabsTrigger value="L5">Leçon 5</TabsTrigger>
                  </TabsList>
                </Tabs>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Vocabulary List */}
        {filteredVocabulary.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              没有找到匹配的词汇
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedByLesson).map(([key, vocabs]) => {
              const [unit, lesson] = key.split("-");
              return (
                <Card key={key}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">{unit}</Badge>
                      <Badge variant="outline">{lesson}</Badge>
                      <span className="text-muted-foreground text-sm font-normal ml-2">
                        ({vocabs.length} 个词汇)
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {vocabs.map((vocab) => {
                        const isFavorited = favoriteIds.has(vocab.id);
                        return (
                          <div
                            key={vocab.id}
                            className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors group"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="french-text text-lg font-medium">
                                    {vocab.french}
                                  </span>
                                  {vocab.partOfSpeech && (
                                    <Badge variant="secondary" className="text-xs">
                                      {vocab.partOfSpeech}
                                    </Badge>
                                  )}
                                </div>
                                {vocab.phonetic && (
                                  <div className="phonetic text-sm mb-1">
                                    [{vocab.phonetic}]
                                  </div>
                                )}
                                <div className="text-sm text-foreground">
                                  {vocab.chinese}
                                </div>
                                {vocab.exampleFr && (
                                  <div className="mt-2 pt-2 border-t border-border/50">
                                    <div className="text-sm french-text text-muted-foreground italic">
                                      {vocab.exampleFr}
                                    </div>
                                    {vocab.exampleZh && (
                                      <div className="text-xs text-muted-foreground mt-1">
                                        {vocab.exampleZh}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleToggleFavorite(vocab.id, isFavorited)}
                                className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                                  isFavorited ? "opacity-100 text-red-500" : ""
                                }`}
                              >
                                <Heart
                                  className="w-4 h-4"
                                  fill={isFavorited ? "currentColor" : "none"}
                                />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
