import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress as ProgressBar } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Loader2, BookText, Languages, FileText } from "lucide-react";

export default function Progress() {
  const { user, isAuthenticated } = useAuth();
  
  const { data: stats, isLoading } = trpc.progress.stats.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container py-12">
          <Card>
            <CardContent className="py-12 text-center">
              <h2 className="text-2xl font-bold mb-4">请先登录</h2>
              <p className="text-muted-foreground mb-6">
                登录后可以追踪您的学习进度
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

  const totalVocabulary = 424;
  const totalGrammar = 13;
  const totalTexts = 0; // 暂无课文数据

  const vocabularyProgress = stats ? (stats.vocabulary / totalVocabulary) * 100 : 0;
  const grammarProgress = stats ? (stats.grammar / totalGrammar) * 100 : 0;
  const textProgress = totalTexts > 0 && stats ? (stats.text / totalTexts) * 100 : 0;

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">学习进度</h1>
          <p className="text-muted-foreground">
            追踪您的学习进展
          </p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BookText className="w-4 h-4" />
                词汇学习
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-bold">{stats?.vocabulary || 0}</span>
                  <span className="text-sm text-muted-foreground">/ {totalVocabulary}</span>
                </div>
                <ProgressBar value={vocabularyProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  已完成 {vocabularyProgress.toFixed(1)}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Languages className="w-4 h-4" />
                语法学习
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-bold">{stats?.grammar || 0}</span>
                  <span className="text-sm text-muted-foreground">/ {totalGrammar}</span>
                </div>
                <ProgressBar value={grammarProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  已完成 {grammarProgress.toFixed(1)}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" />
                课文学习
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-bold">{stats?.text || 0}</span>
                  <span className="text-sm text-muted-foreground">/ {totalTexts}</span>
                </div>
                <ProgressBar value={textProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {totalTexts > 0 ? `已完成 ${textProgress.toFixed(1)}%` : "暂无课文"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Motivational Message */}
        <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardContent className="py-8">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">
                {vocabularyProgress > 80 ? "太棒了！" : vocabularyProgress > 50 ? "继续加油！" : "开始学习吧！"}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {vocabularyProgress > 80 
                  ? "您已经掌握了大部分内容，继续保持这个势头！" 
                  : vocabularyProgress > 50
                  ? "您已经完成了一半的学习内容，坚持下去就能看到成果！"
                  : "开始您的法语学习之旅，每天进步一点点！"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
