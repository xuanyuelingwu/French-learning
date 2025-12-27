import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Loader2, Heart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useMemo } from "react";

export default function Favorites() {
  const { user, isAuthenticated } = useAuth();
  
  const { data: favorites, isLoading } = trpc.favorites.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: allVocabulary } = trpc.vocabulary.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: allGrammar } = trpc.grammar.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const removeFavoriteMutation = trpc.favorites.remove.useMutation();
  const utils = trpc.useUtils();

  const handleRemoveFavorite = async (itemType: "vocabulary" | "grammar", itemId: number) => {
    try {
      await removeFavoriteMutation.mutateAsync({ itemType, itemId });
      toast.success("已取消收藏");
      utils.favorites.list.invalidate();
    } catch (error) {
      toast.error("操作失败");
    }
  };

  // 获取收藏的词汇和语法详情
  const favoriteVocabulary = useMemo(() => {
    if (!favorites || !allVocabulary) return [];
    const vocabFavorites = favorites.filter(f => f.itemType === "vocabulary");
    return vocabFavorites.map(fav => {
      const vocab = allVocabulary.find(v => v.id === fav.itemId);
      return vocab ? { ...vocab, favoriteId: fav.id } : null;
    }).filter(Boolean);
  }, [favorites, allVocabulary]);

  const favoriteGrammar = useMemo(() => {
    if (!favorites || !allGrammar) return [];
    const grammarFavorites = favorites.filter(f => f.itemType === "grammar");
    return grammarFavorites.map(fav => {
      const grammar = allGrammar.find(g => g.id === fav.itemId);
      return grammar ? { ...grammar, favoriteId: fav.id } : null;
    }).filter(Boolean);
  }, [favorites, allGrammar]);

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container py-12">
          <Card>
            <CardContent className="py-12 text-center">
              <h2 className="text-2xl font-bold mb-4">请先登录</h2>
              <p className="text-muted-foreground mb-6">
                登录后可以收藏重点内容
              </p>
              <Button onClick={() => window.location.href = getLoginUrl()}>
                立即登录
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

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
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Heart className="w-10 h-10 text-red-500" fill="currentColor" />
            我的收藏
          </h1>
          <p className="text-muted-foreground">
            共收藏 {favorites?.length || 0} 项内容
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="vocabulary" className="space-y-6">
          <TabsList>
            <TabsTrigger value="vocabulary">
              词汇 ({favoriteVocabulary.length})
            </TabsTrigger>
            <TabsTrigger value="grammar">
              语法 ({favoriteGrammar.length})
            </TabsTrigger>
          </TabsList>

          {/* Vocabulary Favorites */}
          <TabsContent value="vocabulary">
            {favoriteVocabulary.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  还没有收藏任何词汇
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favoriteVocabulary.map((vocab: any) => (
                  <Card key={vocab.id} className="hover:border-primary/50 transition-colors">
                    <CardContent className="pt-6">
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
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {vocab.unit}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {vocab.lesson}
                            </Badge>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFavorite("vocabulary", vocab.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Grammar Favorites */}
          <TabsContent value="grammar">
            {favoriteGrammar.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  还没有收藏任何语法点
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {favoriteGrammar.map((grammar: any) => (
                  <Card key={grammar.id} className="hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2 flex-wrap">
                            <Badge variant="secondary">{grammar.unit}</Badge>
                            <span>{grammar.title}</span>
                          </CardTitle>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFavorite("grammar", grammar.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {grammar.content && (
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                            {grammar.content}
                          </p>
                        )}
                        {grammar.examples && (
                          <div className="p-3 rounded-lg bg-muted/50">
                            <p className="french-text text-sm">
                              {grammar.examples.split('\n')[0]}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
