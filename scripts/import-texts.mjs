import { drizzle } from "drizzle-orm/mysql2";
import { texts } from "../drizzle/schema.ts";
import dotenv from "dotenv";

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

const textsData = [
  // Unité 1 - Leçon 1
  {
    unit: "U1",
    lesson: "L1",
    title: "Rencontres",
    titleZh: "相遇",
    section: "A",
    frenchText: `Lundi 4 Mai
Paris
Un accident, avenue des Champs-Élysées. Nicolas Legrand rencontre un musicien.
Excusez-moi ! Monsieur !
Oh, ça va… Tiens ! Vous êtes musicien ?
Oui.
Moi, je suis chanteur. Je m'appelle Nicolas Legrand.
Nicolas Legrand… Je connais !`,
    chineseText: `五月四日周一
巴黎
巴黎，一起意外，(发生在)香舍丽舍大街。Nicolas Legrand 遇见了一个音乐家。
对不起，先生！
啊，没关系。天哪，您是一位音乐家？
是的
我是一名歌手，我叫 Nicolas Legrand。
Nicolas Legrand…我认识！`,
  },
  {
    unit: "U1",
    lesson: "L1",
    title: "Rencontres",
    titleZh: "相遇",
    section: "B",
    frenchText: `Mardi 5 MAI
Paris. Rue Mouffetard.
Sylvie Roman rencontre une amie.
Sylvie ! Sylvie !
Bonjour Valérie ! Comment ça va ?
Ça va. Et toi ? Tu habites le quartier ?
Oui. Rue Mouffetard. Au 10.
C'est formidable ! J'habite place Monge.
Au revoir ! À bientôt !
Au revoir !`,
    chineseText: `5月5日星期二
巴黎，穆夫达街。
Sylvie Roman 遇见了一位朋友。
Sylvie ! Sylvie !
你好，Valérie !最近过得怎么样？
不错，你呢？你住在这个区吗？
是的，Mouffetard 街 10 号。
太好了，我住在蒙日广场。
再见，不久以后见！
再见！`,
  },
  // Unité 1 - Leçon 2
  {
    unit: "U1",
    lesson: "L2",
    title: "Sympathies",
    titleZh: "好感",
    section: "A",
    frenchText: `Samedi 9 Mai
Paris. L'appartement de Sylvie.
Qui est-ce ?
C'est Nicolas Legrand, un ami.
Nicolas Legrand, le chanteur ?
Oui.
Tu connais Nicolas Legrand ?
Oui, je connais bien Nicolas Legrand.
Et... vous êtes très amis ?
Oui et non. Nicolas est un artiste. Tu comprends.
Sylvie ! Je voudrais rencontrer Nicolas...
Dimanche 17 Mai
Paris. Un café. Valérie rencontre Nicolas.`,
    chineseText: `5月9日星期六
巴黎，Sylvie 的公寓。
这是谁？
这是 Nicolas Legrand,我的一位朋友。
Nicolas Legrand,那个歌手？
是的。
你认识 Nicolas Legrand?
是的，我和 Nicolas Legrand 挺熟的。
那...你们是很好的朋友吗？
不好说，Nicolas 是一个艺术家，你懂的。
Sylvie ! 我想要和 Nicolas 见面。
5月17日，星期天
巴黎。一家咖啡馆，Valérie 和 Nicolas 见面。`,
  },
  {
    unit: "U1",
    lesson: "L2",
    title: "Sympathies",
    titleZh: "好感",
    section: "B",
    frenchText: `Mercredi 20 Mai
Paris. Le Café de la Paix.
Tiens ! La photo du concert !
La jolie fille, qui est-ce ?
Je ne sais pas.
Une spectatrice...
Et ça... qu'est-ce que c'est ? Un cadeau ?`,
    chineseText: `5月20日，星期三
巴黎，和平咖啡店。
瞧！演唱会的照片！
这个漂亮女生是谁？
我不知道。
是一个（女）观众吧…
那这个呢...这是什么？一份礼物？`,
  },
  {
    unit: "U1",
    lesson: "L2",
    title: "Sympathies",
    titleZh: "好感",
    section: "C",
    frenchText: `Dimanche 24 Mai
Paris. Une rue du Quartier latin. Roland rencontre Sylvie, Nicolas et Valérie.
Lundi 25 Mai
Paris. L'appartement de Roland.
Roland voudrait rencontrer Valérie.
Allô, Nicolas?
Bonjour ! C'est Roland Brunot. Excusez-moi. Vous travaillez ?
Non, je ne travaille pas. J'écoute des disques.
S'il vous plaît, je voudrais savoir... L'amie de Sylvie, comment elle s'appelle ?`,
    chineseText: `5月24日，星期天
巴黎，拉丁区的一条街上，Roland 遇见了 Sylvie, Nicolas 和 Valérie。
5月25日,星期一
巴黎，Roland 的公寓里。
Roland 想要见 Valérie。
你好，是 Nicolas 吗？
你好，我是 Roland Brunot。不好意思打扰了，您在工作吗？
不，我没在工作。我在听唱片。
麻烦您了，我想知道…Sylvie 的那位朋友，她叫什么？`,
  },
  // Unité 1 - Leçon 3
  {
    unit: "U1",
    lesson: "L3",
    title: "Goût et préférences",
    titleZh: "喜爱和偏好",
    section: "A",
    frenchText: `Mardi 26 Mai
Paris. Au restaurant.
Nicolas fait des projets de week-end.
Tu es libre dimanche ?
Oui.
Qu'est-ce qu'on fait ? Est-ce qu'on va à la campagne ?
Je suis fatiguée. Je préfère rester à Paris.
Alors, voici le programme : une partie de tennis, un bon film, un bon restaurant, puis... on va danser!
D'accord pour le cinéma et le restaurant. Mais pas d'accord pour le tennis et la discothèque !
Sylvie, tu n'es pas très amusante.`,
    chineseText: `5月26日，星期二
巴黎，在餐厅里。
Nicolas 在做周末计划。
你星期天有空吗？
有。
我们做什么呢？我们去乡下？
我累了，我更想待在巴黎。
那么，计划是这样的：一局网球，一部好电影，一家好餐馆，然后.....我们去跳舞！
我同意去影院和餐厅，网球和迪厅还是算了吧。
Sylvie,你真无趣。`,
  },
  {
    unit: "U1",
    lesson: "L3",
    title: "Goût et préférences",
    titleZh: "喜爱和偏好",
    section: "B",
    frenchText: `Mercredi 27 Mai
Paris. À la piscine.
Roland invite Valérie.
Valérie ! Je vais à l'opéra vendredi. J'ai deux billets. Vous venez ?
Merci. Vous êtes gentil. Mais, je déteste l'opéra!
Vous aimez la musique classique ? Il y a un concert dimanche à Notre-Dame.
Je suis désolée Roland. Dimanche, je vais chez des amis à la campagne.`,
    chineseText: `5月27日,星期三
巴黎，在游泳池。
Roland（正在）邀请 Valérie。
Valérie ! 我星期五去歌剧院，我有两张票。您来吗？
谢谢，您人真好，但我讨厌歌剧！
您喜欢古典乐吗？星期天在巴黎圣母院有演奏会。
不好意思，Roland，我星期天要去乡下朋友家。`,
  },
  {
    unit: "U1",
    lesson: "L3",
    title: "Goût et préférences",
    titleZh: "喜爱和偏好",
    section: "C",
    frenchText: `Jeudi 28 Mai
Paris. L'appartement de Nicolas. Valérie interviewe Nicolas.`,
    chineseText: `5月28号星期四
巴黎，Nicolas 的公寓。Valérie 采访 Nicolas。`,
  },
  // Unité 1 - Leçon 4
  {
    unit: "U1",
    lesson: "L4",
    title: "Accords et Désaccords",
    titleZh: "一致与不和",
    section: "A",
    frenchText: `Vendredi 6 Juin
Paris. Devant la Comédie-Française.
Sylvie a rendez-vous avec Nicolas.
Tu arrives maintenant !
Je suis en retard ?
La pièce commence à huit heures et demie.
Quelle heure est-il ?
Neuf heures et quart.
Bon. Alors, qu'est-ce qu'on fait ? On entre ? On va dîner ?
Non, je rentre chez moi. Bonne nuit !`,
    chineseText: `6月6日星期五
巴黎。法兰西喜剧院前。
Sylvie 与 Nicolas 有约会。
你现在才到！
我迟到了吗？
这出剧八点半开始。
现在几点了？
九点一刻。
好吧，那我们干什么呢？我们进去，还是去吃晚饭？
不了，我回家了。晚安！`,
  },
  {
    unit: "U1",
    lesson: "L4",
    title: "Accords et Désaccords",
    titleZh: "一致与不和",
    section: "B",
    frenchText: `Paris. Dans une discothèque.
Roland, voulez-vous danser ?
Euh… Je ne sais pas danser le rock.
Eh bien, apprenez ! Regardez Nicolas ! Venez !
Non, je ne peux pas laisser Sylvie !
Attention ! Les femmes n'aiment pas les mauvais danseurs !
Je sais… Je sais…`,
    chineseText: `巴黎 在一家迪斯科舞厅
Roland,您想跳舞吗？
呃......我不会跳摇滚舞。
那就学吧！看看 Nicolas !来吧！
不，我不能丢下 Sylvie！
要当心哦！女人不喜欢差劲的舞者！
我知道... 我知道...`,
  },
  // Unité 1 - Leçon 5
  {
    unit: "U1",
    lesson: "L5",
    title: "Surprises",
    titleZh: "惊喜",
    section: "A",
    frenchText: `Mardi 30 Juin
Paris. Au jardin des Tuileries.
Sylvie, vous êtes triste ?
Non, je rêve...
Ça ne va pas ? Partez en vacances !
Oui. Je pars bientôt sur la Côte d'Azur, chez une amie.
C'est bien. Et puis... Il y a Nicolas, là-bas, en juillet.
Oh ! Vous savez. Nicolas est un ami d'enfance. Il est sympathique. Il est amusant. Mais nous sommes vraiment différents.`,
    chineseText: `6月30日，星期二
巴黎。在杜乐丽花园。
Sylvie,您很难过吗？
没有，我在沉思…
哪里不对劲吗？去度假吧！
嗯，我马上就要去蓝色海岸一位朋友家了。
很好呀。而且…Nicolas 七月也在那！
哦！您知道的，Nicolas 是我发小。他很热情、很风趣。但我们真的很不同。`,
  },
  {
    unit: "U1",
    lesson: "L5",
    title: "Surprises",
    titleZh: "惊喜",
    section: "B",
    frenchText: `Lundi 14 Juillet
Beaulieu. Sur le port.
Regarde ! Tu vois le grand brun, là-bas au restaurant?
Oui, ce n'est pas Nicolas ?
Si. Et la fille, c'est Valérie !
Qu'est-ce qu'on fait ? On y va ?
Bien sûr !`,
    chineseText: `7月14日星期一
博略。在港口。
看！你看见饭店那边的棕色头发高个子的男人了吗？
看见了，这不是 Nicolas 吗？
不（，是 Nicolas）。那个女人，是 Valérie!
我们做什么呢？我们过去吗？
当然！`,
  },
  {
    unit: "U1",
    lesson: "L5",
    title: "Surprises",
    titleZh: "惊喜",
    section: "C",
    frenchText: `Lundi 14 Juillet
Beaulieu. Les quatre amis déjeunent ensemble.
Eh bien, les amis, bon appétit!
Roland, vous avez le temps demain?
Vous pouvez dire « tu ».
D'accord. Tu as le temps demain, pour une interview ?
Une interview ? Je ne suis pas un homme intéressant, moi !
Mais si ! Mais si !`,
    chineseText: `7月14日，星期一。
博略。四位朋友一起吃午饭。
好了，朋友们，祝你们有个好胃口！
Roland 您明天有时间吗？
您可以说"你"。（您可以以"你"称呼我。）
好的，你明天有时间接受一个采访吗？
采访？我不是一个有趣的人！
哦不，不！（你是一个有趣的人！）`,
  },
  // Unité 2 - Leçon 1
  {
    unit: "U2",
    lesson: "L1",
    title: "La maison de campagne",
    titleZh: "乡下的房子",
    section: "A",
    frenchText: `Jeanne et Robert Martin habitent à Orly, entre l'autoroute et l'aéroport de Paris.
C'est le soir.
Des voitures passent sur l'autoroute.
Des avions passent au-dessus de l'immeuble de M. et Mme Martin.
Le bruit est insupportable.
On ne peut pas rester ici !
Regarde le journal !
Il y a une maison à vendre à la campagne.
Où ?
À Broussac. C'est en Bourgogne.
Je connais un peu la région.
Elle est très agréable.
C'est près d'une ville ?
Non. Là-bas, il n'y a pas d'aéroport, pas d'autoroute, pas de bruit!`,
    chineseText: `Jeanne 和 Robert Martin 住在奥利，在高速路和巴黎的机场之间。
现在是晚上。
汽车在高速公路上飞驰。
飞机从马丁夫妇家的大楼上空飞过。
噪音让人难以忍受。
我们不能待在这里了！
看看报纸！
乡下有一所房子正在出售。
在哪？
在普萨克。它在勃艮第。
我对这个大区略知一二。
这个地区很舒适惬意。
它离城市近吗？
不，那里没有机场，没有高速公路，没有噪音！`,
  },
  {
    unit: "U2",
    lesson: "L1",
    title: "La maison de campagne",
    titleZh: "乡下的房子",
    section: "B",
    frenchText: `M. et Mme Martin visitent la maison avec M. Lavigne, le propriétaire.
C'est ici ! À droite, il y a le parc. À gauche, la rivière.
Cet endroit est magnifique !
Jeanne, regarde ces arbres !
Écoute ce silence !
Tu n'aimes pas ?
Si, mais cette maison est un peu isolée.
Pas du tout !
Le village est à 2 kilomètres.
Et moi, j'habite à côté; dans cette maison, au bord de la rivière.
Il y a un bâtiment, derrière la maison. Qu'est-ce que c'est ?
C'est une vieille grange.
M. et Mme Martin achètent la maison.`,
    chineseText: `Martin 夫妇在房主 Lavigne 先生的陪同下参观房子。
就在这里，右边，有一座公园！左边有一条河。
这个地方太棒了！
Jeanne,看看这些树!
感受（聆听）这份宁静！
你不喜欢吗？
喜欢，但这所房子有点偏僻。
一点都不！
村子就在 2 千米远的地方.
我呢，我就住在旁边，在河边的这座房子里。
房子后面还有一幢建筑物。那是什么？
是一个旧谷仓。
Martin 夫妇买下了房子。`,
  },
  // Unité 2 - Leçon 2
  {
    unit: "U2",
    lesson: "L2",
    title: "Repas à Broussac",
    titleZh: "普萨克的饮食",
    section: "A",
    frenchText: `Lundi 9H
M. et Mme Martin arrivent à Broussac.
Lundi Midi
M. et Mme Martin déjeunent au petit restaurant du village.
Voici le menu. Le plat du jour, c'est du lapin à la moutarde.
Alors, je prends un lapin à la moutarde. Et toi ?
Je n'aime pas beaucoup le lapin. Je voudrais une omelette aux champignons, s'il vous plaît.
Comme entrée, qu'est-ce que vous choisissez ? Le pâté de canard est excellent... !
Non, je préfère une salade verte.
Et moi, une salade de tomates.
Vous buvez du vin ?
Non, de l'eau. Une carafe, s'il vous plaît !`,
    chineseText: `星期一,9点
Martin 夫妇抵达普萨克。
星期一中午
Martin 夫妇在村里的一家小餐馆吃午饭。
这是菜单。今日特色菜是芥末酱兔肉。
那我要一份芥末酱兔肉。你呢？
我不太喜欢兔肉。我要一份蘑菇鸡蛋饼吧，谢谢。
你们前菜点什么呢？我们的鸭肉酱很不错！
不了，我更喜欢青菜沙拉。
我呢，（我要）一份番茄沙拉。
你们喝葡萄酒吗？
不，水就好。一(长颈大肚)瓶水，谢谢。`,
  },
  {
    unit: "U2",
    lesson: "L2",
    title: "Repas à Broussac",
    titleZh: "普萨克的饮食",
    section: "B",
    frenchText: `Lundi 14H
Dans un magasin du village. Mme Martin achète un vieux chaudron.
M. Martin achète une serpe pour nettoyer le jardin.
Lundi 16H
M. Martin travaille dans le jardin.
Mme Martin nettoie le vieux chaudron.
Mme Lavigne arrive.
Vous venez dîner avec nous ce soir ?
Je veux bien. Mais nous sommes au régime.
Moi aussi. Je fais un petit repas très simple...
Vous savez, nous ne mangeons pas beaucoup.
Nous ne buvons pas de vin...
Moi non plus.
S'il vous plaît, venez goûter la cuisine de la région !`,
    chineseText: `星期一 14点
在村子的商店里，Martin 夫人买了一口旧锅。
Martin 先生买了一把砍柴刀来打理花园。
星期一 16点
Martin 先生在花园劳作。
Martin 夫人在清理那口旧锅。
Lavigne 夫人过来了。
今晚你们来和我们一起吃晚餐吧？
我非常想去，但我们在节食。
我也是，我就做一顿简单的便饭…
您知道，我们吃得不多…
我们也不喝酒。
我也不喝。
请来尝尝我们当地的菜肴吧！`,
  },
  {
    unit: "U2",
    lesson: "L2",
    title: "Repas à Broussac",
    titleZh: "普萨克的饮食",
    section: "C",
    frenchText: `Lundi 21H
Le petit repas très simple chez M. et Mme Lavigne.
M. Martin, prenez encore quelques escargots !
Non merci. Ils sont très bons. Mais quel repas !
Des charcuteries, du bœuf bourguignon, des escargots !
Alors, ne refusez pas un peu de fromage !
D'accord, mais un petit morceau.
Robert, tu es au régime !
C'est du fromage de chèvre.
J'adore ça!`,
    chineseText: `星期一 21点
Lavigne 夫妇家简单的便饭。
Martin 先生，再吃几个蜗牛吧！
不了，谢谢。蜗牛味道很好。多棒的一餐啊！
猪肉食品、勃艮第牛肉、蜗牛！
那就不要拒绝一点点奶酪吧！
好吧，但只尝一小块。
Robert，你在节食呢！
这是山羊奶酪！
我非常喜欢！`,
  },
  // Unité 2 - Leçon 3
  {
    unit: "U2",
    lesson: "L3",
    title: "Bruits et disparitions",
    titleZh: "噪音和失踪",
    section: "A",
    frenchText: `Lundi 23H
La fin du repas.
Mme Martin et Mme Lavigne bavardent.
Alors, vous êtes contente d'habiter à Broussac ?
Oh oui ! Nous sommes à la retraite et nous cherchons le calme. Le matin on se lève tard, l'après-midi on se repose et le soir on se couche tôt.
M. Martin et M. Lavigne bavardent.
Broussac est un village tranquille, n'est-ce pas ?
Oh, vous savez, la campagne change...
Il se passe des choses bizarres ici.
Tenez ! Regardez le journal...`,
    chineseText: `星期一 23点
晚餐结束。
Martin 夫人和 Lavigne 夫人在闲聊。
这么说，住在普萨克，您满意吗？
当然！我们退休了，我们寻求清净。早上我们起得晚，下午我们休息一下，晚上我们睡得早。
Martin 先生和 Lavigne 先生在闲聊
普萨克是一座宁静的小镇，不是吗？
啊，您知道的，乡下在改变。
这里正发生一些奇怪的事情。
拿着，看看报纸(上写的)…`,
  },
  {
    unit: "U2",
    lesson: "L3",
    title: "Bruits et disparitions",
    titleZh: "噪音和失踪",
    section: "B",
    frenchText: `Mardi 2H du matin
M. et Mme Martin se couchent tard, très fatigués.
Ils dorment mal.
Ils entendent des bruits bizarres.
Écoute ! Tu entends ?
Non, je n'entends rien.
Tu entends quelque chose, toi ?
Oui ! On entend des bruits.
Il y a quelqu'un en bas.
Reste ici.
Je descends.
Robert, j'ai peur !
C'est peut-être un voleur.
Il n'y a personne.
C'est sans doute le vent.`,
    chineseText: `星期二凌晨 2点
Martin 夫妇很晚才睡，很累。
他们睡得不好。
他们听到了奇怪的声响。
听！你听见了吗？
没有，我什么都没听见。
你呢，你听见什么了吗？
是的，我听见了一些噪音。
有人在下面。
待在这。
我下去。
Robert,我害怕！
可能是个小偷。
下面什么人也没有。
可能是风吧。`,
  },
  {
    unit: "U2",
    lesson: "L3",
    title: "Bruits et disparitions",
    titleZh: "噪音和失踪",
    section: "C",
    frenchText: `Mardi 9H
M. et Mme Martin sortent dans le jardin.
Jeanne ! Je ne trouve pas ma serpe !
Cherche sous les arbres, dans ta boîte à outils...
C'est bizarre. Mes autres outils sont là...
Ma montre et mes clés de voiture sont sur la table...
Mon Dieu !
Et mon chaudron ?
Où est mon beau chaudron ?`,
    chineseText: `星期二 9点
Martin 夫妇出来到花园里去。
Jeanne ! 我找不到我的砍柴刀了 ！
在树下，工具箱里找找…
真奇怪，我的其他的工具都在那里…
我的手表和车钥匙也在桌子上…
天哪！
我的锅呢？
我那口漂亮的锅去哪了？`,
  },
  // Unité 2 - Leçon 4
  {
    unit: "U2",
    lesson: "L4",
    title: "Déguisements",
    titleZh: "化妆",
    section: "A",
    frenchText: `Mardi 10H
Dans un magasin du village.
Je voudrais un grand pantalon blanc.
Quelle est ta taille ?
Euh... Ce n'est pas pour moi.
Je voudrais une très grande taille.
Et vous, Madame, qu'est-ce que vous désirez?
Je voudrais du tissu pour faire des rideaux.
Venez par ici. Regardez les couleurs.
Je prends ce pantalon. Je voudrais aussi deux mètres de ruban rouge.
Voilà. C'est tout ?
Oui. Combien ça fait ?
Le ruban coûte 5 F le mètre...
Avec le pantalon, ça fait 150 F...
Je suis peut-être curieuse, mais ce grand pantalon, ce ruban, c'est pour quoi faire ?
Ah ! C'est un secret. Au revoir Mesdames.
Au revoir...
Un peu bizarre, ce garçon ! N'est-ce pas Madame ?`,
    chineseText: `星期二 10点
在村镇的一家商店里。
我想要一条大号白色长裤。
你穿多大码？
呃，不是给我自己的。
我想要一条尺码非常大的。
您呢，女士，您想要什么呢？
我想要做窗帘的布。
到这边来，看看颜色。
我要这条裤子，我还想要两米长的红丝带。
给你。就这些吗？
嗯。多少钱。
丝带每米 5 法郎...
加上裤子，总共 150 法郎。
我可能有点好奇，这条裤子，这丝带是用来干嘛的？
啊！这是个秘密！再见，女士们。
再见。
这个男孩有点奇怪！不是吗女士？`,
  },
  {
    unit: "U2",
    lesson: "L4",
    title: "Déguisements",
    titleZh: "化妆",
    section: "B",
    frenchText: `Mardi 11H
M. Martin est dans son jardin.
Il entend encore les bruits étrangers.
Ces bruits viennent de la grange de M. Lavigne.
M. Martin est curieux.
Il regarde par la fenêtre de la grange.
Des jeunes gens mettent des vêtements bizarres.
A qui est cette ceinture ?
Elle est à moi.
Et ce pantalon, il est aussi à toi ?
Non, il n'est pas à moi.
C'est le pantalon de François.
Chut ! Ne faites pas de bruit !
Il y a des gens dans la maison à côté.
M. Martin entre dans la grange...
Il découvre les personnages des histoires d'Astérix le Gaulois : le petit Astérix, le gros Obélix, le grand prêtre Panoramix avec sa serpe et son chaudron.
Voilà l'explication des bruits et des disparitions.`,
    chineseText: `星期二 11点
Martin 先生在他的花园里。
他还是能听到奇怪的噪音。
这些噪音从 Lavigne 先生的谷仓中传出来。
Martin 先生很好奇。
他透过谷仓的窗户看过去。
一群年轻人穿着奇怪的服装。
这条腰带是谁的？
是我的。
这条裤子呢，也是你的吗？
不，不是我的。
这是 François 的裤子。
嘘！别发出声响。
旁边的房子里有人。
Martin 先生进入了谷仓。
他发现了高卢英雄历险记里的人物：小个子 Astérix, 壮汉 Obélix, 拿着砍柴刀和锅的大祭司 Panoramix.
这就解释了噪音和失踪的原因。`,
  },
  // Unité 2 - Leçon 5
  {
    unit: "U2",
    lesson: "L5",
    title: "Mardi gras",
    titleZh: "封斋前的星期二",
    section: "A",
    frenchText: `Mardi 13H
Les jeunes du village préparent le carnaval.
Dépêchons-nous ! C'est bientôt l'heure du défilé...
Jules, César, assieds-toi ici!
Astérix et Obélix, mettez-vous ici !
Mais où est Obélix ? Il n'est pas là ?
Non, François est malade. Il ne peut pas venir.
C'est une catastrophe ! Qu'est-ce qu'on peut faire sans François ?
J'ai une idée : je vais chercher M. Martin.
M. Martin se déguise.`,
    chineseText: `星期二 13点
村里的年轻人在为狂欢节做准备。
（我们）快点，马上就到游行的时间了！
Jules César,你坐这里！
Astérix, Obélix,你们到这里来！
Obélix 去哪了？他不在这吗？
不在，François 病了，他不能来了。
真是一场灾难！没有 François 我们能做什么？
我有个主意，我去找 Martin 先生。
Martin 先生乔装改扮。`,
  },
  {
    unit: "U2",
    lesson: "L5",
    title: "Mardi gras",
    titleZh: "封斋前的星期二",
    section: "B",
    frenchText: `Mardi 15H
Mme Martin va voir Mme Lavigne.
Qu'est-ce que vous préparez ?
La pâte des crêpes.
C'est mardi gras, aujourd'hui.
Il faut faire des crêpes.
Vous connaissez une bonne recette ?
Oh, c'est facile. Il faut de la farine, des œufs, du lait et du beurre.
On doit ajouter un peu de sucre et une cuillère à café de sel...`,
    chineseText: `星期二 15点
Martin 夫人去看 Lavigne 夫人。
您在准备什么呢？
可丽饼的面糊。
今天是封斋前的星期二。
应该做可丽饼。
您有（知道）一个很棒的菜谱吗？
啊，很简单！需要面粉，鸡蛋，牛奶和黄油。
需要加一点糖和一咖啡勺的盐。`,
  },
];

async function importTexts() {
  console.log("开始导入课文数据...");
  
  for (const text of textsData) {
    await db.insert(texts).values(text);
    console.log(`✓ 导入 ${text.unit} ${text.lesson} - ${text.title} (${text.textSection})`);
  }
  
  console.log(`\n成功导入 ${textsData.length} 篇课文！`);
  process.exit(0);
}

importTexts().catch((error) => {
  console.error("导入失败:", error);
  process.exit(1);
});
