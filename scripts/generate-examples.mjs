import { drizzle } from "drizzle-orm/mysql2";
import { vocabulary } from "../drizzle/schema.ts";
import { eq } from "drizzle-orm";
import dotenv from "dotenv";

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

// 为常用词汇生成例句的映射表
const exampleSentences = {
  // 第一单元 L1
  "bonjour": {
    fr: "Bonjour, comment allez-vous ?",
    zh: "你好,您好吗?"
  },
  "madame": {
    fr: "Bonjour madame, je suis Pierre.",
    zh: "您好女士,我是皮埃尔。"
  },
  "monsieur": {
    fr: "Bonjour monsieur, enchanté !",
    zh: "您好先生,很高兴认识您!"
  },
  "mademoiselle": {
    fr: "Bonjour mademoiselle, comment vous appelez-vous ?",
    zh: "您好小姐,您叫什么名字?"
  },
  "je": {
    fr: "Je suis étudiant.",
    zh: "我是学生。"
  },
  "vous": {
    fr: "Vous êtes français ?",
    zh: "您是法国人吗?"
  },
  "être": {
    fr: "Je suis chinois.",
    zh: "我是中国人。"
  },
  "s'appeler": {
    fr: "Je m'appelle Marie.",
    zh: "我叫玛丽。"
  },
  "comment": {
    fr: "Comment allez-vous ?",
    zh: "您好吗?"
  },
  "aller": {
    fr: "Je vais bien, merci.",
    zh: "我很好,谢谢。"
  },
  "bien": {
    fr: "Ça va bien.",
    zh: "很好。"
  },
  "merci": {
    fr: "Merci beaucoup !",
    zh: "非常感谢!"
  },
  "et": {
    fr: "Et vous, comment allez-vous ?",
    zh: "您呢,您好吗?"
  },
  "au revoir": {
    fr: "Au revoir, à bientôt !",
    zh: "再见,回头见!"
  },
  
  // 第一单元 L2
  "oui": {
    fr: "Oui, je suis français.",
    zh: "是的,我是法国人。"
  },
  "non": {
    fr: "Non, je ne suis pas anglais.",
    zh: "不,我不是英国人。"
  },
  "français": {
    fr: "Je parle français.",
    zh: "我说法语。"
  },
  "chinois": {
    fr: "Elle est chinoise.",
    zh: "她是中国人。"
  },
  "anglais": {
    fr: "Il est anglais.",
    zh: "他是英国人。"
  },
  "américain": {
    fr: "Vous êtes américain ?",
    zh: "您是美国人吗?"
  },
  "japonais": {
    fr: "Elle est japonaise.",
    zh: "她是日本人。"
  },
  "allemand": {
    fr: "Il parle allemand.",
    zh: "他说德语。"
  },
  "étudiant": {
    fr: "Je suis étudiant en français.",
    zh: "我是法语专业的学生。"
  },
  "professeur": {
    fr: "Elle est professeur de français.",
    zh: "她是法语老师。"
  },
  "parler": {
    fr: "Je parle français et anglais.",
    zh: "我说法语和英语。"
  },
  
  // 第一单元 L3
  "habiter": {
    fr: "J'habite à Paris.",
    zh: "我住在巴黎。"
  },
  "Paris": {
    fr: "Paris est une belle ville.",
    zh: "巴黎是一座美丽的城市。"
  },
  "Pékin": {
    fr: "J'habite à Pékin.",
    zh: "我住在北京。"
  },
  "ville": {
    fr: "C'est une grande ville.",
    zh: "这是一座大城市。"
  },
  "rue": {
    fr: "J'habite rue de la Paix.",
    zh: "我住在和平街。"
  },
  "numéro": {
    fr: "Mon numéro de téléphone est le 01 23 45 67 89.",
    zh: "我的电话号码是01 23 45 67 89。"
  },
  "téléphone": {
    fr: "Quel est votre numéro de téléphone ?",
    zh: "您的电话号码是多少?"
  },
  "adresse": {
    fr: "Quelle est votre adresse ?",
    zh: "您的地址是什么?"
  },
  "où": {
    fr: "Où habitez-vous ?",
    zh: "您住在哪里?"
  },
  "quel": {
    fr: "Quel est votre nom ?",
    zh: "您叫什么名字?"
  },
  
  // 第一单元 L4
  "avoir": {
    fr: "J'ai vingt ans.",
    zh: "我二十岁。"
  },
  "an": {
    fr: "J'ai vingt-cinq ans.",
    zh: "我二十五岁。"
  },
  "âge": {
    fr: "Quel âge avez-vous ?",
    zh: "您多大了?"
  },
  "famille": {
    fr: "J'ai une grande famille.",
    zh: "我有一个大家庭。"
  },
  "père": {
    fr: "Mon père est professeur.",
    zh: "我父亲是老师。"
  },
  "mère": {
    fr: "Ma mère est médecin.",
    zh: "我母亲是医生。"
  },
  "frère": {
    fr: "J'ai un frère.",
    zh: "我有一个哥哥/弟弟。"
  },
  "sœur": {
    fr: "J'ai deux sœurs.",
    zh: "我有两个姐姐/妹妹。"
  },
  "enfant": {
    fr: "Ils ont trois enfants.",
    zh: "他们有三个孩子。"
  },
  "fils": {
    fr: "C'est mon fils.",
    zh: "这是我儿子。"
  },
  "fille": {
    fr: "C'est ma fille.",
    zh: "这是我女儿。"
  },
  "mari": {
    fr: "Mon mari est ingénieur.",
    zh: "我丈夫是工程师。"
  },
  "femme": {
    fr: "Ma femme est avocate.",
    zh: "我妻子是律师。"
  },
  
  // 第一单元 L5
  "aimer": {
    fr: "J'aime le français.",
    zh: "我喜欢法语。"
  },
  "adorer": {
    fr: "J'adore la musique.",
    zh: "我热爱音乐。"
  },
  "préférer": {
    fr: "Je préfère le thé.",
    zh: "我更喜欢茶。"
  },
  "musique": {
    fr: "J'écoute de la musique.",
    zh: "我听音乐。"
  },
  "cinéma": {
    fr: "Je vais au cinéma.",
    zh: "我去电影院。"
  },
  "sport": {
    fr: "Je fais du sport.",
    zh: "我做运动。"
  },
  "livre": {
    fr: "Je lis un livre.",
    zh: "我读一本书。"
  },
  "film": {
    fr: "Je regarde un film.",
    zh: "我看一部电影。"
  },
  "lire": {
    fr: "J'aime lire.",
    zh: "我喜欢阅读。"
  },
  "regarder": {
    fr: "Je regarde la télévision.",
    zh: "我看电视。"
  },
  "écouter": {
    fr: "J'écoute de la musique classique.",
    zh: "我听古典音乐。"
  },
  
  // 第二单元 L1
  "matin": {
    fr: "Je me lève tôt le matin.",
    zh: "我早上起得早。"
  },
  "midi": {
    fr: "Je déjeune à midi.",
    zh: "我中午吃午饭。"
  },
  "soir": {
    fr: "Je rentre à la maison le soir.",
    zh: "我晚上回家。"
  },
  "heure": {
    fr: "Quelle heure est-il ?",
    zh: "现在几点了?"
  },
  "jour": {
    fr: "Quel jour sommes-nous ?",
    zh: "今天星期几?"
  },
  "lundi": {
    fr: "Aujourd'hui, c'est lundi.",
    zh: "今天是星期一。"
  },
  "mardi": {
    fr: "Je travaille le mardi.",
    zh: "我星期二工作。"
  },
  "mercredi": {
    fr: "Le mercredi, j'ai cours de français.",
    zh: "星期三我有法语课。"
  },
  "jeudi": {
    fr: "Je vais au cinéma le jeudi.",
    zh: "我星期四去电影院。"
  },
  "vendredi": {
    fr: "Le vendredi soir, je sors avec des amis.",
    zh: "星期五晚上我和朋友出去。"
  },
  "samedi": {
    fr: "Le samedi, je fais du sport.",
    zh: "星期六我做运动。"
  },
  "dimanche": {
    fr: "Le dimanche, je me repose.",
    zh: "星期日我休息。"
  },
  "travailler": {
    fr: "Je travaille du lundi au vendredi.",
    zh: "我从星期一工作到星期五。"
  },
  
  // 第二单元 L2
  "manger": {
    fr: "Je mange à la cantine.",
    zh: "我在食堂吃饭。"
  },
  "boire": {
    fr: "Je bois du café.",
    zh: "我喝咖啡。"
  },
  "café": {
    fr: "Je prends un café.",
    zh: "我喝一杯咖啡。"
  },
  "thé": {
    fr: "Je préfère le thé.",
    zh: "我更喜欢茶。"
  },
  "eau": {
    fr: "Je bois de l'eau.",
    zh: "我喝水。"
  },
  "pain": {
    fr: "Je mange du pain.",
    zh: "我吃面包。"
  },
  "viande": {
    fr: "Je ne mange pas de viande.",
    zh: "我不吃肉。"
  },
  "légume": {
    fr: "J'aime les légumes.",
    zh: "我喜欢蔬菜。"
  },
  "fruit": {
    fr: "Je mange des fruits.",
    zh: "我吃水果。"
  },
  "restaurant": {
    fr: "Je vais au restaurant.",
    zh: "我去餐厅。"
  },
  "déjeuner": {
    fr: "Je déjeune à midi.",
    zh: "我中午吃午饭。"
  },
  "dîner": {
    fr: "Je dîne à 19 heures.",
    zh: "我晚上7点吃晚饭。"
  },
  
  // 第二单元 L3
  "faire": {
    fr: "Je fais mes devoirs.",
    zh: "我做作业。"
  },
  "cours": {
    fr: "J'ai cours de français.",
    zh: "我有法语课。"
  },
  "école": {
    fr: "Je vais à l'école.",
    zh: "我去学校。"
  },
  "université": {
    fr: "Je suis à l'université.",
    zh: "我在大学。"
  },
  "classe": {
    fr: "Je suis en classe.",
    zh: "我在上课。"
  },
  "leçon": {
    fr: "J'apprends la leçon.",
    zh: "我学习这一课。"
  },
  "exercice": {
    fr: "Je fais des exercices.",
    zh: "我做练习。"
  },
  "étudier": {
    fr: "J'étudie le français.",
    zh: "我学习法语。"
  },
  "apprendre": {
    fr: "J'apprends le français.",
    zh: "我学法语。"
  },
  "comprendre": {
    fr: "Je comprends la leçon.",
    zh: "我理解这一课。"
  },
  
  // 第二单元 L4
  "vouloir": {
    fr: "Je veux apprendre le français.",
    zh: "我想学法语。"
  },
  "pouvoir": {
    fr: "Je peux vous aider.",
    zh: "我可以帮助您。"
  },
  "devoir": {
    fr: "Je dois partir.",
    zh: "我必须走了。"
  },
  "partir": {
    fr: "Je pars demain.",
    zh: "我明天出发。"
  },
  "arriver": {
    fr: "J'arrive à 8 heures.",
    zh: "我8点到。"
  },
  "venir": {
    fr: "Je viens de Paris.",
    zh: "我来自巴黎。"
  },
  "sortir": {
    fr: "Je sors ce soir.",
    zh: "我今晚出去。"
  },
  "entrer": {
    fr: "J'entre dans la salle.",
    zh: "我进入房间。"
  },
  "rester": {
    fr: "Je reste à la maison.",
    zh: "我待在家里。"
  },
  "rentrer": {
    fr: "Je rentre chez moi.",
    zh: "我回家。"
  },
  
  // 第二单元 L5
  "grand": {
    fr: "C'est une grande ville.",
    zh: "这是一座大城市。"
  },
  "petit": {
    fr: "J'ai un petit appartement.",
    zh: "我有一个小公寓。"
  },
  "beau": {
    fr: "C'est un beau jour.",
    zh: "这是美好的一天。"
  },
  "bon": {
    fr: "C'est bon !",
    zh: "很好吃!"
  },
  "mauvais": {
    fr: "Il fait mauvais temps.",
    zh: "天气不好。"
  },
  "nouveau": {
    fr: "J'ai un nouveau livre.",
    zh: "我有一本新书。"
  },
  "vieux": {
    fr: "C'est une vieille maison.",
    zh: "这是一座老房子。"
  },
  "jeune": {
    fr: "Elle est jeune.",
    zh: "她很年轻。"
  },
  "joli": {
    fr: "C'est une jolie fleur.",
    zh: "这是一朵漂亮的花。"
  },
  "blanc": {
    fr: "J'ai une chemise blanche.",
    zh: "我有一件白衬衫。"
  },
  "noir": {
    fr: "Il porte un pantalon noir.",
    zh: "他穿一条黑裤子。"
  },
  "rouge": {
    fr: "J'aime la couleur rouge.",
    zh: "我喜欢红色。"
  },
  "bleu": {
    fr: "Le ciel est bleu.",
    zh: "天空是蓝色的。"
  },
  "vert": {
    fr: "Les arbres sont verts.",
    zh: "树是绿色的。"
  },
  "jaune": {
    fr: "C'est une fleur jaune.",
    zh: "这是一朵黄花。"
  }
};

