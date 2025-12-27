import { drizzle } from "drizzle-orm/mysql2";
import { vocabulary, grammar, verbConjugation, texts } from "../drizzle/schema.js";
import dotenv from "dotenv";

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

// 词汇数据 - 从课文词汇PDF整理
const vocabularyData = [
  // U1L1 - Texte A
  { unit: "U1", lesson: "L1", french: "lundi", partOfSpeech: "n.m.", chinese: "星期一", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "quatre", partOfSpeech: "n.m.inv.", chinese: "四，四号", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "mai", partOfSpeech: "n.m.", chinese: "五月", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "un / une", partOfSpeech: "art.indéf.", chinese: "（不定冠词）一个", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "accident", partOfSpeech: "n.m.", chinese: "事故", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "avenue des Champs-Élysées", partOfSpeech: "", chinese: "香榭丽舍大街", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Nicolas", partOfSpeech: "", chinese: "（男性人名）尼古拉", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "rencontrer", partOfSpeech: "v.t.", chinese: "遇见，碰见", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "musicien / musicienne", partOfSpeech: "n.", chinese: "音乐家", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "excusez-moi", partOfSpeech: "", chinese: "对不起，请求原谅", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "monsieur", partOfSpeech: "n.m.", chinese: "先生", phonetic: "[məsjø]" },
  { unit: "U1", lesson: "L1", french: "ça va", partOfSpeech: "", chinese: "没事，没关系", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "tiens", partOfSpeech: "interj.", chinese: "（表示惊讶）啊", phonetic: "[tjɛ̃]" },
  { unit: "U1", lesson: "L1", french: "vous", partOfSpeech: "pro.per.", chinese: "您，你们", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "vous êtes", partOfSpeech: "", chinese: "您是，你们是", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "être", partOfSpeech: "v.", chinese: "是", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "oui", partOfSpeech: "adv.", chinese: "是的", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "moi", partOfSpeech: "pro.per.", chinese: "重读人称代词（第一人称单数）", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "je", partOfSpeech: "pro.per.", chinese: "我", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "je suis", partOfSpeech: "", chinese: "我是", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "chanteur / chanteuse", partOfSpeech: "n.", chinese: "歌唱者, 歌手", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Je m'appelle", partOfSpeech: "", chinese: "我叫", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "s'appeler", partOfSpeech: "v.pr.", chinese: "叫…名字", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "je connais", partOfSpeech: "", chinese: "我知道", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "connaître", partOfSpeech: "v.t.", chinese: "知道， 认得", phonetic: "" },
  
  // U1L1 - Texte C
  { unit: "U1", lesson: "L1", french: "mardi", partOfSpeech: "n.m.", chinese: "星期二", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "cinq", partOfSpeech: "n.m.inv.", chinese: "五，五号", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "rue", partOfSpeech: "n.f.", chinese: "街, 街道", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "rue Mouffetard", partOfSpeech: "", chinese: "穆夫达街", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Sylvie", partOfSpeech: "", chinese: "（女性人名） 希尔薇", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "ami, e", partOfSpeech: "n.", chinese: "朋友", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Valérie", partOfSpeech: "", chinese: "（女性人名） 瓦莱丽", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "comment", partOfSpeech: "adv.", chinese: "如何， 怎样", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Comment ça va?", partOfSpeech: "", chinese: "（问候语）最近怎么样？", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Ça va.", partOfSpeech: "", chinese: "不错，挺好的", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "toi", partOfSpeech: "pro.per.", chinese: "重读人称代词（第二人称单数）", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "Et toi?", partOfSpeech: "", chinese: "你呢？", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "quartier", partOfSpeech: "n.m", chinese: "街区，行政区，地区", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "formidable", partOfSpeech: "a.", chinese: "美妙的，精彩的，了不起的", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "place", partOfSpeech: "n.f", chinese: "广场", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "place Monge", partOfSpeech: "", chinese: "蒙日广场", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "bientôt", partOfSpeech: "adv.", chinese: "不久， 马上", phonetic: "" },
  { unit: "U1", lesson: "L1", french: "à bientôt", partOfSpeech: "", chinese: "回头见，不久以后见", phonetic: "" },

  // U1L2 - Texte A
  { unit: "U1", lesson: "L2", french: "samedi", partOfSpeech: "n.m.", chinese: "星期六", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "appartement", partOfSpeech: "n.m.inv.", chinese: "公寓", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "de", partOfSpeech: "prep.", chinese: "（表示所属、限定）…的", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "qui", partOfSpeech: "pron.interr.", chinese: "（疑问代词）谁", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "ce", partOfSpeech: "pron.dém.", chinese: "这", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "Qui est-ce ?", partOfSpeech: "", chinese: "这（位）是谁？", phonetic: "[ki-ɛs]" },
  { unit: "U1", lesson: "L2", french: "bien", partOfSpeech: "adv.", chinese: "（修饰动词）很，非常；好", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "très", partOfSpeech: "adv.", chinese: "（修饰形容词、副词等）很，非常", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "ami", partOfSpeech: "adj.", chinese: "感情很好的；友好的", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "artiste", partOfSpeech: "n.", chinese: "艺术家", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "comprendre", partOfSpeech: "v.t.", chinese: "懂得， 明白； 了解， 理解", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "Tu comprends.", partOfSpeech: "", chinese: "你懂的。", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "vouloir", partOfSpeech: "v.t.", chinese: "想要，愿意，希望", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "je voudrais", partOfSpeech: "", chinese: "（表示委婉的请求或愿望）我想要", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "dimanche", partOfSpeech: "n.m.", chinese: "星期日", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "dix-sept", partOfSpeech: "n.m.inv.", chinese: "十七，十七号", phonetic: "[disεt]" },
  { unit: "U1", lesson: "L2", french: "café", partOfSpeech: "n.m.", chinese: "咖啡；咖啡馆", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "dix-huit", partOfSpeech: "n.m.inv.", chinese: "十八，十八号", phonetic: "[dizɥit]" },

  // U1L2 - Texte B
  { unit: "U1", lesson: "L2", french: "mercredi", partOfSpeech: "n.m.", chinese: "星期三", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "vingt", partOfSpeech: "n.m.inv.", chinese: "二十，二十号", phonetic: "[vɛ̃]" },
  { unit: "U1", lesson: "L2", french: "paix", partOfSpeech: "n.f.", chinese: "和平，太平", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "le Café de la Paix", partOfSpeech: "", chinese: "和平咖啡馆", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "tiens", partOfSpeech: "interj.", chinese: "（吸引注意力）嘿，瞧", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "photo", partOfSpeech: "n.f.", chinese: "照片，照相", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "concert", partOfSpeech: "n.m.", chinese: "音乐会", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "joli, e", partOfSpeech: "adj.", chinese: "漂亮的，好看的", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "fille", partOfSpeech: "n.f.", chinese: "女孩；女儿", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "ne … pas", partOfSpeech: "loc.adv.", chinese: "（否定）不；没有", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "savoir", partOfSpeech: "v.t.", chinese: "知道；会，懂得", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "Je ne sais pas.", partOfSpeech: "", chinese: "我不知道。", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "spectateur / spectatrice", partOfSpeech: "n.", chinese: "观众", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "ça", partOfSpeech: "pron.dém", chinese: "（口语）这，这个", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "que", partOfSpeech: "pron.interr.", chinese: "（疑问代词）什么", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "Qu'est-ce que c'est ?", partOfSpeech: "", chinese: "这是什么？", phonetic: "[kɛs-kə-sɛ]" },
  { unit: "U1", lesson: "L2", french: "cadeau", partOfSpeech: "n.m.", chinese: "礼物", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "vingt-quatre", partOfSpeech: "n.m.inv.", chinese: "二十四，二十四号", phonetic: "[vɛ̃tkatr]" },
  { unit: "U1", lesson: "L2", french: "latin", partOfSpeech: "adj.", chinese: "拉丁语的，拉丁的,拉丁人的", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "le Quartier latin", partOfSpeech: "n.m.", chinese: "拉丁区", phonetic: "" },

  // U1L2 - Texte C
  { unit: "U1", lesson: "L2", french: "vingt-cinq", partOfSpeech: "n.m.inv.", chinese: "二十五，二十五号", phonetic: "[vɛ̃tsɛ̃k]" },
  { unit: "U1", lesson: "L2", french: "il voudrait", partOfSpeech: "", chinese: "（表示委婉的请求或愿望）他想要", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "allô", partOfSpeech: "interj.", chinese: "（电话用语）喂", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "travailler", partOfSpeech: "v.i.", chinese: "工作，干活，劳动", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "écouter", partOfSpeech: "v.t.", chinese: "听", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "disque", partOfSpeech: "n.m.", chinese: "唱片", phonetic: "" },
  { unit: "U1", lesson: "L2", french: "S'il vous plaît.", partOfSpeech: "", chinese: "请，请您，请问", phonetic: "" },

  // U1L3 - Texte A
  { unit: "U1", lesson: "L3", french: "restaurant", partOfSpeech: "n.m.", chinese: "餐厅", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "faire", partOfSpeech: "v.t.", chinese: "做， 干 ； 制订", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "il fait", partOfSpeech: "", chinese: "他做", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "projet", partOfSpeech: "n.m.", chinese: "计划；方案", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "week-end", partOfSpeech: "n.m.", chinese: "周末", phonetic: "[wikεnd]" },
  { unit: "U1", lesson: "L3", french: "libre", partOfSpeech: "adj.", chinese: "有空的，空闲的；自由的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "on", partOfSpeech: "pron.indéf.", chinese: "我们；人们", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "Qu'est-ce qu'on fait ?", partOfSpeech: "", chinese: "我们做什么呢？", phonetic: "[kɛs-kɔ̃-fɛ]" },
  { unit: "U1", lesson: "L3", french: "aller", partOfSpeech: "v.i.", chinese: "去", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "on va", partOfSpeech: "", chinese: "我们去", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "campagne", partOfSpeech: "n.f.", chinese: "农村，乡村", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "à la campagne", partOfSpeech: "", chinese: "在（去）农村", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "fatigué, e", partOfSpeech: "adj.", chinese: "累，疲劳的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "préférer", partOfSpeech: "v.t.", chinese: "宁愿， 更喜欢", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "je préfère", partOfSpeech: "", chinese: "我宁愿", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "rester", partOfSpeech: "v.i.", chinese: "待， 停留", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "alors", partOfSpeech: "adv.", chinese: "那么", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "voici", partOfSpeech: "prép.", chinese: "以下是；这是", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "programme", partOfSpeech: "n.m.", chinese: "计划, 规划", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "tennis", partOfSpeech: "n.m.", chinese: "网球", phonetic: "[tenis]" },
  { unit: "U1", lesson: "L3", french: "partie", partOfSpeech: "n.f.", chinese: "（运动和游戏中的）一局， 一盘", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "bon / bonne", partOfSpeech: "adj.", chinese: "好的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "film", partOfSpeech: "n.m.", chinese: "电影", phonetic: "[film]" },
  { unit: "U1", lesson: "L3", french: "puis", partOfSpeech: "adv.", chinese: "然后，接着", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "danser", partOfSpeech: "v.i.", chinese: "跳舞", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "d'accord", partOfSpeech: "loc.adv.", chinese: "同意，好的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "pour", partOfSpeech: "prép.", chinese: "(表示对象和用途)对于；为了", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "cinéma", partOfSpeech: "n.m.", chinese: "电影院；电影（艺术）", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "mais", partOfSpeech: "conj.", chinese: "但是，可是", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "discothèque", partOfSpeech: "n.f.", chinese: "迪厅，夜总会", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "amusant, e", partOfSpeech: "adj.", chinese: "有趣的， 好玩的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "excuse-moi", partOfSpeech: "", chinese: "对不起，请求原谅(用 tu 称呼对方时)", phonetic: "" },

  // U1L3 - Texte B
  { unit: "U1", lesson: "L3", french: "piscine", partOfSpeech: "n.f.", chinese: "游泳池", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "inviter", partOfSpeech: "v.t.", chinese: "邀请", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "avoir", partOfSpeech: "v.t.", chinese: "有", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "j'ai", partOfSpeech: "", chinese: "我有", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "billet", partOfSpeech: "n.m.", chinese: "票，门票", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "venir", partOfSpeech: "v.i.", chinese: "来", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "Vous venez.", partOfSpeech: "", chinese: "您来", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "gentil / gentille", partOfSpeech: "adj.", chinese: "亲切的，有好的，体贴的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "Il y a", partOfSpeech: "", chinese: "有", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "Notre-Dame (de Paris)", partOfSpeech: "n.f.", chinese: "（巴黎）圣母院", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "désolé, e", partOfSpeech: "adj.", chinese: "感到抱歉的，感到遗憾的", phonetic: "" },
  { unit: "U1", lesson: "L3", french: "Je suis désolé(e).", partOfSpeech: "", chinese: "我很抱歉。", phonetic: "" },

  // U1L4 - Texte A
  { unit: "U1", lesson: "L4", french: "devant", partOfSpeech: "prép.", chinese: "在…前面", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Comédie-Française", partOfSpeech: "n.f.", chinese: "法兰西喜剧院", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "rendez-vous", partOfSpeech: "n.m.", chinese: "约会， 会面", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "avec", partOfSpeech: "prép.", chinese: "和， 同", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "arriver", partOfSpeech: "v.i.", chinese: "到达", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "maintenant", partOfSpeech: "adv.", chinese: "现在", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "retard", partOfSpeech: "n.m.", chinese: "迟到", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "être en retard", partOfSpeech: "", chinese: "迟到", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "pièce", partOfSpeech: "n.f.", chinese: "（一出） 戏;（一个） 剧", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "commencer", partOfSpeech: "v.i.", chinese: "开始", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "heure", partOfSpeech: "n.f.", chinese: "小时", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "huit heures", partOfSpeech: "", chinese: "八点； 八个小时", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "demi,e", partOfSpeech: "adj.", chinese: "一半的", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "huit heures et demie", partOfSpeech: "", chinese: "八点半", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Quelle heure est-il ?", partOfSpeech: "", chinese: "现在几点钟？", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "quart", partOfSpeech: "n.m.", chinese: "四分之一； 一刻钟", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "neuf heures et quart", partOfSpeech: "", chinese: "九点一刻", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "bon", partOfSpeech: "interj.", chinese: "（表示赞同或让步） 行； 好吧", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "entrer", partOfSpeech: "v.i.", chinese: "进入", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "dîner", partOfSpeech: "v.i.", chinese: "吃晚饭", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "déjeuner", partOfSpeech: "v.i.", chinese: "吃午饭", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "rentrer", partOfSpeech: "v.i.", chinese: "回来， 回到", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "chez moi", partOfSpeech: "", chinese: "我家", phonetic: "" },

  // U1L4 - Texte B
  { unit: "U1", lesson: "L4", french: "dans", partOfSpeech: "prép.", chinese: "在...里", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "vous voulez", partOfSpeech: "", chinese: "您想要", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "euh", partOfSpeech: "interj.", chinese: "（表示犹豫、 惊奇等） 嗯， 呃", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "rock", partOfSpeech: "n.m.", chinese: "摇滚乐， 摇滚舞", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "danser le rock", partOfSpeech: "", chinese: "跳摇滚舞", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Eh bien", partOfSpeech: "loc.interj.", chinese: "那么， 好吧", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "apprendre", partOfSpeech: "v.t.", chinese: "学习", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Apprenez !", partOfSpeech: "", chinese: "学呀！ （vous 的命令式）", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Regardez !", partOfSpeech: "", chinese: "看！ （ vous 的命令式）", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "Venez !", partOfSpeech: "", chinese: "来吧！ （ vous 的命令式）", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "pouvoir", partOfSpeech: "v.t.", chinese: "能够， 可以", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "je peux", partOfSpeech: "", chinese: "我能", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "laisser", partOfSpeech: "v.t.", chinese: "丢下； 抛弃", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "attention", partOfSpeech: "n.f.", chinese: "当心， 注意", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "femme", partOfSpeech: "n.f.", chinese: "女人", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "mauvais,e", partOfSpeech: "adj.", chinese: "坏的， 不好的", phonetic: "" },
  { unit: "U1", lesson: "L4", french: "danseur / danseuse", partOfSpeech: "n.", chinese: "跳舞者， 舞蹈家", phonetic: "" },

  // U1L5 - Texte A
  { unit: "U1", lesson: "L5", french: "jardin", partOfSpeech: "n.m.", chinese: "花园", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "le jardin des Tuileries", partOfSpeech: "", chinese: "杜乐丽花园", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "triste", partOfSpeech: "adj.", chinese: "悲伤的， 伤心的", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "rêver", partOfSpeech: "v.i.", chinese: "做梦； 沉思", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "Ça ne va pas ?", partOfSpeech: "", chinese: "（最近） 不好吗？ ； 怎么了？", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "vacances", partOfSpeech: "n.f.pl", chinese: "假期", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "partir en vacances", partOfSpeech: "", chinese: "（出发） 去度假", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "sur", partOfSpeech: "prép.", chinese: "在…上面； 在…（地点）", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "sur la Côte d'Azur", partOfSpeech: "", chinese: "在（去） 蔚蓝海岸", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "et puis", partOfSpeech: "loc.adv.", chinese: "而且， 再说， 此外", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "là-bas", partOfSpeech: "adv.", chinese: "在（去） 那里", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "enfance", partOfSpeech: "n.f.", chinese: "童年， 儿童时代", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "sympathique", partOfSpeech: "adj.", chinese: "热情的， 令人有好感的", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "vraiment", partOfSpeech: "adv.", chinese: "真正地，确实地", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "différent, e", partOfSpeech: "adj.", chinese: "不同的， 有差别的", phonetic: "" },

  // U1L5 - Texte B
  { unit: "U1", lesson: "L5", french: "Beaulieu", partOfSpeech: "", chinese: "博略", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "port", partOfSpeech: "n.m.", chinese: "港口", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "sur le port", partOfSpeech: "", chinese: "在港口", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "voir", partOfSpeech: "v.t.", chinese: "看见， 看到", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "tu vois", partOfSpeech: "", chinese: "你看见", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "grand,e", partOfSpeech: "adj.", chinese: "高个子的， 大的", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "brun,e", partOfSpeech: "adj.", chinese: "（头发） 褐色的， 棕色的", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "y", partOfSpeech: "adv.", chinese: "这儿, 那儿（替代介词+地点）", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "On y va.", partOfSpeech: "", chinese: "我们去（那儿） ； 我们走", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "bien sûr", partOfSpeech: "loc.adv.", chinese: "当然", phonetic: "" },

  // U1L5 - Texte C
  { unit: "U1", lesson: "L5", french: "ensemble", partOfSpeech: "adv.", chinese: "共同， 一起", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "Bon appétit !", partOfSpeech: "", chinese: "祝胃口好！", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "temps", partOfSpeech: "n.m.", chinese: "时间", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "demain", partOfSpeech: "adv.", chinese: "明天", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "dire", partOfSpeech: "v.t.", chinese: "说", phonetic: "" },
  { unit: "U1", lesson: "L5", french: "interview", partOfSpeech: "n.f.", chinese: "采访", phonetic: "[ɛ̃tεrvju]" },
  { unit: "U1", lesson: "L5", french: "intéressant, e", partOfSpeech: "adj.", chinese: "有趣的, 引人注目的", phonetic: "" },

  // U2L1 - Texte A
  { unit: "U2", lesson: "L1", french: "Jeanne", partOfSpeech: "", chinese: "（女性人名）让娜", phonetic: "[ʒan]" },
  { unit: "U2", lesson: "L1", french: "Robert", partOfSpeech: "", chinese: "（男性人名）罗贝尔", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "Martin", partOfSpeech: "", chinese: "（姓）马丁", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "Orly", partOfSpeech: "", chinese: "（市镇）奥利", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "entre", partOfSpeech: "prép.", chinese: "在…和…之间", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "autoroute", partOfSpeech: "n.f.", chinese: "高速公路", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "aéroport", partOfSpeech: "n.m.", chinese: "机场", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "l'aéroport de Paris-Orly", partOfSpeech: "", chinese: "奥利机场", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "voiture", partOfSpeech: "n.f.", chinese: "车，汽车", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "passer", partOfSpeech: "v.i.", chinese: "经过，通过", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "avion", partOfSpeech: "n.m.", chinese: "飞机", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "au-dessus de", partOfSpeech: "loc.prép.", chinese: "在…上方", phonetic: "[odəsy]" },
  { unit: "U2", lesson: "L1", french: "immeuble", partOfSpeech: "n.m.", chinese: "房屋， 大楼", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "bruit", partOfSpeech: "n.m.", chinese: "噪音", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "insupportable", partOfSpeech: "adj.", chinese: "难以忍受的", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "ici", partOfSpeech: "adv.", chinese: "这里", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "journal", partOfSpeech: "n.m.", chinese: "报纸", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "maison", partOfSpeech: "n.f.", chinese: "住宅（独门独栋的）", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "vendre", partOfSpeech: "v.t.", chinese: "卖", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "Broussac", partOfSpeech: "", chinese: "（市镇）普萨克", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "Bourgogne", partOfSpeech: "n.f.", chinese: "（旧大区）勃艮第", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "région", partOfSpeech: "n.f.", chinese: "地区，大区", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "agréable", partOfSpeech: "adj.", chinese: "舒适的， 惬意的", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "près de", partOfSpeech: "loc.prép.", chinese: "在……旁边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "ville", partOfSpeech: "n.f.", chinese: "城市，城区", phonetic: "[vil]" },

  // U2L1 - Texte B
  { unit: "U2", lesson: "L1", french: "visiter", partOfSpeech: "v.t.", chinese: "参观", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "Lavigne", partOfSpeech: "", chinese: "（姓）拉唯涅", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "propriétaire", partOfSpeech: "n.", chinese: "房产业主，房东；物主", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "droite", partOfSpeech: "n.f.", chinese: "右边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "à droite", partOfSpeech: "loc.adv.", chinese: "在右边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "parc", partOfSpeech: "n.m.", chinese: "公园", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "gauche", partOfSpeech: "n.f.", chinese: "左边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "à gauche", partOfSpeech: "loc.adv.", chinese: "在左边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "rivière", partOfSpeech: "n.f.", chinese: "河，江", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "endroit", partOfSpeech: "n.m.", chinese: "地方", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "magnifique", partOfSpeech: "adj.", chinese: "极好的；壮丽的", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "arbre", partOfSpeech: "n.m.", chinese: "树", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "silence", partOfSpeech: "n.m.", chinese: "宁静，安静", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "isolé, e", partOfSpeech: "adj.", chinese: "孤立的，偏僻的", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "village", partOfSpeech: "n.m.", chinese: "村庄，村镇", phonetic: "[vilaʒ]" },
  { unit: "U2", lesson: "L1", french: "kilomètre", partOfSpeech: "n.m.", chinese: "公里", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "à côté", partOfSpeech: "loc.adv.", chinese: "在旁边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "au bord de", partOfSpeech: "loc.prép.", chinese: "在…(海、河、湖等)旁边", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "bâtiment", partOfSpeech: "n.m.", chinese: "建筑物, 房屋", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "derrière", partOfSpeech: "prép.", chinese: "在…的后面", phonetic: "[dεrjεr]" },
  { unit: "U2", lesson: "L1", french: "vieux (vieil) / vieille", partOfSpeech: "adj.", chinese: "老的，旧的", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "grange", partOfSpeech: "n.f.", chinese: "谷仓", phonetic: "" },
  { unit: "U2", lesson: "L1", french: "acheter", partOfSpeech: "v.t.", chinese: "买", phonetic: "" },

  // U2L2 - Texte A
  { unit: "U2", lesson: "L2", french: "garçon", partOfSpeech: "n.m.", chinese: "（咖啡馆、饭店的）男服务员", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "voici", partOfSpeech: "prép.", chinese: "（近指）这是", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "voilà", partOfSpeech: "prép.", chinese: "（远指）那是", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "menu", partOfSpeech: "n.m.", chinese: "菜单", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "plat", partOfSpeech: "n.m.", chinese: "（一道）菜；主菜", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "jour", partOfSpeech: "n.m.", chinese: "白天；天，日子", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "le plat du jour", partOfSpeech: "", chinese: "当天特色菜", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "du", partOfSpeech: "art.", chinese: "阳性单数部分冠词", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "lapin", partOfSpeech: "n.m.", chinese: "兔子，兔肉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "moutarde", partOfSpeech: "n.f.", chinese: "芥末酱", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "lapin à la moutarde", partOfSpeech: "", chinese: "芥末酱兔肉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "prendre", partOfSpeech: "v.t.", chinese: "点（某道菜）；（服用）吃， 喝", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "je prends", partOfSpeech: "", chinese: "我点", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "omelette", partOfSpeech: "n.f.", chinese: "炒蛋，鸡蛋卷，鸡蛋饼", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "champignon", partOfSpeech: "n.m.", chinese: "蘑菇", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "omelette aux champignons", partOfSpeech: "", chinese: "蘑菇鸡蛋饼", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "comme", partOfSpeech: "conj.", chinese: "作为", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "entrée", partOfSpeech: "n.f.", chinese: "前菜，头盘", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "choisir", partOfSpeech: "v.t.", chinese: "选择", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "pâté", partOfSpeech: "n.m.", chinese: "肉酱", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "canard", partOfSpeech: "n.m.", chinese: "鸭子，鸭肉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "excellent, e", partOfSpeech: "adj.", chinese: "极好的，出色的", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "salade", partOfSpeech: "n.f.", chinese: "生菜；沙拉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "vert,e", partOfSpeech: "adj.", chinese: "绿色的", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "tomate", partOfSpeech: "n.f.", chinese: "西红柿", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "boire", partOfSpeech: "v.t.", chinese: "喝", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "vous buvez", partOfSpeech: "", chinese: "您喝", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "vin", partOfSpeech: "n.m.", chinese: "葡萄酒", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "de l'", partOfSpeech: "art.", chinese: "单数部分冠词(后接元音字母或哑音 h 开头名词)", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "eau", partOfSpeech: "n.f.", chinese: "水", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "carafe", partOfSpeech: "n.f.", chinese: "(长颈大肚)玻璃瓶", phonetic: "" },

  // U2L2 - Texte B
  { unit: "U2", lesson: "L2", french: "magasin", partOfSpeech: "n.m.", chinese: "商店", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "chaudron", partOfSpeech: "n.m.", chinese: "锅", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "serpe", partOfSpeech: "n.f.", chinese: "砍柴刀", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "nettoyer", partOfSpeech: "v.t.", chinese: "打扫，清理； 把 …洗净", phonetic: "[nεtwaje]" },
  { unit: "U2", lesson: "L2", french: "être au régime", partOfSpeech: "", chinese: "节食，控制饮食，减肥", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "repas", partOfSpeech: "n.m.", chinese: "饮食；一餐，一顿饭", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "simple", partOfSpeech: "adj.", chinese: "简单的", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "manger", partOfSpeech: "v.i./v.t.", chinese: "吃，吃饭", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "goûter", partOfSpeech: "v.t.", chinese: "尝", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "cuisine", partOfSpeech: "n.f.", chinese: "菜肴；烹饪", phonetic: "" },

  // U2L2 - Texte C
  { unit: "U2", lesson: "L2", french: "encore", partOfSpeech: "adv.", chinese: "再， 重新； 还； 而且", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "quelques", partOfSpeech: "adj.indéf.pl.", chinese: "几个； 少量（复数）", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "escargot", partOfSpeech: "n.m.", chinese: "蜗牛", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "quel / quelle", partOfSpeech: "adj.exclam.", chinese: "多么， 何等", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "Quel (bon) repas !", partOfSpeech: "", chinese: "多么美味、丰盛的一顿饭啊！", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "charcuterie", partOfSpeech: "n.f.", chinese: "猪肉食品", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "bœuf", partOfSpeech: "n.m.", chinese: "牛，牛肉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "bourguignon / bourguignonne", partOfSpeech: "adj.", chinese: "勃艮第的， 勃艮第人的", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "bœuf bourguignon", partOfSpeech: "", chinese: "红酒炖牛肉，勃艮第牛肉", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "refuser", partOfSpeech: "v.t.", chinese: "拒绝", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "un peu de", partOfSpeech: "", chinese: "一点儿…", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "fromage", partOfSpeech: "n.m.", chinese: "奶酪", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "morceau", partOfSpeech: "n.m.", chinese: "一块， 一片", phonetic: "" },
  { unit: "U2", lesson: "L2", french: "chèvre", partOfSpeech: "n.f.", chinese: "山羊", phonetic: "" },

  // U2L3 - Texte A
  { unit: "U2", lesson: "L3", french: "fin", partOfSpeech: "n.f.", chinese: "结尾, 最后部分", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "bavarder", partOfSpeech: "v.i.", chinese: "闲聊", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "content, e", partOfSpeech: "adj.", chinese: "高兴的，满意的", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "retraite", partOfSpeech: "n.f.", chinese: "退休", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "être à la retraite", partOfSpeech: "", chinese: "退休", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "chercher", partOfSpeech: "v.t.", chinese: "寻找，寻求", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "calme", partOfSpeech: "n.m.", chinese: "平静, 安静", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "matin", partOfSpeech: "n.m.", chinese: "早晨，上午", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "se lever", partOfSpeech: "v.pr.", chinese: "起床", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "tard", partOfSpeech: "adv.", chinese: "晚, 迟", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "après-midi", partOfSpeech: "n.m.", chinese: "下午", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "se reposer", partOfSpeech: "v.pr.", chinese: "休息", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "se coucher", partOfSpeech: "v.pr.", chinese: "睡觉", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "tôt", partOfSpeech: "adv.", chinese: "早", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "tranquille", partOfSpeech: "adj.", chinese: "安静的", phonetic: "[trɑ̃kil]" },
  { unit: "U2", lesson: "L3", french: "N'est-ce pas ?", partOfSpeech: "", chinese: "不是吗?", phonetic: "[nεspa]" },
  { unit: "U2", lesson: "L3", french: "changer", partOfSpeech: "v.i.", chinese: "变， 变化", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "se passer", partOfSpeech: "v.pr.", chinese: "发生", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "chose", partOfSpeech: "n.f.", chinese: "事物，事情", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "bizarre", partOfSpeech: "adj.", chinese: "奇怪的", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "tenir", partOfSpeech: "v.t.", chinese: "拿着， 握着", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "Tenez !", partOfSpeech: "", chinese: "拿着（vous 的命令式）", phonetic: "" },

  // U2L3 - Texte B
  { unit: "U2", lesson: "L3", french: "deux heures du matin", partOfSpeech: "", chinese: "凌晨 2 点", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "dormir", partOfSpeech: "v.i.", chinese: "睡觉", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "mal", partOfSpeech: "adv.", chinese: "坏，不好", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "entendre", partOfSpeech: "v.t.", chinese: "听见， 听到", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "quelque chose", partOfSpeech: "pron.indéf.", chinese: "某事，某物", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "quelqu'un", partOfSpeech: "pron.indéf.", chinese: "某人", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "en bas", partOfSpeech: "loc.adv.", chinese: "在下面,在下方;在楼下", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "descendre", partOfSpeech: "v.i.", chinese: "下， 下来， 下去", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "peur", partOfSpeech: "n.f.", chinese: "害怕， 怕， 恐惧", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "avoir peur", partOfSpeech: "loc.v.", chinese: "害怕，感到害怕", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "avoir faim", partOfSpeech: "loc.v.", chinese: "感到饿", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "peut-être", partOfSpeech: "adv.", chinese: "也许, 可能", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "voleur / voleuse", partOfSpeech: "n.", chinese: "小偷", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "sans doute", partOfSpeech: "loc.adv.", chinese: "可能", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "vent", partOfSpeech: "n.m.", chinese: "风", phonetic: "" },

  // U2L3 - Texte C
  { unit: "U2", lesson: "L3", french: "trouver", partOfSpeech: "v.t.", chinese: "找到， 找着", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "boîte", partOfSpeech: "n.f.", chinese: "盒子，箱子", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "outil", partOfSpeech: "n.m.", chinese: "工具", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "boîte à outils", partOfSpeech: "", chinese: "工具箱", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "autre", partOfSpeech: "adj.", chinese: "另外的, 其它的", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "là", partOfSpeech: "adv.", chinese: "那儿， 那里", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "montre", partOfSpeech: "n.f.", chinese: "手表", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "clé", partOfSpeech: "n.f.", chinese: "钥匙", phonetic: "" },
  { unit: "U2", lesson: "L3", french: "Dieu", partOfSpeech: "n.m.", chinese: "上帝", phonetic: "" },

  // U2L4 - Texte A
  { unit: "U2", lesson: "L4", french: "pantalon", partOfSpeech: "n.m.", chinese: "长裤", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "blanc / blanche", partOfSpeech: "adj.", chinese: "白色的", phonetic: "[blɑ̃, blɑ̃∫]" },
  { unit: "U2", lesson: "L4", french: "vendeur / vendeuse", partOfSpeech: "n.", chinese: "售货员", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "taille", partOfSpeech: "n.f.", chinese: "（衣服的）尺寸, 尺码", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "désirer", partOfSpeech: "v.t.", chinese: "希望，想要", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "tissu", partOfSpeech: "n.m.", chinese: "布料，织物", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "rideau", partOfSpeech: "n.m.", chinese: "窗帘", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "par ici", partOfSpeech: "loc.adv.", chinese: "这里", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "couleur", partOfSpeech: "n.f.", chinese: "颜色", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "aussi", partOfSpeech: "adv.", chinese: "也，一样;还", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "mètre", partOfSpeech: "n.m.", chinese: "米", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "ruban", partOfSpeech: "n.m.", chinese: "缎带,带状物", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "rouge", partOfSpeech: "adj.", chinese: "红色的", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "voilà", partOfSpeech: "interj.", chinese: "(用于回复请求)给你", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "tout", partOfSpeech: "pron.indéf.", chinese: "一切，所有的东西", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "combien", partOfSpeech: "adv.", chinese: "多少", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "Combien ça fait?", partOfSpeech: "", chinese: "多少钱？", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "coûter", partOfSpeech: "v.i.", chinese: "值（多少钱）", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "Franc (F)", partOfSpeech: "n.m.", chinese: "(法国以前的货币单位)法郎", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "euro", partOfSpeech: "n.m.", chinese: "欧元", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "curieux / curieuse", partOfSpeech: "adj.", chinese: "好奇的", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "C'est pour quoi faire ?", partOfSpeech: "", chinese: "是为了做什么呢？", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "secret", partOfSpeech: "n.m.", chinese: "秘密", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "mesdames", partOfSpeech: "n.f.pl.", chinese: "女士们", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "un peu", partOfSpeech: "loc.adv.", chinese: "（有）一点儿", phonetic: "" },

  // U2L4 - Texte C
  { unit: "U2", lesson: "L4", french: "étrange", partOfSpeech: "adj.", chinese: "奇怪的", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "fenêtre", partOfSpeech: "n.f.", chinese: "窗户", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "jeune", partOfSpeech: "adj.", chinese: "年轻的", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "gens", partOfSpeech: "n.pl.", chinese: "人;人们", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "mettre", partOfSpeech: "v.t.", chinese: "穿， 戴", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "vêtement", partOfSpeech: "n.m.", chinese: "衣服", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "Paul", partOfSpeech: "", chinese: "（男性人名）保罗", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "ceinture", partOfSpeech: "n.f.", chinese: "腰带", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "Jean-Pierre", partOfSpeech: "", chinese: "（男性人名）让-皮埃尔", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "François", partOfSpeech: "", chinese: "（男性人名）弗朗索瓦", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "Marie", partOfSpeech: "", chinese: "（女性人名）玛丽", phonetic: "" },
  { unit: "U2", lesson: "L4", french: "chut", partOfSpeech: "interj.", chinese: "嘘", phonetic: "[∫yt]" },
  { unit: "U2", lesson: "L4", french: "faire un bruit", partOfSpeech: "", chinese: "发出噪音", phonetic: "" },

  // U2L5 - Texte A
  { unit: "U2", lesson: "L5", french: "jeune", partOfSpeech: "n.", chinese: "年轻人", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "préparer", partOfSpeech: "v.t.", chinese: "准备", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "carnaval", partOfSpeech: "n.m", chinese: "狂欢节", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "se dépêcher", partOfSpeech: "v.pr.", chinese: "赶紧， 赶快", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "Dépêchons-nous !", partOfSpeech: "", chinese: "快点！（nous 的命令式）", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "défilé", partOfSpeech: "n.m.", chinese: "游行", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "Jules César", partOfSpeech: "", chinese: "尤利乌斯·凯撒", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "s'asseoir", partOfSpeech: "v.pr.", chinese: "坐下", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "Assieds-toi !", partOfSpeech: "", chinese: "(请)坐下！（tu 的命令式）", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "se mettre", partOfSpeech: "v.pr.", chinese: "置身于…", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "Mettez-vous ici !", partOfSpeech: "", chinese: "到这里来（vous 的命令式）", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "malade", partOfSpeech: "adj.", chinese: "生病的，有病的", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "catastrophe", partOfSpeech: "n.f", chinese: "灾难, 灾祸", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "sans", partOfSpeech: "prép.", chinese: "没有, 无, 不", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "idée", partOfSpeech: "n.f.", chinese: "主意， 打算", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "se déguiser", partOfSpeech: "v.pr.", chinese: "乔装改扮", phonetic: "" },

  // U2L5 - Texte B
  { unit: "U2", lesson: "L5", french: "pâte", partOfSpeech: "n.f.", chinese: "面团,面糊", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "crêpe", partOfSpeech: "n.f.", chinese: "可丽饼", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "mardi gras", partOfSpeech: "n.m.", chinese: "封斋前的星期二,油腻星期二", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "aujourd'hui", partOfSpeech: "adv.", chinese: "今天", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "Il faut", partOfSpeech: "", chinese: "必须、应该", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "recette", partOfSpeech: "n.f.", chinese: "烹饪法，菜谱", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "facile", partOfSpeech: "adj.", chinese: "简单的,容易的", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "farine", partOfSpeech: "n.f.", chinese: "面粉", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "œuf", partOfSpeech: "n.m.", chinese: "鸡蛋", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "lait", partOfSpeech: "n.m.", chinese: "奶,牛奶", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "beurre", partOfSpeech: "n.m.", chinese: "黄油", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "devoir", partOfSpeech: "v.t.", chinese: "应该", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "ajouter", partOfSpeech: "v.t.", chinese: "加，添加", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "sucre", partOfSpeech: "n.m.", chinese: "糖", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "cuillère", partOfSpeech: "n.f.", chinese: "匙， 勺", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "cuillère à café", partOfSpeech: "", chinese: "咖啡匙", phonetic: "" },
  { unit: "U2", lesson: "L5", french: "sel", partOfSpeech: "n.m.", chinese: "盐", phonetic: "" },
];

// 动词变位数据
const verbConjugationData = [
  // 第一组规则动词
  { verb: "habiter", chinese: "居住", group: "first", je: "j'habite", tu: "tu habites", il: "il/elle habite", nous: "nous habitons", vous: "vous habitez", ils: "ils/elles habitent", notes: "第一组规则动词：去掉-er, 加上-e, -es, -e, -ons, -ez, -ent" },
  { verb: "s'appeler", chinese: "叫…名字", group: "first", je: "je m'appelle", tu: "tu t'appelles", il: "il/elle s'appelle", nous: "nous nous appelons", vous: "vous vous appelez", ils: "ils/elles s'appellent", notes: "注意双写l" },
  { verb: "préférer", chinese: "宁愿，更喜欢", group: "first", je: "je préfère", tu: "tu préfères", il: "il/elle préfère", nous: "nous préférons", vous: "vous préférez", ils: "ils/elles préfèrent", notes: "注意é和è的变化" },
  { verb: "acheter", chinese: "买", group: "first", je: "j'achète", tu: "tu achètes", il: "il/elle achète", nous: "nous achetons", vous: "vous achetez", ils: "ils/elles achètent", notes: "注意è的变化" },
  { verb: "nettoyer", chinese: "清理", group: "first", je: "je nettoie", tu: "tu nettoies", il: "il/elle nettoie", nous: "nous nettoyons", vous: "vous nettoyez", ils: "ils/elles nettoient", notes: "注意y变i" },
  { verb: "manger", chinese: "吃", group: "first", je: "je mange", tu: "tu manges", il: "il/elle mange", nous: "nous mangeons", vous: "vous mangez", ils: "ils/elles mangent", notes: "nous后面加e保持发音" },
  { verb: "se lever", chinese: "起床", group: "first", je: "je me lève", tu: "tu te lèves", il: "il/elle se lève", nous: "nous nous levons", vous: "vous vous levez", ils: "ils/elles se lèvent", notes: "代动词，注意è的变化" },
  
  // 第二组规则动词
  { verb: "finir", chinese: "结束，完成", group: "second", je: "je finis", tu: "tu finis", il: "il/elle finit", nous: "nous finissons", vous: "vous finissez", ils: "ils/elles finissent", notes: "第二组规则动词：去掉-ir, 加上-is, -is, -it, -issons, -issez, -issent" },
  { verb: "choisir", chinese: "选择", group: "second", je: "je choisis", tu: "tu choisis", il: "il/elle choisit", nous: "nous choisissons", vous: "vous choisissez", ils: "ils/elles choisissent", notes: "" },
  
  // 第三组不规则动词
  { verb: "être", chinese: "是", group: "third", je: "je suis", tu: "tu es", il: "il/elle est", nous: "nous sommes", vous: "vous êtes", ils: "ils/elles sont", notes: "最重要的不规则动词" },
  { verb: "avoir", chinese: "有", group: "third", je: "j'ai", tu: "tu as", il: "il/elle a", nous: "nous avons", vous: "vous avez", ils: "ils/elles ont", notes: "最重要的不规则动词" },
  { verb: "aller", chinese: "去", group: "third", je: "je vais", tu: "tu vas", il: "il/elle va", nous: "nous allons", vous: "vous allez", ils: "ils/elles vont", notes: "以-er结尾但属于第三组" },
  { verb: "faire", chinese: "做，干；制订", group: "third", je: "je fais", tu: "tu fais", il: "il/elle fait", nous: "nous faisons", vous: "vous faites", ils: "ils/elles font", notes: "" },
  { verb: "venir", chinese: "来", group: "third", je: "je viens", tu: "tu viens", il: "il/elle vient", nous: "nous venons", vous: "vous venez", ils: "ils/elles viennent", notes: "" },
  { verb: "partir", chinese: "出发", group: "third", je: "je pars", tu: "tu pars", il: "il/elle part", nous: "nous partons", vous: "vous partez", ils: "ils/elles partent", notes: "-#ir类动词" },
  { verb: "sortir", chinese: "出去", group: "third", je: "je sors", tu: "tu sors", il: "il/elle sort", nous: "nous sortons", vous: "vous sortez", ils: "ils/elles sortent", notes: "-#ir类动词" },
  { verb: "dormir", chinese: "睡觉", group: "third", je: "je dors", tu: "tu dors", il: "il/elle dort", nous: "nous dormons", vous: "vous dormez", ils: "ils/elles dorment", notes: "-#ir类动词" },
  { verb: "vouloir", chinese: "想要", group: "third", je: "je veux", tu: "tu veux", il: "il/elle veut", nous: "nous voulons", vous: "vous voulez", ils: "ils/elles veulent", notes: "" },
  { verb: "pouvoir", chinese: "能够", group: "third", je: "je peux", tu: "tu peux", il: "il/elle peut", nous: "nous pouvons", vous: "vous pouvez", ils: "ils/elles peuvent", notes: "" },
  { verb: "savoir", chinese: "知道", group: "third", je: "je sais", tu: "tu sais", il: "il/elle sait", nous: "nous savons", vous: "vous savez", ils: "ils/elles savent", notes: "" },
  { verb: "comprendre", chinese: "懂得，明白；了解，理解", group: "third", je: "je comprends", tu: "tu comprends", il: "il/elle comprend", nous: "nous comprenons", vous: "vous comprenez", ils: "ils/elles comprennent", notes: "-dre类动词" },
  { verb: "prendre", chinese: "点（某道菜）；吃，喝", group: "third", je: "je prends", tu: "tu prends", il: "il/elle prend", nous: "nous prenons", vous: "vous prenez", ils: "ils/elles prennent", notes: "-dre类动词" },
  { verb: "apprendre", chinese: "学习", group: "third", je: "j'apprends", tu: "tu apprends", il: "il/elle apprend", nous: "nous apprenons", vous: "vous apprenez", ils: "ils/elles apprennent", notes: "-dre类动词" },
  { verb: "vendre", chinese: "卖", group: "third", je: "je vends", tu: "tu vends", il: "il/elle vend", nous: "nous vendons", vous: "vous vendez", ils: "ils/elles vendent", notes: "-dre类动词" },
  { verb: "entendre", chinese: "听见，听到", group: "third", je: "j'entends", tu: "tu entends", il: "il/elle entend", nous: "nous entendons", vous: "vous entendez", ils: "ils/elles entendent", notes: "-dre类动词" },
  { verb: "descendre", chinese: "下，下来，下去", group: "third", je: "je descends", tu: "tu descends", il: "il/elle descend", nous: "nous descendons", vous: "vous descendez", ils: "ils/elles descendent", notes: "-dre类动词" },
  { verb: "connaître", chinese: "知道，认得，了解", group: "third", je: "je connais", tu: "tu connais", il: "il/elle connaît", nous: "nous connaissons", vous: "vous connaissez", ils: "ils/elles connaissent", notes: "-tre类动词" },
  { verb: "mettre", chinese: "穿，戴；放置", group: "third", je: "je mets", tu: "tu mets", il: "il/elle met", nous: "nous mettons", vous: "vous mettez", ils: "ils/elles mettent", notes: "-tre类动词" },
  { verb: "boire", chinese: "喝", group: "third", je: "je bois", tu: "tu bois", il: "il/elle boit", nous: "nous buvons", vous: "vous buvez", ils: "ils/elles boivent", notes: "" },
  { verb: "voir", chinese: "看见，看到", group: "third", je: "je vois", tu: "tu vois", il: "il/elle voit", nous: "nous voyons", vous: "vous voyez", ils: "ils/elles voient", notes: "" },
  { verb: "devoir", chinese: "应该", group: "third", je: "je dois", tu: "tu dois", il: "il/elle doit", nous: "nous devons", vous: "vous devez", ils: "ils/elles doivent", notes: "" },
  { verb: "s'asseoir", chinese: "坐，坐下", group: "third", je: "je m'assieds", tu: "tu t'assieds", il: "il/elle s'assied", nous: "nous nous asseyons", vous: "vous vous asseyez", ils: "ils/elles s'asseyent", notes: "代动词，有两种变位形式" },
];

// 语法点数据
const grammarData = [
  {
    category: "疑问句",
    title: "一般疑问句的三种形式",
    content: `法语中有三种方式构成一般疑问句：

1. **语调疑问句**：保持陈述句语序，用升调表示疑问
   - Tu es musicien ? (你是音乐家吗？)
   - Vous êtes libre ? (您有空吗？)

2. **Est-ce que 疑问句**：在陈述句前加 Est-ce que
   - Est-ce que vous êtes musicien ? (您是音乐家吗？)
   - Est-ce qu'on fait du tennis ? (我们打网球吗？)

3. **倒装疑问句**：主语和动词倒装，中间加连字符
   - Êtes-vous musicien ? (您是音乐家吗？)
   - Venez-vous avec moi ? (您和我一起来吗？)
   - 注意：如果动词以元音结尾，第三人称单数倒装时需要加-t-
   - Va-t-il au cinéma ? (他去电影院吗？)`,
    examples: JSON.stringify([
      { french: "Tu comprends ?", chinese: "你懂吗？（语调疑问句）" },
      { french: "Est-ce que c'est un cadeau ?", chinese: "这是礼物吗？（Est-ce que疑问句）" },
      { french: "Avez-vous rendez-vous ?", chinese: "您有约会吗？（倒装疑问句）" }
    ]),
    unit: "U1",
    lesson: "L1",
    order: 1
  },
  {
    category: "疑问句",
    title: "特殊疑问句",
    content: `使用疑问词构成的疑问句：

**常用疑问词：**
- **Qui** (谁): Qui est-ce ? (这是谁？)
- **Que / Qu'est-ce que** (什么): Qu'est-ce que c'est ? (这是什么？)
- **Comment** (怎样): Comment ça va ? (最近怎么样？)
- **Où** (哪里): Où allez-vous ? (您去哪里？)
- **Quand** (什么时候): Quand partez-vous ? (您什么时候出发？)
- **Pourquoi** (为什么): Pourquoi êtes-vous triste ? (您为什么伤心？)
- **Combien** (多少): Combien ça coûte ? (这值多少钱？)
- **Quel/Quelle** (哪个，什么): Quelle heure est-il ? (现在几点？)`,
    examples: JSON.stringify([
      { french: "Qui est-ce ?", chinese: "这是谁？" },
      { french: "Qu'est-ce qu'on fait ?", chinese: "我们做什么？" },
      { french: "Quelle heure est-il ?", chinese: "现在几点钟？" }
    ]),
    unit: "U1",
    lesson: "L2",
    order: 2
  },
  {
    category: "命令式",
    title: "命令式的构成和用法",
    content: `命令式用于表达命令、请求、建议等。只有三个人称：tu, nous, vous。

**构成规则：**
1. 去掉主语人称代词
2. 第一组动词tu的命令式去掉词尾-s
3. être, avoir, savoir等不规则动词有特殊形式

**例子：**
- **Tu形式**：
  - Regarde ! (看！) - 第一组动词去掉s
  - Viens ! (来吧！)
  - Assieds-toi ! (坐下！) - 代动词

- **Nous形式**：
  - Allons au cinéma ! (我们去电影院吧！)
  - Dépêchons-nous ! (我们快点！)

- **Vous形式**：
  - Apprenez ! (学吧！)
  - Venez ! (来吧！)
  - Mettez-vous ici ! (到这里来！)`,
    examples: JSON.stringify([
      { french: "Excuse-moi !", chinese: "对不起！（tu的命令式）" },
      { french: "Regardez !", chinese: "看！（vous的命令式）" },
      { french: "Dépêchons-nous !", chinese: "快点！（nous的命令式）" }
    ]),
    unit: "U1",
    lesson: "L4",
    order: 3
  },
  {
    category: "否定句",
    title: "否定句的构成",
    content: `法语否定句用 ne ... pas 包围动词构成。

**基本结构：**
主语 + ne + 动词 + pas

**例子：**
- Je ne sais pas. (我不知道。)
- Il ne travaille pas. (他不工作。)
- Ce n'est pas un cadeau. (这不是礼物。)
- Vous n'êtes pas en retard. (您没有迟到。)

**注意事项：**
1. ne 在元音或哑音h前省略为 n'
2. 口语中 ne 常常省略，只保留 pas`,
    examples: JSON.stringify([
      { french: "Je ne sais pas.", chinese: "我不知道。" },
      { french: "Elle n'est pas musicienne.", chinese: "她不是音乐家。" },
      { french: "Nous n'allons pas à la campagne.", chinese: "我们不去乡村。" }
    ]),
    unit: "U1",
    lesson: "L2",
    order: 4
  },
  {
    category: "冠词",
    title: "不定冠词和定冠词",
    content: `**不定冠词 (un, une, des)：**
- un (阳性单数): un accident (一个事故)
- une (阴性单数): une photo (一张照片)
- des (复数): des amis (一些朋友)

**定冠词 (le, la, l', les)：**
- le (阳性单数): le café (咖啡馆)
- la (阴性单数): la maison (房子)
- l' (元音或哑音h前): l'appartement (公寓)
- les (复数): les vacances (假期)

**缩合冠词：**
- à + le = au: au cinéma (在电影院)
- à + les = aux: aux champignons (配蘑菇)
- de + le = du: du vin (一些葡萄酒)
- de + les = des: des Champs-Élysées (香榭丽舍大街的)`,
    examples: JSON.stringify([
      { french: "un accident", chinese: "一个事故" },
      { french: "la campagne", chinese: "乡村" },
      { french: "au restaurant", chinese: "在餐厅" }
    ]),
    unit: "U1",
    lesson: "L1",
    order: 5
  },
  {
    category: "冠词",
    title: "部分冠词",
    content: `部分冠词用于表示不可数名词的一部分。

**形式：**
- du (阳性): du pain (一些面包)
- de la (阴性): de la moutarde (一些芥末酱)
- de l' (元音前): de l'eau (一些水)
- des (复数可数名词): des escargots (一些蜗牛)

**用法：**
1. 表示不确定的数量
   - Je bois du vin. (我喝一些葡萄酒。)
   - Il mange de la salade. (他吃一些沙拉。)

2. 否定句中部分冠词变为 de
   - Je ne bois pas de vin. (我不喝葡萄酒。)
   - Il ne mange pas de viande. (他不吃肉。)`,
    examples: JSON.stringify([
      { french: "du lapin à la moutarde", chinese: "芥末酱兔肉" },
      { french: "de l'eau", chinese: "水" },
      { french: "Je ne bois pas de vin.", chinese: "我不喝葡萄酒。" }
    ]),
    unit: "U2",
    lesson: "L2",
    order: 6
  },
  {
    category: "代词",
    title: "人称代词",
    content: `**主语人称代词：**
- je (我), tu (你), il/elle (他/她)
- nous (我们), vous (您/你们), ils/elles (他们/她们)

**重读人称代词：**
用于强调或介词后
- moi (我), toi (你), lui/elle (他/她)
- nous (我们), vous (您/你们), eux/elles (他们/她们)

**用法：**
1. 强调：Moi, je suis chanteur. (我，我是歌手。)
2. 介词后：avec moi (和我), chez toi (在你家)
3. 单独使用：Et toi ? (你呢？)`,
    examples: JSON.stringify([
      { french: "Moi, je préfère rester.", chinese: "我，我宁愿待着。" },
      { french: "Et toi ?", chinese: "你呢？" },
      { french: "chez moi", chinese: "我家" }
    ]),
    unit: "U1",
    lesson: "L1",
    order: 7
  },
  {
    category: "代词",
    title: "代副词 y 和 en",
    content: `**代副词 y：**
替代 à/dans/sur + 地点名词
- J'habite à Paris. → J'y habite. (我住在巴黎。→ 我住在那儿。)
- On va à la campagne. → On y va. (我们去乡村。→ 我们去那儿。)

**代副词 en：**
替代 de + 名词
- Je viens de Paris. → J'en viens. (我来自巴黎。→ 我从那儿来。)
- Il parle de son travail. → Il en parle. (他谈论他的工作。→ 他谈论它。)`,
    examples: JSON.stringify([
      { french: "On y va.", chinese: "我们去那儿。" },
      { french: "J'y habite.", chinese: "我住在那儿。" }
    ]),
    unit: "U1",
    lesson: "L5",
    order: 8
  },
  {
    category: "时态",
    title: "直陈式现在时",
    content: `直陈式现在时用于表达：
1. 现在的动作或状态
2. 习惯性动作
3. 普遍真理

**第一组动词变位规则：**
去掉-er，加上：-e, -es, -e, -ons, -ez, -ent
例：parler → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent

**第二组动词变位规则：**
去掉-ir，加上：-is, -is, -it, -issons, -issez, -issent
例：finir → je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent

**第三组动词：**
不规则变位，需要逐个记忆`,
    examples: JSON.stringify([
      { french: "Je travaille à Paris.", chinese: "我在巴黎工作。" },
      { french: "Nous finissons le repas.", chinese: "我们结束这顿饭。" },
      { french: "Ils vont au cinéma.", chinese: "他们去电影院。" }
    ]),
    unit: "U1",
    lesson: "L1",
    order: 9
  },
  {
    category: "介词",
    title: "常用介词",
    content: `**地点介词：**
- **à**: 在（城市、小地点）
  - à Paris (在巴黎), à la campagne (在乡村)
- **dans**: 在...里
  - dans la maison (在房子里)
- **sur**: 在...上
  - sur la table (在桌子上)
- **devant**: 在...前面
  - devant le théâtre (在剧院前面)
- **derrière**: 在...后面
  - derrière la maison (在房子后面)
- **entre**: 在...之间
  - entre Paris et Orly (在巴黎和奥利之间)
- **près de**: 在...附近
  - près de la ville (在城市附近)
- **au bord de**: 在...旁边（河、海等）
  - au bord de la rivière (在河边)

**时间介词：**
- **à**: 在（钟点）
  - à huit heures (在八点)
- **en**: 在（月份、年份、季节）
  - en mai (在五月)`,
    examples: JSON.stringify([
      { french: "à la campagne", chinese: "在乡村" },
      { french: "dans le restaurant", chinese: "在餐厅里" },
      { french: "devant la Comédie-Française", chinese: "在法兰西喜剧院前面" }
    ]),
    unit: "U1",
    lesson: "L3",
    order: 10
  },
  {
    category: "形容词",
    title: "形容词的性数配合",
    content: `法语形容词要与所修饰的名词在性（阳性/阴性）和数（单数/复数）上保持一致。

**基本规则：**
1. **阴性形式**：通常在阳性形式后加-e
   - grand → grande (大的)
   - petit → petite (小的)

2. **复数形式**：通常在单数形式后加-s
   - grand → grands (阳性复数)
   - grande → grandes (阴性复数)

**特殊变化：**
- 以-e结尾的形容词阴性不变：triste → triste
- 以-x结尾变-se：curieux → curieuse (好奇的)
- 以-f结尾变-ve：actif → active (积极的)
- 不规则变化：
  - bon → bonne (好的)
  - blanc → blanche (白色的)
  - vieux → vieille (老的)`,
    examples: JSON.stringify([
      { french: "un bon film", chinese: "一部好电影（阳性）" },
      { french: "une bonne idée", chinese: "一个好主意（阴性）" },
      { french: "des jeunes gens", chinese: "年轻人（复数）" }
    ]),
    unit: "U1",
    lesson: "L3",
    order: 11
  },
  {
    category: "句型",
    title: "Il y a 句型",
    content: `**Il y a** 表示"有"，用于描述某地存在某物或某人。

**用法：**
- Il y a + 名词
- Il y a un concert. (有一场音乐会。)
- Il y a des arbres. (有一些树。)

**否定形式：**
- Il n'y a pas de + 名词
- Il n'y a pas de bruit. (没有噪音。)

**疑问形式：**
- Y a-t-il ... ? / Est-ce qu'il y a ... ?
- Y a-t-il un restaurant ? (有餐厅吗？)`,
    examples: JSON.stringify([
      { french: "Il y a un concert.", chinese: "有一场音乐会。" },
      { french: "Il n'y a pas de bruit.", chinese: "没有噪音。" },
      { french: "Y a-t-il un parc ?", chinese: "有公园吗？" }
    ]),
    unit: "U1",
    lesson: "L3",
    order: 12
  },
  {
    category: "句型",
    title: "Il faut 句型",
    content: `**Il faut** 表示"必须、需要"，是非人称动词。

**用法：**
1. **Il faut + 名词**：需要...
   - Il faut du temps. (需要时间。)
   - Il faut de la farine. (需要面粉。)

2. **Il faut + 动词不定式**：必须做...
   - Il faut partir. (必须出发。)
   - Il faut travailler. (必须工作。)

**否定形式：**
- Il ne faut pas + 动词不定式
- Il ne faut pas partir. (不能出发。)`,
    examples: JSON.stringify([
      { french: "Il faut de la farine.", chinese: "需要面粉。" },
      { french: "Il faut préparer le repas.", chinese: "必须准备饭菜。" }
    ]),
    unit: "U2",
    lesson: "L5",
    order: 13
  }
];

async function seedData() {
  try {
    console.log("开始导入数据...");
    
    // 导入词汇数据
    console.log("导入词汇数据...");
    for (const vocab of vocabularyData) {
      await db.insert(vocabulary).values(vocab);
    }
    console.log(`✓ 已导入 ${vocabularyData.length} 个词汇`);
    
    // 导入动词变位数据
    console.log("导入动词变位数据...");
    for (const verb of verbConjugationData) {
      await db.insert(verbConjugation).values(verb);
    }
    console.log(`✓ 已导入 ${verbConjugationData.length} 个动词变位`);
    
    // 导入语法数据
    console.log("导入语法数据...");
    for (const gram of grammarData) {
      await db.insert(grammar).values(gram);
    }
    console.log(`✓ 已导入 ${grammarData.length} 个语法点`);
    
    console.log("✓ 所有数据导入完成！");
    process.exit(0);
  } catch (error) {
    console.error("导入数据时出错：", error);
    process.exit(1);
  }
}

seedData();