async function generateExamples() {
  try {
    console.log("开始为词汇生成例句...");
    
    // 获取所有词汇
    const allVocab = await db.select().from(vocabulary);
    console.log(`共有 ${allVocab.length} 个词汇需要处理`);
    
    let updated = 0;
    let skipped = 0;
    
    for (const vocab of allVocab) {
      const word = vocab.french.toLowerCase().trim();
      
      // 检查是否有预定义的例句
      if (exampleSentences[word]) {
        const example = exampleSentences[word];
        await db.update(vocabulary)
          .set({
            exampleFr: example.fr,
            exampleZh: example.zh
          })
          .where(eq(vocabulary.id, vocab.id));
        
        updated++;
        console.log(`✓ 更新: ${vocab.french} - ${example.fr}`);
      } else {
        skipped++;
      }
    }
    
    console.log(`\n完成！`);
    console.log(`- 已更新: ${updated} 个词汇`);
    console.log(`- 跳过: ${skipped} 个词汇（没有预定义例句）`);
    
  } catch (error) {
    console.error("生成例句时出错:", error);
    throw error;
  }
}

generateExamples()
  .then(() => {
    console.log("例句生成完成");
    process.exit(0);
  })
  .catch((error) => {
    console.error("错误:", error);
    process.exit(1);
  });
