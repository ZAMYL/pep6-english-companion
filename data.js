// ===================================
// 佘老师个人教学资料 - 六年级上册
// ===================================

var UNITS = [
  {
    "id": "u1",
    "title": "Unit 1",
    "subtitle": "How was your weekend?",
    "theme": "#FF8C94",
    "icon": "🏖️",
    "words": [
      {
        "en": "was",
        "phonetic": "wəz",
        "cn": "be的第一和第三人称单数过去式",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "我子",
          "association": "我(w)是(as)过去式，昨天发生的事",
          "example": "I was happy yesterday. 我昨天很开心。",
          "breakdown": ""
        }
      },
      {
        "en": "climb",
        "phonetic": "klaım",
        "cn": "攀登;爬",
        "tips": "",
        "mnemonic": {
          "homophone": "可来母",
          "association": "爬山手脚并用，爬(cl)上(imb)高峰",
          "example": "Let us climb the mountain! 我们去爬山吧！",
          "breakdown": ""
        }
      },
      {
        "en": "kilometre",
        "phonetic": "kıləmi:tə(r)",
        "cn": "千米;公里 (=km)",
        "tips": "",
        "mnemonic": {
          "homophone": "克洛米特",
          "association": "kilo(千)+metre(米)=千米",
          "example": "It is one kilometre away. 有一公里远。",
          "breakdown": "kilo(千) + metre(米)"
        }
      },
      {
        "en": "gingerbread house",
        "phonetic": "dzındzəbred haʊs",
        "cn": "姜饼屋",
        "tips": "",
        "mnemonic": {
          "homophone": "金哲布瑞德豪斯",
          "association": "姜饼做的童话糖果屋",
          "example": "I made a gingerbread house! 我做了一个姜饼屋！",
          "breakdown": "ginger(姜) + bread(面包) + house(房子)"
        }
      },
      {
        "en": "send",
        "phonetic": "send",
        "cn": "邮寄;发送",
        "tips": "",
        "mnemonic": {
          "homophone": "散的",
          "association": "发送(send)信息像散开的信鸽",
          "example": "Please send me a message. 请给我发个消息。",
          "breakdown": ""
        }
      },
      {
        "en": "go",
        "phonetic": "gəu",
        "cn": "去;走 (过去式went)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "够",
          "association": "出发！够(g)到(o)目标",
          "example": "Let us go to school! 我们去上学吧！",
          "breakdown": ""
        }
      },
      {
        "en": "thousand",
        "phonetic": "θauznd",
        "cn": "一千",
        "tips": "",
        "mnemonic": {
          "homophone": "烧人的",
          "association": "一千个太阳火辣辣烧人",
          "example": "A thousand stars shine at night. 夜空有一千颗星星。",
          "breakdown": ""
        }
      },
      {
        "en": "clay",
        "phonetic": "klei",
        "cn": "黏土;陶土",
        "tips": "",
        "mnemonic": {
          "homophone": "可累",
          "association": "揉黏土可累了但很有趣",
          "example": "We made a pot with clay. 我们用黏土做了罐子。",
          "breakdown": ""
        }
      },
      {
        "en": "see",
        "phonetic": "si:",
        "cn": "看见 (过去式saw)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "细",
          "association": "仔细看(see)才能看清楚",
          "example": "I can see a rainbow! 我能看见彩虹！",
          "breakdown": ""
        }
      },
      {
        "en": "village",
        "phonetic": "vılıd3",
        "cn": "村庄;村镇",
        "tips": "",
        "mnemonic": {
          "homophone": "威力局",
          "association": "小村庄安静有威力",
          "example": "I live in a small village. 我住在一个小村庄。",
          "breakdown": ""
        }
      },
      {
        "en": "eat",
        "phonetic": "i:t",
        "cn": "吃 (过去式ate)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "亿特",
          "association": "吃(eat)是天下第一大事",
          "example": "Let us eat lunch together! 一起吃午饭吧！",
          "breakdown": ""
        }
      },
      {
        "en": "dry",
        "phonetic": "draı",
        "cn": "干的",
        "tips": "",
        "mnemonic": {
          "homophone": "拽",
          "association": "干的(dry)衣服一拽就收",
          "example": "My hair is dry now. 我头发现在干了。",
          "breakdown": ""
        }
      },
      {
        "en": "take",
        "phonetic": "teik",
        "cn": "做(某个动作;和名词连用代替某个动词, 过去式took)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "忒可",
          "association": "拿(take)走特别可以",
          "example": "Take your umbrella. 带上你的伞。",
          "breakdown": ""
        }
      },
      {
        "en": "view",
        "phonetic": "vju:",
        "cn": "景色",
        "tips": "",
        "mnemonic": {
          "homophone": "为友",
          "association": "美丽风景(view)为友分享",
          "example": "What a beautiful view! 多美的景色！",
          "breakdown": ""
        }
      },
      {
        "en": "inspiring",
        "phonetic": "ın'spaıərın",
        "cn": "鼓舞人心的",
        "tips": "",
        "mnemonic": {
          "homophone": "因斯拜尔令",
          "association": "鼓舞人心的事激励我们",
          "example": "That story is so inspiring! 太鼓舞人心了！",
          "breakdown": "in(进入) + spir(呼吸) + ing"
        }
      },
      {
        "en": "bamboo",
        "phonetic": "bæm'bu:",
        "cn": "竹;竹子",
        "tips": "",
        "mnemonic": {
          "homophone": "半部",
          "association": "竹子像半部绿色屏风",
          "example": "Pandas love to eat bamboo. 熊猫爱吃竹子。",
          "breakdown": ""
        }
      },
      {
        "en": "pumpkin",
        "phonetic": "pampkin",
        "cn": "南瓜",
        "tips": "",
        "mnemonic": {
          "homophone": "胖木金",
          "association": "胖胖的金色南瓜",
          "example": "We made a pumpkin lantern. 我们做了南瓜灯。",
          "breakdown": ""
        }
      },
      {
        "en": "restaurant",
        "phonetic": "restront",
        "cn": "餐馆;餐厅",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞斯特让特",
          "association": "rest(休息)的餐厅",
          "example": "Let us eat at the restaurant. 我们去餐厅吃饭吧。",
          "breakdown": "rest(休息) + aur + ant"
        }
      },
      {
        "en": "airport",
        "phonetic": "eəpɔ:t",
        "cn": "机场",
        "tips": "",
        "mnemonic": {
          "homophone": "爱尔波特",
          "association": "air(天空)+port(港口)=机场",
          "example": "We went to the airport. 我们去了机场。",
          "breakdown": "air(天空) + port(港口)"
        }
      },
      {
        "en": "New Zealand",
        "phonetic": "nju: 'zi:lənd",
        "cn": "新西兰",
        "tips": "",
        "mnemonic": {
          "homophone": "纽西兰",
          "association": "新西兰在南半球有可爱的绵羊",
          "example": "New Zealand is very beautiful. 新西兰非常美丽。",
          "breakdown": ""
        }
      },
      {
        "en": "Hong Kong-Zhuhai-Macao Bridge",
        "phonetic": "hɒŋ kɒŋ ʒu:haı məkæo brıdʒ",
        "cn": "港珠澳大桥",
        "tips": "",
        "mnemonic": {
          "homophone": "港珠澳大桥",
          "association": "世界最长跨海大桥",
          "example": "The bridge is 55 kilometres long! 这座桥55公里长！",
          "breakdown": ""
        }
      },
      {
        "en": "Paris",
        "phonetic": "pæris",
        "cn": "巴黎",
        "tips": "",
        "mnemonic": {
          "homophone": "巴黎",
          "association": "巴黎埃菲尔铁塔的故乡",
          "example": "Paris is the city of light. 巴黎是光之城。",
          "breakdown": ""
        }
      },
      {
        "en": "Eiffel Tower",
        "phonetic": "aıfəl taʊə(r)",
        "cn": "埃菲尔铁塔",
        "tips": "",
        "mnemonic": {
          "homophone": "埃菲尔铁塔",
          "association": "巴黎铁塔高324米",
          "example": "The Eiffel Tower is amazing! 埃菲尔铁塔太棒了！",
          "breakdown": ""
        }
      },
      {
        "en": "Terracotta Warriors",
        "phonetic": "terəkɒtə wɔrıəz",
        "cn": "兵马俑",
        "tips": "",
        "mnemonic": {
          "homophone": "兵马俑",
          "association": "西安兵马俑秦始皇的军队",
          "example": "The Terracotta Warriors are world-famous. 兵马俑举世闻名。",
          "breakdown": ""
        }
      },
      {
        "en": "Jinggangshan Revolution Museum",
        "phonetic": "dʒıŋgɑːŋʃɑːn revəlu:ʃn mju:ziəm",
        "cn": "井冈山革命博物馆",
        "tips": "",
        "mnemonic": {
          "homophone": "井冈山革命博物馆",
          "association": "红色革命圣地井冈山",
          "example": "We visited the museum. 我们参观了博物馆。",
          "breakdown": ""
        }
      },
      {
        "en": "the Red Army",
        "phonetic": "ðə red ɑːmi",
        "cn": "红军",
        "tips": "",
        "mnemonic": {
          "homophone": "红军",
          "association": "红军是中国革命的英雄队伍",
          "example": "The Red Army was very brave. 红军非常勇敢。",
          "breakdown": ""
        }
      }
    ],
    "sentences": [
      {
        "en": "How was your weekend?",
        "cn": "你周末过得怎么样？",
        "chunks": [
          {
            "en": "How was",
            "cn": "怎么样"
          },
          {
            "en": "your weekend?",
            "cn": "你周末？"
          }
        ]
      },
      {
        "en": "It was great! I climbed the Great Wall.",
        "cn": "非常棒！我去爬长城了。",
        "chunks": [
          {
            "en": "It was great!",
            "cn": "非常棒！"
          },
          {
            "en": "I climbed",
            "cn": "我爬了"
          },
          {
            "en": "the Great Wall.",
            "cn": "长城。"
          }
        ]
      },
      {
        "en": "What did you do, Peter?",
        "cn": "你做什么了，彼得？",
        "chunks": [
          {
            "en": "What did you do,",
            "cn": "你做什么了，"
          },
          {
            "en": "Peter?",
            "cn": "彼得？"
          }
        ]
      },
      {
        "en": "I visited the \"Gingerbread House\" last Saturday.",
        "cn": "我上个星期六去参观“姜饼屋”了。",
        "chunks": [
          {
            "en": "I visited",
            "cn": "我参观了"
          },
          {
            "en": "the \"Gingerbread House\"",
            "cn": "姜饼屋"
          },
          {
            "en": "last Saturday.",
            "cn": "上个星期六。"
          }
        ]
      },
      {
        "en": "Where did you go over the summer holidays, Binbin?",
        "cn": "你暑假去哪儿了，斌斌？",
        "chunks": [
          {
            "en": "Where did you go",
            "cn": "你去了哪里"
          },
          {
            "en": "over the summer holidays,",
            "cn": "暑假期间，"
          },
          {
            "en": "Binbin?",
            "cn": "斌斌？"
          }
        ]
      },
      {
        "en": "I went to Xi'an with my family.",
        "cn": "我和家人去西安了。",
        "chunks": [
          {
            "en": "I went to Xi'an",
            "cn": "我去了西安"
          },
          {
            "en": "with my family.",
            "cn": "和家人一起。"
          }
        ]
      },
      {
        "en": "What did you do there?",
        "cn": "你们在那儿做了些什么？",
        "chunks": [
          {
            "en": "What did you do",
            "cn": "你们做了什么"
          },
          {
            "en": "there?",
            "cn": "那里？"
          }
        ]
      },
      {
        "en": "We went to see the Terracotta Warriors.",
        "cn": "我们去看兵马俑了。",
        "chunks": [
          {
            "en": "We went to see",
            "cn": "我们去看了"
          },
          {
            "en": "the Terracotta Warriors.",
            "cn": "兵马俑。"
          }
        ]
      },
      {
        "en": "What else did you do?",
        "cn": "你们还做什么了？",
        "chunks": [
          {
            "en": "What else",
            "cn": "还有什么"
          },
          {
            "en": "did you do?",
            "cn": "你们做了？"
          }
        ]
      }
    ],
    "grammar": {
      "title": "一般过去时 Simple Past",
      "desc": "描述过去发生的事情，动词要用过去式。",
      "rules": [
        {
          "title": "陈述句",
          "pattern": "主语 + 动词过去式 + 其他",
          "examples": [
            "I climbed the Great Wall.",
            "We went to Xi'an.",
            "She visited the museum."
          ]
        },
        {
          "title": "疑问句",
          "pattern": "How was + 主语? / What did + 主语 + do?",
          "examples": [
            "How was your weekend?",
            "What did you do?",
            "Where did you go?"
          ]
        },
        {
          "title": "规则动词变过去式",
          "pattern": "动词 + ed",
          "examples": [
            "visit → visited",
            "climb → climbed",
            "walk → walked"
          ]
        },
        {
          "title": "不规则动词",
          "pattern": "需单独记忆",
          "examples": [
            "go → went",
            "see → saw",
            "eat → ate",
            "take → took",
            "is → was"
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Zhang Peng",
          "Peter"
        ],
        "lines": [
          {
            "speaker": "Zhang Peng",
            "en": "Hi, Peter! How was your weekend?",
            "cn": "嗨彼得！你周末过得怎么样？"
          },
          {
            "speaker": "Peter",
            "en": "Not too bad, thanks. And you?",
            "cn": "还不错谢谢。你呢？"
          },
          {
            "speaker": "Zhang Peng",
            "en": "It was great! I climbed the Great Wall.",
            "cn": "非常棒！我去爬长城了。"
          },
          {
            "speaker": "Peter",
            "en": "Wow! The Great Wall is amazing.",
            "cn": "哇！长城太了不起了。"
          },
          {
            "speaker": "Zhang Peng",
            "en": "Yes, it is! It's 21,000 kilometres in all. What did you do, Peter?",
            "cn": "是的！总长两万一千公里。你做了什么彼得？"
          },
          {
            "speaker": "Peter",
            "en": "I visited the Gingerbread House last Saturday.",
            "cn": "我上周六参观了姜饼屋。"
          },
          {
            "speaker": "Zhang Peng",
            "en": "What did you do there? Eat gingerbread?",
            "cn": "你在那儿做了什么？吃姜饼吗？"
          },
          {
            "speaker": "Peter",
            "en": "Ha! Ha! No! It's a beautiful train station in New Zealand.",
            "cn": "哈哈不是！那是新西兰一个漂亮的火车站。"
          },
          {
            "speaker": "Zhang Peng",
            "en": "That sounds interesting. Please send me some pictures.",
            "cn": "听起来很有趣。请给我发些照片。"
          }
        ],
        "title": "A. What famous landmarks do you know?"
      },
      {
        "speakers": [
          "Binbin",
          "Sarah",
          "Amy"
        ],
        "lines": [
          {
            "speaker": "Amy",
            "en": "Where did you go over the summer holidays, Binbin?",
            "cn": "你暑假去哪儿了斌斌？"
          },
          {
            "speaker": "Binbin",
            "en": "I went to Xi'an with my family.",
            "cn": "我和家人去西安了。"
          },
          {
            "speaker": "Sarah",
            "en": "I like Xi'an very much. What did you do there?",
            "cn": "我非常喜欢西安。你们在那儿做了什么？"
          },
          {
            "speaker": "Binbin",
            "en": "We ate some famous Xi'an noodles. Then we went to see the Terracotta Warriors.",
            "cn": "我们吃了西安面条，然后去看了兵马俑。"
          },
          {
            "speaker": "Sarah",
            "en": "Wow! I really want to go there! How was it?",
            "cn": "哇！我真的很想去！怎么样？"
          },
          {
            "speaker": "Binbin",
            "en": "Amazing! There are over seven thousand clay warriors and one hundred horses.",
            "cn": "太棒了！有超过七千个陶土士兵和一百匹马。"
          },
          {
            "speaker": "Amy",
            "en": "I saw pictures on the internet. What else did you do?",
            "cn": "我在网上看过图片。你们还做了什么？"
          },
          {
            "speaker": "Binbin",
            "en": "Well, we walked around the old city and rode bikes on the old city wall.",
            "cn": "我们在老城逛了逛，还在城墙上骑了自行车。"
          },
          {
            "speaker": "Amy",
            "en": "That sounds great fun!",
            "cn": "听起来太好玩了！"
          }
        ],
        "title": "B. What makes a trip special?"
      }
    ],
    "coreQuestion": {
      "q": "Why do we travel to different places?",
      "cn": "我们为什么要去不同的地方旅行？"
    },
    "letsLearn": [
      {
        "en": "Amy walked around the Palace Museum for hours.",
        "cn": "艾米在故宫走了好几个小时。",
        "tip": "故宫有8700多间房屋"
      },
      {
        "en": "Mike visited the Hong Kong-Zhuhai-Macao Bridge.",
        "cn": "迈克参观了港珠澳大桥。"
      },
      {
        "en": "Zhang Peng climbed Mount Taishan, over 1,600 steps.",
        "cn": "张鹏爬了泰山，1600多级台阶。"
      },
      {
        "en": "Liu Jia's family travelled to Paris and visited the Eiffel Tower.",
        "cn": "刘佳的家人去了巴黎，参观了埃菲尔铁塔。"
      },
      {
        "en": "Oliver and his cousin watched a show at the Sydney Opera House.",
        "cn": "奥利弗和表弟在悉尼歌剧院看了一场演出。",
        "tip": "外形像贝壳"
      },
      {
        "en": "Sarah went to Wuhan. She ate hot dry noodles.",
        "cn": "莎拉去了武汉，吃了热干面。",
        "tip": "黄鹤楼距今1800多年"
      },
      {
        "en": "Binbin and Xinxin went to the village nearby. They saw beautiful flowers.",
        "cn": "斌斌和欣欣去了附近的村庄，看到了漂亮的花。",
        "tip": "以桃子闻名"
      },
      {
        "en": "Chen Jie took a trip to Singapore City. She took nice photos there.",
        "cn": "陈洁去了新加坡城，拍了好看的照片。",
        "tip": "狮城"
      },
      {
        "en": "Amy took a trip to Shanghai. The view from the tower was great.",
        "cn": "艾米去了上海，塔上的景色很棒。",
        "tip": "东方明珠高468米"
      }
    ],
    "reading": {
      "title": "Jinggang Mountains Travel Reviews",
      "cnTitle": "井冈山游记点评",
      "type": "旅行点评",
      "passages": [
        {
          "title": "A Must-See",
          "author": "Sun Lin from Xining, China",
          "stars": 5,
          "text": "My trip to the Jinggangshan Revolution Museum was amazing! I walked around the museum for hours and saw many old books and photos. The volunteers told great stories about the Red Army. The stories were really inspiring. I learnt a lot. Do you want to learn more about the Red Army? You should go there!",
          "cn": "我去井冈山革命博物馆的旅行太棒了！我在博物馆里走了好几个小时，看到了很多旧书和照片。志愿者讲了关于红军的精彩故事，这些故事真的鼓舞人心。我学到了很多。你想了解更多红军的故事吗？你应该去那里！",
                      "sentences": [
            {
              "en": "My trip to the Jinggangshan Revolution Museum was amazing!",
              "cn": "我去井冈山革命博物馆的旅行太棒了！"
            },
            {
              "en": "I walked around the museum for hours and saw many old books and photos.",
              "cn": "我在博物馆里走了好几个小时，看到了很多旧书和照片。"
            },
            {
              "en": "The volunteers told great stories about the Red Army.",
              "cn": "志愿者讲了关于红军的精彩故事。"
            },
            {
              "en": "The stories were really inspiring.",
              "cn": "这些故事真的鼓舞人心。"
            },
            {
              "en": "I learnt a lot.",
              "cn": "我学到了很多。"
            },
            {
              "en": "Do you want to learn more about the Red Army?",
              "cn": "你想了解更多红军的故事吗？"
            },
            {
              "en": "You should go there!",
              "cn": "你应该去那里！"
            }
            ]
,
          "starsStr": "★★★★★",
          "summary": "作者参观井冈山革命博物馆，看了历史照片和文物，听志愿者讲红军故事，深受鼓舞，推荐大家也去看看。",
          "vocab": [
            {
              "en": "museum",
              "phonetic": "mjuːˈziːəm",
              "cn": "博物馆"
            },
            {
              "en": "volunteer",
              "phonetic": "ˌvɒlənˈtɪə",
              "cn": "志愿者"
            },
            {
              "en": "inspiring",
              "phonetic": "ɪnˈspaɪərɪŋ",
              "cn": "鼓舞人心的"
            },
            {
              "en": "Red Army",
              "phonetic": "red ˈɑːmi",
              "cn": "红军"
            },
            {
              "en": "learnt",
              "phonetic": "lɜːnt",
              "cn": "学到"
            }
          ],
          "highlights": [
            {
              "en": "The volunteers told great stories about the Red Army.",
              "cn": "志愿者讲了关于红军的精彩故事。",
              "why": "told great stories生动描述讲故事"
            },
            {
              "en": "The stories were really inspiring. I learnt a lot.",
              "cn": "这些故事真的鼓舞人心，我学到了很多。",
              "why": "inspiring和learnt a lot表达收获"
            },
            {
              "en": "Do you want to learn more? You should go there!",
              "cn": "你想了解更多吗？你应该去那里！",
              "why": "反问句+推荐，很好的结尾"
            }
          ],
          "writingTip": "写参观记：去过哪里/看到什么/感受如何，用过去式。"
        },
        {
          "title": "Wonderful Views and Food",
          "author": "Colin from London, UK",
          "stars": 5,
          "text": "This was a great place for a summer trip! We climbed the Jinggang Mountains and took many photos of the bamboo forest and beautiful waterfalls. We tried delicious pumpkin soup and red rice in a nice restaurant too. The Jinggang Mountains are only about 1.5 hours from the airport by bus. I want to go there again!",
          "cn": "这是夏天旅游的好地方！我们爬了井冈山，拍了很多竹林和美丽瀑布的照片。我们在一家不错的餐馆喝了美味的南瓜汤，吃了红米饭。井冈山离机场只有大约一个半小时的车程。我想再去一次！",
          "sentences": [
            {
              "en": "This was a great place for a summer trip!",
              "cn": "这是夏天旅游的好地方。"
            },
            {
              "en": "We climbed the Jinggang Mountains and took many photos of the bamboo forest and beautiful waterfalls.",
              "cn": "我们爬了井冈山，拍了很多竹林和美丽瀑布的照片。"
            },
            {
              "en": "We tried delicious pumpkin soup and red rice in a nice restaurant too.",
              "cn": "我们在一家不错的餐馆喝了美味的南瓜汤，吃了红米饭。"
            },
            {
              "en": "The Jinggang Mountains are only about 1.",
              "cn": "井冈山离机场只有大约一个半小时的车程。"
            },
            {
              "en": "5 hours from the airport by bus.",
              "cn": "我想再去一次。"
            },
            {
              "en": "I want to go there again!",
              "cn": "我想再去一次！"
            }
          ],
          "starsStr": "★★★★★",
          "summary": "作者爬井冈山，赏竹林瀑布美景，尝南瓜汤和红米饭，交通只需1.5小时车程，还想再去。",
          "vocab": [
            {
              "en": "climbed",
              "phonetic": "klaɪmd",
              "cn": "攀登"
            },
            {
              "en": "bamboo forest",
              "phonetic": "bæmˈbuː ˈfɒrɪst",
              "cn": "竹林"
            },
            {
              "en": "waterfall",
              "phonetic": "ˈwɔːtəfɔːl",
              "cn": "瀑布"
            },
            {
              "en": "pumpkin soup",
              "phonetic": "ˈpʌmpkɪn suːp",
              "cn": "南瓜汤"
            },
            {
              "en": "restaurant",
              "phonetic": "ˈrestərɒnt",
              "cn": "餐馆"
            }
          ],
          "highlights": [
            {
              "en": "We climbed the Jinggang Mountains and took many photos of the bamboo forest and beautiful waterfalls.",
              "cn": "我们爬了井冈山，拍了竹林和瀑布的照片。",
              "why": "took photos of是旅游核心句型"
            },
            {
              "en": "We tried delicious pumpkin soup and red rice in a nice restaurant too.",
              "cn": "我们在餐馆尝了美味的南瓜汤和红米饭。",
              "why": "tried尝美食，delicious评价词"
            },
            {
              "en": "The Jinggang Mountains are only about 1.5 hours from the airport by bus.",
              "cn": "井冈山离机场只有约1.5小时车程。",
              "why": "only about...from描述距离"
            }
          ],
          "writingTip": "写风景游记：自然景色/当地美食/交通方式，用过去式。"
        }
      ],
      "questions": [
        {
          "q": "What did you learn about the Jinggang Mountains?",
          "cn": "关于井冈山你了解到了什么？"
        },
        {
          "q": "What does 'must-see' mean in the first review?",
          "cn": "第一篇点评中'must-see'是什么意思？"
        },
        {
          "q": "Do you want to go to the Jinggang Mountains after reading? Why?",
          "cn": "读完后你想去井冈山吗？为什么？"
        }
      ],
      "writingTip": "写旅行评论三要素：Place（地点）/ Activities（活动）/ Feelings（感受）",
      "summary": "作者参观井冈山革命博物馆，听了红军故事，深受鼓舞并推荐大家前往。",
      "vocab": [
        {
          "en": "museum",
          "phonetic": "mjuːˈziːəm",
          "cn": "博物馆"
        },
        {
          "en": "volunteer",
          "phonetic": "ˌvɒlənˈtɪə",
          "cn": "志愿者"
        },
        {
          "en": "inspiring",
          "phonetic": "ɪnˈspaɪərɪŋ",
          "cn": "鼓舞人心的"
        },
        {
          "en": "learn a lot",
          "phonetic": "lɜːn ə lɒt",
          "cn": "学到很多"
        },
        {
          "en": "must-see",
          "phonetic": "mʌst siː",
          "cn": "必看"
        }
      ],
      "highlights": [
        {
          "en": "The volunteers told great stories about the Red Army.",
          "cn": "志愿者讲了关于红军的精彩故事。",
          "why": "用told great stories表达「讲故事」，比said好"
        },
        {
          "en": "The stories were really inspiring. I learnt a lot.",
          "cn": "故事真鼓舞人心。我学到很多。",
          "why": "inspiring+learnt a lot，表达感受和收获"
        },
        {
          "en": "Do you want to learn more? You should go there!",
          "cn": "想了解更多吗？你该去看看！",
          "why": "反问+建议，写推荐语的经典结尾"
        }
      ]
    }
  },
  {
    "id": "u2",
    "title": "Unit 2",
    "subtitle": "Mid-Autumn Festival",
    "theme": "#FFB347",
    "icon": "🥮",
    "words": [
      {
        "en": "paste",
        "phonetic": "peist",
        "cn": "粘贴",
        "tips": "",
        "mnemonic": {
          "homophone": "培斯特",
          "association": "粘贴(paste)图片到本子上",
          "example": "Paste the photo here. 把照片贴在这里。",
          "breakdown": ""
        }
      },
      {
        "en": "dress",
        "phonetic": "dres",
        "cn": "穿衣服",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "觉斯",
          "association": "穿衣服(dress)打扮漂亮出门",
          "example": "I dress myself every morning. 我每天早上自己穿衣服。",
          "breakdown": ""
        }
      },
      {
        "en": "gala",
        "phonetic": "ga:lə",
        "cn": "演出;庆典",
        "tips": "",
        "mnemonic": {
          "homophone": "嘎拉",
          "association": "庆典(gala)嘎嘎热闹",
          "example": "We watched the Spring Festival gala. 我们看了春晚。",
          "breakdown": ""
        }
      },
      {
        "en": "count down",
        "phonetic": "kaʊnt daʊn",
        "cn": "倒计时",
        "tips": "",
        "mnemonic": {
          "homophone": "康特当",
          "association": "倒计时count(数)到零",
          "example": "Let us count down from ten! 从十开始倒数！",
          "breakdown": "count(数) + down(向下)"
        }
      },
      {
        "en": "marathon",
        "phonetic": "mærəθən",
        "cn": "马拉松赛跑",
        "tips": "",
        "mnemonic": {
          "homophone": "马拉松",
          "association": "跑42公里的马拉松",
          "example": "My dad ran a marathon! 我爸爸跑了马拉松！",
          "breakdown": ""
        }
      },
      {
        "en": "as",
        "phonetic": "æz",
        "cn": "作为",
        "tips": "",
        "mnemonic": {
          "homophone": "爱子",
          "association": "作为(as)一名好学生",
          "example": "I work as a teacher. 我作为老师工作。",
          "breakdown": ""
        }
      },
      {
        "en": "race",
        "phonetic": "reis",
        "cn": "赛跑;速度竞赛",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞斯",
          "association": "赛跑(race)要跑得快、争第一",
          "example": "I won the race! 我赢了比赛！",
          "breakdown": ""
        }
      },
      {
        "en": "run",
        "phonetic": "rʌn",
        "cn": "跑;奔跑 (过去式ran)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "让",
          "association": "使运行(run)像跑步一样转",
          "example": "The machine is running. 机器在运转。",
          "breakdown": ""
        }
      },
      {
        "en": "cheer",
        "phonetic": "tʃıə(r)",
        "cn": "欢呼;加油",
        "tips": "",
        "mnemonic": {
          "homophone": "切尔",
          "association": "欢呼(cheer)为选手加油打气",
          "example": "Let us cheer for our team! 为我们队加油！",
          "breakdown": ""
        }
      },
      {
        "en": "book fair",
        "phonetic": "bʊk feə(r)",
        "cn": "书市",
        "tips": "",
        "mnemonic": {
          "homophone": "布克费尔",
          "association": "书市(book fair)是买书的好地方",
          "example": "I bought three books at the book fair. 我在书市买了三本书。",
          "breakdown": "book(书) + fair(集市)"
        }
      },
      {
        "en": "writer",
        "phonetic": "raıtə(r)",
        "cn": "作家;作者",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞特尔",
          "association": "作家(writer)是写(write)故事的人",
          "example": "She wants to be a writer. 她想当作家。",
          "breakdown": "write(写) + r(的人)"
        }
      },
      {
        "en": "read",
        "phonetic": "ri:d",
        "cn": "阅读 (过去式read /red/)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "瑞德",
          "association": "阅读(read)能打开智慧的大门",
          "example": "I read a book every night. 我每晚读一本书。",
          "breakdown": ""
        }
      },
      {
        "en": "make",
        "phonetic": "meık",
        "cn": "做;使出现 (过去式made)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "美克",
          "association": "做(make)手工很有趣、很有成就感",
          "example": "I can make a birthday card. 我会做生日卡片。",
          "breakdown": ""
        }
      },
      {
        "en": "sing",
        "phonetic": "sıŋ",
        "cn": "唱(歌);演唱 (过去式sang)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "星",
          "association": "唱歌(sing)像小明星一样闪耀",
          "example": "Let us sing a song together! 我们一起唱首歌吧！",
          "breakdown": ""
        }
      },
      {
        "en": "wear",
        "phonetic": "weə(r)",
        "cn": "穿;戴 (过去式wore)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "维尔",
          "association": "穿(wear)上漂亮衣服出门去",
          "example": "I wear my school uniform every day. 我每天穿校服。",
          "breakdown": ""
        }
      },
      {
        "en": "yesterday",
        "phonetic": "jestədeı",
        "cn": "昨天",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "耶斯特得",
          "association": "昨天(yesterday)已经过去了",
          "example": "I went to the park yesterday. 我昨天去了公园。",
          "breakdown": ""
        }
      },
      {
        "en": "notice",
        "phonetic": "nəʊtıs",
        "cn": "通知",
        "tips": "",
        "mnemonic": {
          "homophone": "诺提斯",
          "association": "通知(notice)让大家知道重要消息",
          "example": "Read the notice on the board. 看黑板上的通知。",
          "breakdown": ""
        }
      },
      {
        "en": "wake",
        "phonetic": "weık",
        "cn": "醒;醒来 (过去式woke)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "威克",
          "association": "醒来(wake)睁开眼迎接新的一天",
          "example": "I wake up at seven o'clock. 我七点醒来。",
          "breakdown": ""
        }
      },
      {
        "en": "later",
        "phonetic": "leıtə(r)",
        "cn": "随后;后来",
        "tips": "",
        "mnemonic": {
          "homophone": "雷特尔",
          "association": "后来(later)发生的事情",
          "example": "See you later! 待会见！",
          "breakdown": ""
        }
      },
      {
        "en": "judge",
        "phonetic": "dʒʌdʒ",
        "cn": "裁判",
        "tips": "",
        "mnemonic": {
          "homophone": "贾奇",
          "association": "裁判(judge)判断谁对谁错",
          "example": "The judge blew the whistle. 裁判吹了哨子。",
          "breakdown": ""
        }
      },
      {
        "en": "begin",
        "phonetic": "bı'gın",
        "cn": "开始 (过去式began)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "比金",
          "association": "开始(begin)做一件新的事情",
          "example": "The class begins at eight. 八点开始上课。",
          "breakdown": ""
        }
      },
      {
        "en": "win",
        "phonetic": "wın",
        "cn": "获胜 (过去式won)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "温",
          "association": "获胜(win)拿到第一名金牌",
          "example": "I want to win the game! 我想赢得比赛！",
          "breakdown": ""
        }
      },
      {
        "en": "winner",
        "phonetic": "wınə(r)",
        "cn": "获胜的人(或队);成功者",
        "tips": "",
        "mnemonic": {
          "homophone": "温纳尔",
          "association": "获胜者(winner)是第一名的英雄",
          "example": "You are the winner! 你是获胜者！",
          "breakdown": "win(赢) + n + er(的人)"
        }
      },
      {
        "en": "ever",
        "phonetic": "evə(r)",
        "cn": "(进行比较时用于加强语气)以往任何时候",
        "tips": "",
        "mnemonic": {
          "homophone": "埃弗",
          "association": "曾经(ever)在某个时候发生过",
          "example": "Have you ever been to Beijing? 你去过北京吗？",
          "breakdown": ""
        }
      },
      {
        "en": "exciting",
        "phonetic": "ık'saıtıŋ",
        "cn": "令人激动的",
        "tips": "",
        "mnemonic": {
          "homophone": "伊克赛挺",
          "association": "激动人心的(exciting)让人心跳加速",
          "example": "The movie was so exciting! 电影太激动人心了！",
          "breakdown": "excite(使激动) + ing"
        }
      }
    ],
    "sentences": [
      {
        "en": "How was your Mid-Autumn Festival holiday, Binbin?",
        "cn": "你中秋假期过得怎么样，斌斌？",
        "chunks": [
          {
            "en": "How was",
            "cn": "怎么样"
          },
          {
            "en": "your Mid-Autumn Festival holiday,",
            "cn": "你中秋假期，"
          },
          {
            "en": "Binbin?",
            "cn": "斌斌？"
          }
        ]
      },
      {
        "en": "It was great!",
        "cn": "非常棒！",
        "chunks": [
          {
            "en": "It was great!",
            "cn": "非常棒！"
          }
        ]
      },
      {
        "en": "Did you take a trip?",
        "cn": "你们去旅行了吗？",
        "chunks": [
          {
            "en": "Did you take",
            "cn": "你们去了"
          },
          {
            "en": "a trip?",
            "cn": "旅行吗？"
          }
        ]
      },
      {
        "en": "No, we didn't.",
        "cn": "不，我们没有。",
        "chunks": [
          {
            "en": "No, we didn't.",
            "cn": "不，我们没有。"
          }
        ]
      },
      {
        "en": "Did you eat mooncakes?",
        "cn": "你们吃月饼了吗？",
        "chunks": [
          {
            "en": "Did you eat",
            "cn": "你们吃了"
          },
          {
            "en": "mooncakes?",
            "cn": "月饼吗？"
          }
        ]
      },
      {
        "en": "Yes, we did.",
        "cn": "是的，吃了。",
        "chunks": [
          {
            "en": "Yes, we did.",
            "cn": "是的，吃了。"
          }
        ]
      },
      {
        "en": "My mother and I went to a marathon on Sunday.",
        "cn": "我和妈妈上周日参加了一场马拉松活动。",
        "chunks": [
          {
            "en": "My mother and I",
            "cn": "我和妈妈"
          },
          {
            "en": "went to a marathon",
            "cn": "参加了一场马拉松"
          },
          {
            "en": "on Sunday.",
            "cn": "上周日。"
          }
        ]
      },
      {
        "en": "What did you like about it?",
        "cn": "你喜欢这个活动的哪个方面？",
        "chunks": [
          {
            "en": "What did you like",
            "cn": "你喜欢什么"
          },
          {
            "en": "about it?",
            "cn": "关于它？"
          }
        ]
      },
      {
        "en": "I liked watching the runners.",
        "cn": "我喜欢看参赛者（跑步）。",
        "chunks": [
          {
            "en": "I liked",
            "cn": "我喜欢"
          },
          {
            "en": "watching the runners.",
            "cn": "看参赛者跑步。"
          }
        ]
      },
      {
        "en": "What did you do last weekend?",
        "cn": "你上周末做什么了？",
        "chunks": [
          {
            "en": "What did you do",
            "cn": "你做了什么"
          },
          {
            "en": "last weekend?",
            "cn": "上周末？"
          }
        ]
      }
    ],
    "grammar": {
      "title": "一般过去时（疑问句）",
      "desc": "用 Did 开头问过去发生的事。",
      "rules": [
        {
          "title": "一般疑问句",
          "pattern": "Did + 主语 + 动词原形?",
          "examples": [
            "Did you take a trip?",
            "Did you eat mooncakes?"
          ]
        },
        {
          "title": "肯定/否定回答",
          "pattern": "Yes, 主语 + did. / No, 主语 + didn't.",
          "examples": [
            "Yes, we did.",
            "No, we didn't."
          ]
        },
        {
          "title": "特殊疑问句",
          "pattern": "What did + 主语 + do/like?",
          "examples": [
            "What did you do last weekend?",
            "What did you like about it?"
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Friend",
          "Binbin"
        ],
        "lines": [
          {
            "speaker": "Friend",
            "en": "How was your Mid-Autumn Festival holiday, Binbin?",
            "cn": "你中秋假期过得怎么样斌斌？"
          },
          {
            "speaker": "Binbin",
            "en": "It was great!",
            "cn": "非常棒！"
          },
          {
            "speaker": "Friend",
            "en": "Did you take a trip?",
            "cn": "你们去旅行了吗？"
          },
          {
            "speaker": "Binbin",
            "en": "No, we didn't.",
            "cn": "不，没有。"
          },
          {
            "speaker": "Friend",
            "en": "Did you eat mooncakes?",
            "cn": "你们吃月饼了吗？"
          },
          {
            "speaker": "Binbin",
            "en": "Yes, we did.",
            "cn": "是的，吃了。"
          }
        ],
        "title": "A. How can festivals bring us together?"
      },
      {
        "speakers": [
          "Friend",
          "Student"
        ],
        "lines": [
          {
            "speaker": "Friend",
            "en": "My mother and I went to a marathon on Sunday.",
            "cn": "我和妈妈周日参加了一场马拉松。"
          },
          {
            "speaker": "Student",
            "en": "What did you like about it?",
            "cn": "你喜欢哪个方面？"
          },
          {
            "speaker": "Friend",
            "en": "I liked watching the runners.",
            "cn": "我喜欢看参赛者跑步。"
          },
          {
            "speaker": "Student",
            "en": "What did you do last weekend?",
            "cn": "你上周末做什么了？"
          }
        ],
        "title": "B. How can big events bring us together?"
      }
    ],
    "coreQuestion": {
      "q": "Why do we get together?",
      "cn": "我们为什么要聚在一起？"
    },
    "letsLearn": [
      {
        "en": "We watched the dragon boat races on the river.",
        "cn": "我们在河边看了龙舟赛。"
      },
      {
        "en": "My family got together for the Spring Festival dinner.",
        "cn": "我们全家聚在一起吃年夜饭。"
      },
      {
        "en": "The children dressed up in new clothes for the festival.",
        "cn": "孩子们穿上新衣服过节。"
      },
      {
        "en": "We made paper cuts and pasted them on the windows.",
        "cn": "我们剪了窗花贴在窗户上。"
      },
      {
        "en": "Dad and I ran in the marathon together.",
        "cn": "爸爸和我一起参加了马拉松。"
      },
      {
        "en": "The crowd cheered loudly for the runners.",
        "cn": "人群为跑步者大声欢呼。"
      }
    ],
    "reading": {
      "title": "Dragon Boat Festival Diary",
      "cnTitle": "端午节龙舟日记",
      "type": "日记",
      "passages": [
        {
          "title": "Sunday, June 10th - Sunny",
          "author": "",
          "stars": 0,
          "text": "Today was the Dragon Boat Festival! My family and I went to the river to watch the dragon boat races. There were so many people there. The boats looked like long dragons painted in red, yellow and green. The drummers beat their drums loudly and the rowers pulled their oars together. It was so exciting! My favourite team won the race. After that, we went home and ate zongzi. Grandma made them with red dates and meat. They were delicious. I love this festival because we all get together and have a great time.",
          "cn": "今天是端午节！我和家人去河边看龙舟赛。那里人山人海。龙舟像一条条长龙，涂着红黄绿的颜色。鼓手用力敲鼓，划手们一起划桨，太激动人心了！我最喜欢的队伍赢了。之后我们回家吃了粽子，奶奶包了红枣馅和肉馅的，好吃极了。我喜欢这个节日，因为大家聚在一起很开心。",
                      "sentences": [
            {
              "en": "Today was the Dragon Boat Festival!",
              "cn": "今天是端午节！"
            },
            {
              "en": "My family and I went to the river to watch the dragon boat races.",
              "cn": "我和家人去河边看龙舟赛。"
            },
            {
              "en": "There were so many people there.",
              "cn": "那里人山人海。"
            },
            {
              "en": "The boats looked like long dragons painted in red, yellow and green.",
              "cn": "龙舟像一条条长龙，涂着红黄绿的颜色。"
            },
            {
              "en": "The drummers beat their drums loudly and the rowers pulled their oars together.",
              "cn": "鼓手用力敲鼓，划手们一起划桨，太激动人心了！"
            },
            {
              "en": "It was so exciting!",
              "cn": "我最喜欢的队伍赢了。"
            },
            {
              "en": "My favourite team won the race.",
              "cn": "之后我们回家吃了粽子，奶奶包了红枣馅和肉馅的，好吃极了。"
            },
            {
              "en": "After that, we went home and ate zongzi.",
              "cn": "我喜欢这个节日，因为大家聚在一起很开心。"
            },
            {
              "en": "Grandma made them with red dates and meat.",
              "cn": "今天是端午节！我和家人去河边看龙舟赛。那里人山人海。龙舟像一条条长龙，涂着红黄绿的颜色。鼓手用力敲鼓，划手们一起划桨，太激动人心了！我最喜欢的队伍赢了。之后我们回家吃了粽子，奶奶包了红枣馅和肉馅的，好吃极了。我喜欢这个节日，因为大家聚在一起很开心。"
            },
            {
              "en": "They were delicious.",
              "cn": "今天是端午节！我和家人去河边看龙舟赛。那里人山人海。龙舟像一条条长龙，涂着红黄绿的颜色。鼓手用力敲鼓，划手们一起划桨，太激动人心了！我最喜欢的队伍赢了。之后我们回家吃了粽子，奶奶包了红枣馅和肉馅的，好吃极了。我喜欢这个节日，因为大家聚在一起很开心。"
            },
            {
              "en": "I love this festival because we all get together and have a great time.",
              "cn": "今天是端午节！我和家人去河边看龙舟赛。那里人山人海。龙舟像一条条长龙，涂着红黄绿的颜色。鼓手用力敲鼓，划手们一起划桨，太激动人心了！我最喜欢的队伍赢了。之后我们回家吃了粽子，奶奶包了红枣馅和肉馅的，好吃极了。我喜欢这个节日，因为大家聚在一起很开心。"
            }
            ]
,
          "starsStr": "",
          "summary": "端午节和家人看龙舟赛，场面壮观热闹，为喜欢的队伍加油，回家吃奶奶包的粽子，感受团聚之乐。",
          "vocab": [
            {
              "en": "dragon boat",
              "phonetic": "ˈdræɡən bəʊt",
              "cn": "龙舟"
            },
            {
              "en": "drummer",
              "phonetic": "ˈdrʌmə",
              "cn": "鼓手"
            },
            {
              "en": "rower",
              "phonetic": "ˈrəʊə",
              "cn": "划手"
            },
            {
              "en": "exciting",
              "phonetic": "ɪkˈsaɪtɪŋ",
              "cn": "激动的"
            },
            {
              "en": "get together",
              "phonetic": "ɡet təˈɡeðə",
              "cn": "团聚"
            }
          ],
          "highlights": [
            {
              "en": "The boats looked like long dragons painted in red, yellow and green.",
              "cn": "龙舟像长龙，涂着红黄绿色。",
              "why": "looked like比喻句"
            },
            {
              "en": "The drummers beat their drums loudly and the rowers pulled their oars together.",
              "cn": "鼓手敲鼓，划手一起划桨。",
              "why": "动作描写生动"
            },
            {
              "en": "I love this festival because we all get together and have a great time.",
              "cn": "我喜欢这个节日，因为大家聚在一起很开心。",
              "why": "because表达节日意义"
            }
          ],
          "writingTip": "写节日日记：日期天气/做了什么/感受如何，用过去式。"
        }
      ],
      "questions": [
        {
          "q": "What festival is the diary about?",
          "cn": "这篇日记写的是什么节日？"
        },
        {
          "q": "What did the dragon boats look like?",
          "cn": "龙舟长什么样子？"
        },
        {
          "q": "Why does the writer love this festival?",
          "cn": "作者为什么喜欢这个节日？"
        }
      ],
      "writingTip": "写日记三要点：日期天气 / 做了什么 / 感受如何",
      "summary": "作者端午节和家人看龙舟赛，为喜欢的队伍加油，回家吃奶奶包的粽子，感受到团聚的快乐。",
      "vocab": [
        {
          "en": "dragon boat",
          "phonetic": "ˈdræɡən bəʊt",
          "cn": "龙舟"
        },
        {
          "en": "drummer",
          "phonetic": "ˈdrʌmə",
          "cn": "鼓手"
        },
        {
          "en": "rower",
          "phonetic": "ˈrəʊə",
          "cn": "划手"
        },
        {
          "en": "exciting",
          "phonetic": "ɪkˈsaɪtɪŋ",
          "cn": "激动人心的"
        },
        {
          "en": "get together",
          "phonetic": "ɡet təˈɡeðə",
          "cn": "团聚"
        }
      ],
      "highlights": [
        {
          "en": "The boats looked like long dragons painted in red, yellow and green.",
          "cn": "龙舟像涂着红黄绿色的长龙。",
          "why": "looked like+颜色描述，画面感很强"
        },
        {
          "en": "The drummers beat their drums loudly and the rowers pulled their oars together.",
          "cn": "鼓手用力敲鼓，划手们一起划桨。",
          "why": "两个动作并列，生动写出比赛场面"
        },
        {
          "en": "I love this festival because we all get together and have a great time.",
          "cn": "我喜欢这节日因为大家聚在一起很开心。",
          "why": "because表达原因，写节日感受的万能句"
        }
      ]
    }
  },
  {
    "id": "u3",
    "title": "Unit 3",
    "subtitle": "Healthy Life",
    "theme": "#77DD77",
    "icon": "🍎",
    "words": [
      {
        "en": "cold",
        "phonetic": "kəʊld",
        "cn": "感冒",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "扣的",
          "association": "感冒(cold)全身发冷不舒服",
          "example": "I have a bad cold today. 我今天感冒了。",
          "breakdown": ""
        }
      },
      {
        "en": "ill",
        "phonetic": "ıl",
        "cn": "不舒服;有病",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "一偶",
          "association": "生病(ill)了一个人躺着",
          "example": "She feels ill today. 她今天不舒服。",
          "breakdown": ""
        }
      },
      {
        "en": "head",
        "phonetic": "hed",
        "cn": "头;头部",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "海的",
          "association": "头(head)像海一样能装知识",
          "example": "My head hurts. 我头疼。",
          "breakdown": ""
        }
      },
      {
        "en": "runny nose",
        "phonetic": "rʌni nəʊz",
        "cn": "流鼻涕",
        "tips": "",
        "mnemonic": {
          "homophone": "拉尼诺兹",
          "association": "流鼻涕(runny nose)感冒的标志",
          "example": "I have a runny nose. 我在流鼻涕。",
          "breakdown": "runny(流淌的) + nose(鼻子)"
        }
      },
      {
        "en": "soon",
        "phonetic": "su:n",
        "cn": "很快;马上",
        "tips": "",
        "mnemonic": {
          "homophone": "苏恩",
          "association": "很快(soon)马上就到了",
          "example": "I will be back soon. 我很快就回来。",
          "breakdown": ""
        }
      },
      {
        "en": "fever",
        "phonetic": "fi:və(r)",
        "cn": "发烧;发热",
        "tips": "",
        "mnemonic": {
          "homophone": "菲弗",
          "association": "发烧(fever)体温升高烫烫的",
          "example": "She has a high fever. 她发高烧了。",
          "breakdown": ""
        }
      },
      {
        "en": "cough",
        "phonetic": "kɒf",
        "cn": "咳嗽",
        "tips": "",
        "mnemonic": {
          "homophone": "考夫",
          "association": "咳嗽(cough)嗓子痒忍不住",
          "example": "I cough a lot at night. 我晚上咳得厉害。",
          "breakdown": ""
        }
      },
      {
        "en": "discuss",
        "phonetic": "dı'skʌs",
        "cn": "讨论;商量",
        "tips": "",
        "mnemonic": {
          "homophone": "迪斯卡斯",
          "association": "讨论(discuss)大家坐下来一起聊",
          "example": "Let us discuss the problem together. 我们一起讨论一下问题。",
          "breakdown": ""
        }
      },
      {
        "en": "diet",
        "phonetic": "daıət",
        "cn": "日常饮食",
        "tips": "",
        "mnemonic": {
          "homophone": "带特",
          "association": "饮食(diet)要特别对待",
          "example": "A healthy diet is important. 健康饮食很重要。",
          "breakdown": ""
        }
      },
      {
        "en": "stay up",
        "phonetic": "steı ʌp",
        "cn": "熬夜",
        "tips": "",
        "mnemonic": {
          "homophone": "斯得阿普",
          "association": "熬夜(stay up)就是不睡觉",
          "example": "Do not stay up too late! 别熬太晚！",
          "breakdown": "stay(保持) + up(醒着)"
        }
      },
      {
        "en": "cry",
        "phonetic": "kraı",
        "cn": "哭;哭泣",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "克瑞",
          "association": "哭(cry)眼泪像雨滴一样落下",
          "example": "Don't cry! Everything will be fine. 别哭！一切都会好的。",
          "breakdown": ""
        }
      },
      {
        "en": "another",
        "phonetic": "ə'nʌðə(r)",
        "cn": "另一;不同的(人或事物)",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "阿那泽",
          "association": "另一个(another)不一样的选择",
          "example": "Can I have another piece of cake? 我能再要一块蛋糕吗？",
          "breakdown": "an(一个) + other(其他的)"
        }
      },
      {
        "en": "call",
        "phonetic": "kɔ:l",
        "cn": "(给……)打电话",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "考尔",
          "association": "打电话(call)和朋友聊天",
          "example": "I will call you this evening. 我今晚打给你。",
          "breakdown": ""
        }
      },
      {
        "en": "email",
        "phonetic": "i:meıl",
        "cn": "电子邮件",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "伊美尔",
          "association": "电子邮件(email)在网上寄信",
          "example": "Send me an email please. 请给我发个邮件。",
          "breakdown": "e(电子) + mail(邮件)"
        }
      },
      {
        "en": "unhappy",
        "phonetic": "un'hæpi",
        "cn": "不快乐的;难过的",
        "tips": "",
        "mnemonic": {
          "homophone": "安海皮",
          "association": "不快乐(unhappy)心情阴沉沉的",
          "example": "She looks unhappy today. 她今天看起来不开心。",
          "breakdown": "un(不) + happy(快乐)"
        }
      },
      {
        "en": "glass",
        "phonetic": "gla:s",
        "cn": "一杯(的量);玻璃",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "格拉斯",
          "association": "一杯(glass)水的分量刚好解渴",
          "example": "Please give me a glass of water. 请给我一杯水。",
          "breakdown": ""
        }
      },
      {
        "en": "may",
        "phonetic": "meı",
        "cn": "也许;可能",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "梅",
          "association": "也许(may)可能发生也可能不发生",
          "example": "It may rain this afternoon. 今天下午可能下雨。",
          "breakdown": ""
        }
      },
      {
        "en": "add",
        "phonetic": "æd",
        "cn": "补充说;增加",
        "tips": "",
        "mnemonic": {
          "homophone": "爱得",
          "association": "增加(add)更多东西进来",
          "example": "Add some sugar to the tea. 往茶里加点糖。",
          "breakdown": ""
        }
      },
      {
        "en": "video",
        "phonetic": "vıdıəʊ",
        "cn": "视频;录像",
        "tips": "",
        "mnemonic": {
          "homophone": "维迪欧",
          "association": "视频(video)能看到会动的画面",
          "example": "Let us watch a fun video. 我们看个有趣的视频吧。",
          "breakdown": ""
        }
      },
      {
        "en": "better",
        "phonetic": "betə(r)",
        "cn": "舒畅些的;(病势)好转的",
        "tips": "",
        "mnemonic": {
          "homophone": "贝特尔",
          "association": "好转(better)比以前好多了",
          "example": "I feel much better now. 我现在好多了。",
          "breakdown": ""
        }
      }
    ],
    "sentences": [
      {
        "en": "How do you feel?",
        "cn": "你感觉怎么样？",
        "chunks": [
          {
            "en": "How do you feel?",
            "cn": "你感觉怎么样？"
          }
        ]
      },
      {
        "en": "I feel ill. My head hurts and I have a runny nose.",
        "cn": "我感觉不太好。我头痛还流鼻涕。",
        "chunks": [
          {
            "en": "I feel ill.",
            "cn": "我感觉不太好。"
          },
          {
            "en": "My head hurts",
            "cn": "我头痛"
          },
          {
            "en": "and I have a runny nose.",
            "cn": "还流鼻涕。"
          }
        ]
      },
      {
        "en": "I'm sorry to hear that. Maybe you should see a doctor.",
        "cn": "对此我感到难过。也许你应该看看医生。",
        "chunks": [
          {
            "en": "I'm sorry to hear that.",
            "cn": "对此我感到难过。"
          },
          {
            "en": "Maybe you should",
            "cn": "也许你应该"
          },
          {
            "en": "see a doctor.",
            "cn": "看看医生。"
          }
        ]
      },
      {
        "en": "How can we live a healthy life?",
        "cn": "我们怎样才能过健康的生活？",
        "chunks": [
          {
            "en": "How can we live",
            "cn": "我们怎样才能过"
          },
          {
            "en": "a healthy life?",
            "cn": "健康的生活？"
          }
        ]
      },
      {
        "en": "We need to eat healthy food. We should exercise too.",
        "cn": "我们需要吃健康的食物。我们还需要运动。",
        "chunks": [
          {
            "en": "We need to eat",
            "cn": "我们需要吃"
          },
          {
            "en": "healthy food.",
            "cn": "健康的食物。"
          },
          {
            "en": "We should exercise too.",
            "cn": "我们还需要运动。"
          }
        ]
      },
      {
        "en": "Have a healthy diet.",
        "cn": "（保持）健康的饮食。",
        "chunks": [
          {
            "en": "Have",
            "cn": "保持"
          },
          {
            "en": "a healthy diet.",
            "cn": "健康的饮食。"
          }
        ]
      },
      {
        "en": "Don't stay up late.",
        "cn": "不要熬夜。",
        "chunks": [
          {
            "en": "Don't stay up late.",
            "cn": "不要熬夜。"
          }
        ]
      },
      {
        "en": "Think about happy things.",
        "cn": "想开心的事情。",
        "chunks": [
          {
            "en": "Think about",
            "cn": "想"
          },
          {
            "en": "happy things.",
            "cn": "开心的事情。"
          }
        ]
      },
      {
        "en": "Join clubs and teams.",
        "cn": "加入俱乐部和团队。",
        "chunks": [
          {
            "en": "Join",
            "cn": "加入"
          },
          {
            "en": "clubs and teams.",
            "cn": "俱乐部和团队。"
          }
        ]
      }
    ],
    "grammar": {
      "title": "谈论感受与建议",
      "desc": "用一般现在时描述身体状况，用情态动词提建议。",
      "rules": [
        {
          "title": "询问感受",
          "pattern": "How do/does + 主语 + feel?",
          "examples": [
            "How do you feel?",
            "How does she feel?"
          ]
        },
        {
          "title": "描述症状",
          "pattern": "主语 + feel(s) + 形容词",
          "examples": [
            "I feel ill.",
            "My head hurts.",
            "I have a runny nose."
          ]
        },
        {
          "title": "提建议 should",
          "pattern": "主语 + should + 动词原形",
          "examples": [
            "You should see a doctor.",
            "We should exercise."
          ]
        },
        {
          "title": "祈使句建议",
          "pattern": "Don't / 动词原形...",
          "examples": [
            "Don't stay up late.",
            "Have a healthy diet.",
            "Think about happy things."
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Doctor",
          "Student"
        ],
        "lines": [
          {
            "speaker": "Doctor",
            "en": "How do you feel?",
            "cn": "你感觉怎么样？"
          },
          {
            "speaker": "Student",
            "en": "I feel ill. My head hurts and I have a runny nose.",
            "cn": "我感觉不太好。头痛还流鼻涕。"
          },
          {
            "speaker": "Doctor",
            "en": "I'm sorry to hear that. Maybe you should see a doctor.",
            "cn": "很遗憾。也许你该去看医生。"
          }
        ],
        "title": "A. How do we know if we are ill?"
      },
      {
        "speakers": [
          "Teacher",
          "Student"
        ],
        "lines": [
          {
            "speaker": "Teacher",
            "en": "How can we live a healthy life?",
            "cn": "怎么过健康的生活？"
          },
          {
            "speaker": "Student",
            "en": "We need to eat healthy food. We should exercise too.",
            "cn": "要吃健康食物，还要运动。"
          },
          {
            "speaker": "Teacher",
            "en": "Have a healthy diet. Don't stay up late.",
            "cn": "健康饮食。别熬夜。"
          },
          {
            "speaker": "Teacher",
            "en": "Think about happy things. Join clubs and teams.",
            "cn": "想开心的事。加入俱乐部。"
          }
        ],
        "title": "B. How can we stay healthy?"
      }
    ],
    "coreQuestion": {
      "q": "What is a healthy lifestyle?",
      "cn": "什么是健康的生活方式？"
    },
    "letsLearn": [
      {
        "en": "I have a fever. I should take some medicine.",
        "cn": "我发烧了，应该吃点药。"
      },
      {
        "en": "She has a bad cough. She needs to see a doctor.",
        "cn": "她咳得厉害，需要看医生。"
      },
      {
        "en": "You don't look well. You should take a rest.",
        "cn": "你看起来不太好，应该休息一下。"
      },
      {
        "en": "Eating more vegetables is good for your health.",
        "cn": "多吃蔬菜对健康有好处。"
      },
      {
        "en": "We should exercise for at least 30 minutes every day.",
        "cn": "我们每天至少应该运动30分钟。"
      },
      {
        "en": "Don't eat too much junk food. It's not healthy.",
        "cn": "不要吃太多垃圾食品，不健康。"
      },
      {
        "en": "A good night's sleep helps you stay healthy.",
        "cn": "好好睡一觉有助保持健康。"
      }
    ],
    "reading": {
      "title": "A Letter to a Sick Friend",
      "cnTitle": "给生病朋友的一封信",
      "type": "书信",
      "passages": [
        {
          "title": "",
          "author": "",
          "stars": 0,
          "text": "Dear Xiaoming, I heard that you are not feeling well. I'm sorry to hear that. Don't worry too much. The doctor will help you get better soon. Here are some tips to stay healthy: First, eat more fruit and vegetables. They are full of vitamins. Second, drink lots of warm water. It helps your body fight the illness. Third, get enough sleep. Your body needs rest to get strong again. Fourth, when you feel better, try to do some light exercise like walking. I hope you feel better soon. Let's play basketball together when you are well! Your friend, Lihua",
          "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华",
                      "sentences": [
            {
              "en": "Dear Xiaoming, I heard that you are not feeling well.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。"
            },
            {
              "en": "I'm sorry to hear that.",
              "cn": "别太担心，医生会帮你很快好起来的。"
            },
            {
              "en": "Don't worry too much.",
              "cn": "这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。"
            },
            {
              "en": "The doctor will help you get better soon.",
              "cn": "第二，多喝温水，帮身体对抗疾病。"
            },
            {
              "en": "Here are some tips to stay healthy: First, eat more fruit and vegetables.",
              "cn": "第三，充足睡眠，身体需要休息才能恢复。"
            },
            {
              "en": "They are full of vitamins.",
              "cn": "第四，感觉好些后，做一些轻度运动比如散步。"
            },
            {
              "en": "Second, drink lots of warm water.",
              "cn": "希望你快点好起来，等你好了一起打篮球！"
            },
            {
              "en": "It helps your body fight the illness.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            },
            {
              "en": "Third, get enough sleep.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            },
            {
              "en": "Your body needs rest to get strong again.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            },
            {
              "en": "Fourth, when you feel better, try to do some light exercise like walking.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            },
            {
              "en": "I hope you feel better soon.",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            },
            {
              "en": "Let's play basketball together when you are well!",
              "cn": "亲爱的小明：听说你身体不舒服，我很难过。别太担心，医生会帮你很快好起来的。这里有一些保持健康的建议：第一，多吃水果蔬菜，富含维生素。第二，多喝温水，帮身体对抗疾病。第三，充足睡眠，身体需要休息才能恢复。第四，感觉好些后，做一些轻度运动比如散步。希望你快点好起来，等你好了一起打篮球！你的朋友，丽华"
            }
            ]
,
          "starsStr": "",
          "summary": "丽华写信关心生病的小明，安慰别担心，给出四条建议：多吃蔬果、多喝温水、充足睡眠、适度运动，约好康复后打篮球。",
          "vocab": [
            {
              "en": "feel well",
              "phonetic": "fiːl wel",
              "cn": "身体好"
            },
            {
              "en": "vitamin",
              "phonetic": "ˈvɪtəmɪn",
              "cn": "维生素"
            },
            {
              "en": "enough",
              "phonetic": "ɪˈnʌf",
              "cn": "足够的"
            },
            {
              "en": "rest",
              "phonetic": "rest",
              "cn": "休息"
            },
            {
              "en": "light exercise",
              "phonetic": "laɪt ˈeksəsaɪz",
              "cn": "轻度运动"
            }
          ],
          "highlights": [
            {
              "en": "Don't worry too much.",
              "cn": "别太担心。",
              "why": "安慰常用表达"
            },
            {
              "en": "Eat more fruit and vegetables. They are full of vitamins.",
              "cn": "多吃水果蔬菜，富含维生素。",
              "why": "be full of表富含"
            },
            {
              "en": "Your body needs rest to get strong again.",
              "cn": "身体需要休息才能恢复。",
              "why": "needs...to...表目的"
            }
          ],
          "writingTip": "写关心信：先表关心/给出建议(First,Second)/期待见面。"
        }
      ],
      "questions": [
        {
          "q": "What is wrong with Xiaoming?",
          "cn": "小明怎么了？"
        },
        {
          "q": "How many tips does Lihua give? What are they?",
          "cn": "丽华给了几条建议？分别是什么？"
        },
        {
          "q": "What does Lihua want to do with Xiaoming later?",
          "cn": "丽华之后想和小明做什么？"
        }
      ],
      "writingTip": "写建议信：先表达关心 / 列2-3条建议 / 用First, Second, Then连接",
      "summary": "丽华写信关心生病的小明，给出四条健康建议：多吃蔬果、多喝温水、充足睡眠、适度运动。",
      "vocab": [
        {
          "en": "feel well",
          "phonetic": "fiːl wel",
          "cn": "身体好"
        },
        {
          "en": "vitamin",
          "phonetic": "ˈvɪtəmɪn",
          "cn": "维生素"
        },
        {
          "en": "enough",
          "phonetic": "ɪˈnʌf",
          "cn": "足够的"
        },
        {
          "en": "rest",
          "phonetic": "rest",
          "cn": "休息"
        },
        {
          "en": "light exercise",
          "phonetic": "laɪt ˈeksəsaɪz",
          "cn": "轻度运动"
        }
      ],
      "highlights": [
        {
          "en": "Don't worry too much. The doctor will help you get better soon.",
          "cn": "别太担心，医生会帮你很快好起来。",
          "why": "安慰别人的好句子，worry too much很常用"
        },
        {
          "en": "They are full of vitamins.",
          "cn": "它们富含维生素。",
          "why": "be full of 表示「充满」，比have更生动"
        },
        {
          "en": "Your body needs rest to get strong again.",
          "cn": "身体需要休息才能恢复强壮。",
          "why": "need...to...表达「需要…来…」，万能句型"
        }
      ]
    }
  },
  {
    "id": "u4",
    "title": "Unit 4",
    "subtitle": "Spending Wisely",
    "theme": "#89CFF0",
    "icon": "💰",
    "words": [
      {
        "en": "money",
        "phonetic": "mʌni",
        "cn": "钱",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "玛尼",
          "association": "钱(money)要好好管理",
          "example": "I saved my pocket money. 我攒了零花钱。",
          "breakdown": ""
        }
      },
      {
        "en": "pocket money",
        "phonetic": "pɒkıt mʌni",
        "cn": "零花钱",
        "tips": "",
        "mnemonic": {
          "homophone": "帕克特玛尼",
          "association": "零花钱(pocket money)放口袋里的钱",
          "example": "I save my pocket money every week. 我每周都攒零花钱。",
          "breakdown": "pocket(口袋) + money(钱)"
        }
      },
      {
        "en": "schoolbag",
        "phonetic": "sku:lbæg",
        "cn": "书书包",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "斯固百格",
          "association": "书包(schoolbag)上学必背",
          "example": "My schoolbag is heavy! 我的书包好重！",
          "breakdown": "school(学校) + bag(包)"
        }
      },
      {
        "en": "goods",
        "phonetic": "gʊdz",
        "cn": "商品",
        "tips": "",
        "mnemonic": {
          "homophone": "古兹",
          "association": "商品(goods)商店里卖的各种东西",
          "example": "The store sells many kinds of goods. 商店卖很多种商品。",
          "breakdown": ""
        }
      },
      {
        "en": "drink",
        "phonetic": "drıŋk",
        "cn": "饮料",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "俊克",
          "association": "饮料(drink)渴了就要喝",
          "example": "What drink would you like? 你想喝什么饮料？",
          "breakdown": ""
        }
      },
      {
        "en": "service",
        "phonetic": "s3:vıs",
        "cn": "服务",
        "tips": "",
        "mnemonic": {
          "homophone": "瑟维斯",
          "association": "服务(service)帮别人做事情",
          "example": "The service here is very good. 这里的服务很好。",
          "breakdown": ""
        }
      },
      {
        "en": "haircut",
        "phonetic": "heəkʌt",
        "cn": "理发;发型",
        "tips": "",
        "mnemonic": {
          "homophone": "海尔卡特",
          "association": "理发(haircut)剪个新发型",
          "example": "I need a haircut this weekend. 我这周末需要理发。",
          "breakdown": "hair(头发) + cut(剪)"
        }
      },
      {
        "en": "microscope",
        "phonetic": "maıkrəskəʊp",
        "cn": "显微镜",
        "tips": "",
        "mnemonic": {
          "homophone": "麦克若斯扣普",
          "association": "显微镜看微(micro)小世界",
          "example": "Look under the microscope! 用显微镜看看！",
          "breakdown": "micro(微小) + scope(镜)"
        }
      },
      {
        "en": "lucky",
        "phonetic": "lʌki",
        "cn": "幸运的",
        "tips": "",
        "mnemonic": {
          "homophone": "拉基",
          "association": "幸运的(lucky)好运气爆棚",
          "example": "You are so lucky! 你太幸运了！",
          "breakdown": ""
        }
      },
      {
        "en": "save up",
        "phonetic": "seıv ʌp",
        "cn": "攒钱",
        "tips": "",
        "mnemonic": {
          "homophone": "塞夫阿普",
          "association": "攒钱(save up)存起来以后买大东西",
          "example": "I am saving up for a new bike. 我在攒钱买新自行车。",
          "breakdown": "save(节省) + up(起来)"
        }
      },
      {
        "en": "sale",
        "phonetic": "seıl",
        "cn": "特价销售;出售",
        "tips": "",
        "mnemonic": {
          "homophone": "赛尔",
          "association": "特价(sale)打折便宜卖啦",
          "example": "The shoes are on sale today. 鞋子今天在打折。",
          "breakdown": ""
        }
      },
      {
        "en": "ticket",
        "phonetic": "tıkıt",
        "cn": "票",
        "tips": "",
        "mnemonic": {
          "homophone": "提科特",
          "association": "票(ticket)入场必须的凭证",
          "example": "I bought two movie tickets. 我买了两张电影票。",
          "breakdown": ""
        }
      },
      {
        "en": "manage",
        "phonetic": "mænıdʒ",
        "cn": "管理",
        "tips": "",
        "mnemonic": {
          "homophone": "曼尼吉",
          "association": "管理(manage)把东西打理得井井有条",
          "example": "Learn to manage your time well. 学会管理好你的时间。",
          "breakdown": ""
        }
      },
      {
        "en": "difficult",
        "phonetic": "dıfıkəlt",
        "cn": "困难的",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "迪菲科特",
          "association": "困难的(difficult)不容易做到但要坚持",
          "example": "Math is difficult but I like it. 数学很难但我喜欢。",
          "breakdown": ""
        }
      },
      {
        "en": "sell",
        "phonetic": "sel",
        "cn": "出售;售卖",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "赛尔",
          "association": "卖(sell)东西换钱",
          "example": "They sell fresh fruit at the market. 他们在市场卖新鲜水果。",
          "breakdown": ""
        }
      },
      {
        "en": "jar",
        "phonetic": "dʒɑ:(r)",
        "cn": "罐子",
        "tips": "",
        "mnemonic": {
          "homophone": "嘉尔",
          "association": "罐子(jar)装饼干糖果的好容器",
          "example": "Put the cookies in the jar. 把饼干放进罐子里。",
          "breakdown": ""
        }
      },
      {
        "en": "half",
        "phonetic": "hɑ:f",
        "cn": "一半",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "哈夫",
          "association": "一半(half)正好平分两份",
          "example": "Cut the apple in half. 把苹果切成两半。",
          "breakdown": ""
        }
      },
      {
        "en": "for example",
        "phonetic": "fə ıg'zɑ:mpl",
        "cn": "例如",
        "tips": "",
        "mnemonic": {
          "homophone": "福伊格赞普",
          "association": "例如(for example)举个例子来说明",
          "example": "I like sports, for example, basketball. 我喜欢运动，例如篮球。",
          "breakdown": ""
        }
      }
    ],
    "sentences": [
      {
        "en": "How are you going to spend it?",
        "cn": "你打算怎么花（这些钱）？",
        "chunks": [
          {
            "en": "How are you going to",
            "cn": "你打算怎么"
          },
          {
            "en": "spend it?",
            "cn": "花它？"
          }
        ]
      },
      {
        "en": "I'm going to buy a schoolbag.",
        "cn": "我打算买一个书包。",
        "chunks": [
          {
            "en": "I'm going to buy",
            "cn": "我打算买"
          },
          {
            "en": "a schoolbag.",
            "cn": "一个书包。"
          }
        ]
      },
      {
        "en": "I also want to buy some books;",
        "cn": "我还想买一些书。",
        "chunks": [
          {
            "en": "I also want to buy",
            "cn": "我还想买"
          },
          {
            "en": "some books;",
            "cn": "一些书；"
          }
        ]
      },
      {
        "en": "What else are you going to buy?",
        "cn": "你还打算买什么？",
        "chunks": [
          {
            "en": "What else",
            "cn": "还有什么"
          },
          {
            "en": "are you going to buy?",
            "cn": "你打算买？"
          }
        ]
      },
      {
        "en": "I'm going to buy a pair of sunglasses for Grandpa.",
        "cn": "我打算给爷爷买一副太阳镜。",
        "chunks": [
          {
            "en": "I'm going to buy",
            "cn": "我打算买"
          },
          {
            "en": "a pair of sunglasses",
            "cn": "一副太阳镜"
          },
          {
            "en": "for Grandpa.",
            "cn": "给爷爷。"
          }
        ]
      },
      {
        "en": "I also want to buy a microscope.",
        "cn": "我还想买一个显微镜。",
        "chunks": [
          {
            "en": "I also want to buy",
            "cn": "我还想买"
          },
          {
            "en": "a microscope.",
            "cn": "一个显微镜。"
          }
        ]
      }
    ],
    "grammar": {
      "title": "一般将来时 be going to",
      "desc": "用 be going to 表示计划要做的事。",
      "rules": [
        {
          "title": "陈述句",
          "pattern": "主语 + am/is/are going to + 动词原形",
          "examples": [
            "I'm going to buy a schoolbag.",
            "She is going to save money."
          ]
        },
        {
          "title": "疑问句",
          "pattern": "How/What + be going to?",
          "examples": [
            "How are you going to spend it?",
            "What are you going to buy?"
          ]
        },
        {
          "title": "表达意愿",
          "pattern": "want to / need to + 动词原形",
          "examples": [
            "I want to buy a microscope.",
            "I need to save more."
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Mum",
          "Child"
        ],
        "lines": [
          {
            "speaker": "Mum",
            "en": "How are you going to spend your pocket money?",
            "cn": "零花钱打算怎么花？"
          },
          {
            "speaker": "Child",
            "en": "I'm going to buy a schoolbag.",
            "cn": "我打算买个书包。"
          },
          {
            "speaker": "Child",
            "en": "I also want to buy some books.",
            "cn": "还想买些书。"
          },
          {
            "speaker": "Mum",
            "en": "What else are you going to buy?",
            "cn": "还打算买什么？"
          },
          {
            "speaker": "Child",
            "en": "I'm going to buy a pair of sunglasses for Grandpa.",
            "cn": "打算给爷爷买太阳镜。"
          },
          {
            "speaker": "Child",
            "en": "I also want to buy a microscope.",
            "cn": "还想买显微镜。"
          }
        ],
        "title": "A. Why do we use money?"
      }
    ],
    "coreQuestion": {
      "q": "How can we make money work for us?",
      "cn": "我们怎样让钱为我们服务？"
    },
    "letsLearn": [
      {
        "en": "I got 50 yuan as pocket money this week.",
        "cn": "我这周拿到了50元零花钱。"
      },
      {
        "en": "She saved 20 yuan in her piggy bank.",
        "cn": "她在存钱罐里存了20元。"
      },
      {
        "en": "This toy is too expensive. Let's find a cheaper one.",
        "cn": "这个玩具太贵了，我们找个便宜点的。"
      },
      {
        "en": "We should make a shopping list before we go.",
        "cn": "我们去之前应该列个购物清单。"
      },
      {
        "en": "Half of my money goes to buying books.",
        "cn": "我一半的钱用来买书。"
      },
      {
        "en": "It's not easy to manage money well.",
        "cn": "理财并不容易。"
      }
    ],
    "reading": {
      "title": "Smart Ways to Use Pocket Money",
      "cnTitle": "零花钱聪明用法",
      "type": "报刊文章",
      "passages": [
        {
          "title": "",
          "author": "",
          "stars": 0,
          "text": "Do you get pocket money every week? Many students do. But how should you use it? Here are three smart tips. Tip 1: Save before you spend. Put at least 20% of your money into a savings jar. Over time, it will grow into a big amount! Tip 2: Make a plan. Think about what you really need. A new schoolbag? A birthday gift for Mum? Write them down and plan your spending. Tip 3: Compare prices. Before you buy something, look at different shops. Sometimes the same thing is cheaper in another place. Using money wisely is a skill. Start learning it now and you will be good at it when you grow up!",
          "cn": "你每周有零花钱吗？很多学生都有。但该怎么用呢？这里有三条聪明建议。第一条：先存后花。至少把20%的钱放进储蓄罐，时间久了会积少成多。第二条：做计划。想想真正需要什么。新书包？妈妈的生日礼物？写下来做好规划。第三条：比价格。买东西前多逛几家店，同样的东西别处可能更便宜。聪明花钱是一门技能，现在开始学，长大就能管好钱！",
                      "sentences": [
            {
              "en": "Do you get pocket money every week?",
              "cn": "你每周有零花钱吗？"
            },
            {
              "en": "Many students do.",
              "cn": "很多学生都有。"
            },
            {
              "en": "But how should you use it?",
              "cn": "但该怎么用呢？"
            },
            {
              "en": "Here are three smart tips.",
              "cn": "这里有三条聪明建议。"
            },
            {
              "en": "Tip 1: Save before you spend.",
              "cn": "第一条：先存后花。"
            },
            {
              "en": "Put at least 20% of your money into a savings jar.",
              "cn": "至少把20%的钱放进储蓄罐，时间久了会积少成多。"
            },
            {
              "en": "Over time, it will grow into a big amount!",
              "cn": "第二条：做计划。"
            },
            {
              "en": "Tip 2: Make a plan.",
              "cn": "想想真正需要什么。"
            },
            {
              "en": "Think about what you really need.",
              "cn": "新书包？"
            },
            {
              "en": "A new schoolbag?",
              "cn": "妈妈的生日礼物？"
            },
            {
              "en": "A birthday gift for Mum?",
              "cn": "写下来做好规划。"
            },
            {
              "en": "Write them down and plan your spending.",
              "cn": "第三条：比价格。"
            },
            {
              "en": "Tip 3: Compare prices.",
              "cn": "买东西前多逛几家店，同样的东西别处可能更便宜。"
            },
            {
              "en": "Before you buy something, look at different shops.",
              "cn": "聪明花钱是一门技能，现在开始学，长大就能管好钱！"
            },
            {
              "en": "Sometimes the same thing is cheaper in another place.",
              "cn": "你每周有零花钱吗？很多学生都有。但该怎么用呢？这里有三条聪明建议。第一条：先存后花。至少把20%的钱放进储蓄罐，时间久了会积少成多。第二条：做计划。想想真正需要什么。新书包？妈妈的生日礼物？写下来做好规划。第三条：比价格。买东西前多逛几家店，同样的东西别处可能更便宜。聪明花钱是一门技能，现在开始学，长大就能管好钱！"
            },
            {
              "en": "Using money wisely is a skill.",
              "cn": "你每周有零花钱吗？很多学生都有。但该怎么用呢？这里有三条聪明建议。第一条：先存后花。至少把20%的钱放进储蓄罐，时间久了会积少成多。第二条：做计划。想想真正需要什么。新书包？妈妈的生日礼物？写下来做好规划。第三条：比价格。买东西前多逛几家店，同样的东西别处可能更便宜。聪明花钱是一门技能，现在开始学，长大就能管好钱！"
            },
            {
              "en": "Start learning it now and you will be good at it when you grow up!",
              "cn": "你每周有零花钱吗？很多学生都有。但该怎么用呢？这里有三条聪明建议。第一条：先存后花。至少把20%的钱放进储蓄罐，时间久了会积少成多。第二条：做计划。想想真正需要什么。新书包？妈妈的生日礼物？写下来做好规划。第三条：比价格。买东西前多逛几家店，同样的东西别处可能更便宜。聪明花钱是一门技能，现在开始学，长大就能管好钱！"
            }
            ]
,
          "starsStr": "",
          "summary": "三条聪明花钱建议：先存后花存20%、做消费计划列清单、货比三家更便宜，培养理财好习惯。",
          "vocab": [
            {
              "en": "pocket money",
              "phonetic": "ˈpɒkɪt ˈmʌni",
              "cn": "零花钱"
            },
            {
              "en": "save",
              "phonetic": "seɪv",
              "cn": "储蓄"
            },
            {
              "en": "amount",
              "phonetic": "əˈmaʊnt",
              "cn": "数量"
            },
            {
              "en": "compare",
              "phonetic": "kəmˈpeə",
              "cn": "比较"
            },
            {
              "en": "skill",
              "phonetic": "skɪl",
              "cn": "技能"
            }
          ],
          "highlights": [
            {
              "en": "Save before you spend.",
              "cn": "先存后花。",
              "why": "before时间从句"
            },
            {
              "en": "Over time, it will grow into a big amount!",
              "cn": "时间久了会积少成多！",
              "why": "Over time常用短语"
            },
            {
              "en": "Using money wisely is a skill.",
              "cn": "聪明花钱是门技能。",
              "why": "动名词做主语"
            }
          ],
          "writingTip": "写建议文：用First/Second/Third分条，每条约20词+理由。"
        }
      ],
      "questions": [
        {
          "q": "How much money should you save according to the article?",
          "cn": "根据文章，应该存多少钱？"
        },
        {
          "q": "What are the three tips?",
          "cn": "三条建议分别是什么？"
        },
        {
          "q": "Why is it important to learn money skills early?",
          "cn": "为什么早学理财技能很重要？"
        }
      ],
      "writingTip": "写建议文：用 First / Second / Third 分条列出",
      "summary": "文章给出三条聪明花钱建议：先存后花、做消费计划、货比三家，鼓励小学生从小培养理财能力。",
      "vocab": [
        {
          "en": "pocket money",
          "phonetic": "ˈpɒkɪt ˈmʌni",
          "cn": "零花钱"
        },
        {
          "en": "save",
          "phonetic": "seɪv",
          "cn": "储蓄"
        },
        {
          "en": "amount",
          "phonetic": "əˈmaʊnt",
          "cn": "金额"
        },
        {
          "en": "compare",
          "phonetic": "kəmˈpeə",
          "cn": "比较"
        },
        {
          "en": "skill",
          "phonetic": "skɪl",
          "cn": "技能"
        }
      ],
      "highlights": [
        {
          "en": "Save before you spend.",
          "cn": "先存后花。",
          "why": "短短四个词的理财金句，before连接前后对比"
        },
        {
          "en": "Over time, it will grow into a big amount!",
          "cn": "时间久了会积少成多！",
          "why": "over time表示「随着时间」，grow into形象表达增长"
        },
        {
          "en": "Start learning it now and you will be good at it when you grow up!",
          "cn": "现在开始学，长大就能管好钱！",
          "why": "start...now and you will...鼓励行动的经典句式"
        }
      ]
    }
  },
  {
    "id": "u5",
    "title": "Unit 5",
    "subtitle": "Space",
    "theme": "#A78BFA",
    "icon": "🚀",
    "words": [
      {
        "en": "planet",
        "phonetic": "plænıt",
        "cn": "行星",
        "tips": "",
        "mnemonic": {
          "homophone": "普莱尼特",
          "association": "行星(planet)在宇宙中旋转",
          "example": "Earth is our planet. 地球是我们的行星。",
          "breakdown": ""
        }
      },
      {
        "en": "earth",
        "phonetic": "ɜ:θ",
        "cn": "地球",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "饿斯",
          "association": "地球(earth)是我们共同的家园",
          "example": "The Earth goes around the Sun. 地球绕着太阳转。",
          "breakdown": ""
        }
      },
      {
        "en": "sky",
        "phonetic": "skaı",
        "cn": "天;天空",
        "tips": "",
        "mnemonic": {
          "homophone": "斯盖",
          "association": "天空(sky)一望无际",
          "example": "The sky is so blue! 天空好蓝！",
          "breakdown": ""
        }
      },
      {
        "en": "daytime",
        "phonetic": "deıtaım",
        "cn": "白天",
        "tips": "",
        "mnemonic": {
          "homophone": "得泰姆",
          "association": "白天(daytime)太阳公公上班的时间",
          "example": "Owls sleep in the daytime. 猫头鹰白天睡觉。",
          "breakdown": "day(白天) + time(时间)"
        }
      },
      {
        "en": "cloud",
        "phonetic": "klaʊd",
        "cn": "云",
        "tips": "",
        "mnemonic": {
          "homophone": "克劳德",
          "association": "云(cloud)像棉花糖",
          "example": "Look at that white cloud! 看那朵白云！",
          "breakdown": ""
        }
      },
      {
        "en": "moon",
        "phonetic": "mu:n",
        "cn": "月球;月亮;卫星",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "穆恩",
          "association": "月亮(moon)在夜晚照亮大地",
          "example": "The moon is bright tonight. 今晚月亮很亮。",
          "breakdown": ""
        }
      },
      {
        "en": "star",
        "phonetic": "stɑ:(r)",
        "cn": "恒星;星",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "斯达",
          "association": "星星(star)一闪一闪亮晶晶",
          "example": "Twinkle twinkle little star. 一闪一闪小星星。",
          "breakdown": ""
        }
      },
      {
        "en": "space",
        "phonetic": "speıs",
        "cn": "太空;空间",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "斯贝斯",
          "association": "太空(space)无限广阔",
          "example": "Space is so big! 太空好大！",
          "breakdown": ""
        }
      },
      {
        "en": "outer space",
        "phonetic": "aʊtə(r) speıs",
        "cn": "外层空间;外太空",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "奥特斯贝斯",
          "association": "外太空(outer space)地球大气层之外",
          "example": "I dream of traveling to outer space! 我梦想去外太空旅行！",
          "breakdown": "outer(外部的) + space(太空)"
        }
      },
      {
        "en": "space station",
        "phonetic": "speıs steıʃn",
        "cn": "空间站",
        "tips": "",
        "mnemonic": {
          "homophone": "斯贝斯斯得胜",
          "association": "空间站(space station)宇航员太空中的家",
          "example": "The space station orbits around Earth. 空间站绕地球飞行。",
          "breakdown": "space(太空) + station(站)"
        }
      },
      {
        "en": "ocean",
        "phonetic": "əʊʃn",
        "cn": "大海;海洋",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "欧申",
          "association": "海洋(ocean)地球上最大的一片水",
          "example": "The ocean is so deep and blue! 大海又深又蓝！",
          "breakdown": ""
        }
      },
      {
        "en": "marble",
        "phonetic": "mɑ:bl",
        "cn": "(玻璃)弹子",
        "tips": "",
        "mnemonic": {
          "homophone": "马波尔",
          "association": "弹子(marble)亮晶晶的玻璃小球",
          "example": "Let us play marbles together! 我们一起玩弹珠吧！",
          "breakdown": ""
        }
      },
      {
        "en": "satellite",
        "phonetic": "sætəlaıt",
        "cn": "人造卫星",
        "tips": "",
        "mnemonic": {
          "homophone": "赛特拉艾特",
          "association": "卫星(satellite)绕着行星转的小天体",
          "example": "The Moon is Earth's natural satellite. 月球是地球的天然卫星。",
          "breakdown": ""
        }
      },
      {
        "en": "soil",
        "phonetic": "sɔıl",
        "cn": "土壤",
        "tips": "",
        "mnemonic": {
          "homophone": "搜一偶",
          "association": "土壤(soil)植物生长的家",
          "example": "The soil is very rich. 土壤很肥沃。",
          "breakdown": ""
        }
      },
      {
        "en": "alien",
        "phonetic": "eıliən",
        "cn": "外星生物",
        "tips": "",
        "mnemonic": {
          "homophone": "诶里恩",
          "association": "外星人(alien)来自外太空",
          "example": "Do you believe in aliens? 你相信有外星人吗？",
          "breakdown": ""
        }
      },
      {
        "en": "sunrise",
        "phonetic": "sʌnraız",
        "cn": "日出",
        "tips": "",
        "mnemonic": {
          "homophone": "山瑞斯",
          "association": "日出(sunrise)太阳从东方升起",
          "example": "Let us watch the sunrise together! 我们一起看日出吧！",
          "breakdown": "sun(太阳) + rise(升起)"
        }
      },
      {
        "en": "rover",
        "phonetic": "rəʊvə(r)",
        "cn": "探测器",
        "tips": "",
        "mnemonic": {
          "homophone": "肉窝",
          "association": "火星车(rover)在火星漫游",
          "example": "The rover is exploring Mars. 火星车在探索火星。",
          "breakdown": ""
        }
      },
      {
        "en": "into",
        "phonetic": "ıntə",
        "cn": "朝;进入",
        "tips": "",
        "mnemonic": {
          "homophone": "因特",
          "association": "进入(into)从外面到里面",
          "example": "Come into the classroom. 进教室来。",
          "breakdown": ""
        }
      },
      {
        "en": "telescope",
        "phonetic": "telıskəʊp",
        "cn": "望远镜",
        "tips": "",
        "mnemonic": {
          "homophone": "特利斯扣普",
          "association": "望远镜(telescope)看星星的神奇筒",
          "example": "I can see the Moon with my telescope. 我能用望远镜看到月亮。",
          "breakdown": "tele(远) + scope(镜)"
        }
      },
      {
        "en": "astronaut",
        "phonetic": "æstrənɔ:t",
        "cn": "宇航员;航天员",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "爱斯曲诺特",
          "association": "宇航员(astronaut)飞上太空探险的人",
          "example": "I want to be an astronaut when I grow up! 我长大了想当宇航员！",
          "breakdown": "astro(星星) + naut(航行者)"
        }
      },
      {
        "en": "spaceship",
        "phonetic": "speısʃıp",
        "cn": "宇宙飞船",
        "tips": "",
        "mnemonic": {
          "homophone": "斯贝斯西普",
          "association": "宇宙飞船(spaceship)带人类飞向太空",
          "example": "The spaceship launched into the sky! 宇宙飞船发射升空了！",
          "breakdown": "space(太空) + ship(船)"
        }
      },
      {
        "en": "month",
        "phonetic": "mʌnθ",
        "cn": "月;月份",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "曼斯",
          "association": "月份(month)一年有十二个月亮周期",
          "example": "My birthday is next month! 我生日在下个月！",
          "breakdown": ""
        }
      },
      {
        "en": "Mars",
        "phonetic": "mɑ:z",
        "cn": "火星",
        "tips": "",
        "mnemonic": {
          "homophone": "玛斯",
          "association": "火星(Mars)红色的星球",
          "example": "Mars is a red planet. 火星是红色的行星。",
          "breakdown": ""
        }
      },
      {
        "en": "taikonaut",
        "phonetic": "taıkənɔ:t",
        "cn": "中国航天员",
        "tips": "",
        "mnemonic": {
          "homophone": "太空诺特",
          "association": "中国航天员在太空遨游",
          "example": "I want to be a taikonaut! 我想当航天员！",
          "breakdown": "taikong(太空) + naut(航行者)"
        }
      },
      {
        "en": "cloth",
        "phonetic": "klɒθ",
        "cn": "(一块)布;织物",
        "tips": "",
        "mnemonic": {
          "homophone": "克洛斯",
          "association": "布(cloth)可以裁剪做各种东西",
          "example": "This cloth feels very soft. 这块布摸起来很柔软。",
          "breakdown": ""
        }
      },
      {
        "en": "toothpaste",
        "phonetic": "tu:θpeıst",
        "cn": "牙膏",
        "tips": "",
        "mnemonic": {
          "homophone": "图斯佩斯特",
          "association": "牙膏(toothpaste)每天早上刷牙必用",
          "example": "Put some toothpaste on your toothbrush. 把牙膏挤在牙刷上。",
          "breakdown": "tooth(牙齿) + paste(膏)"
        }
      },
      {
        "en": "question",
        "phonetic": "kwestʃən",
        "cn": "问题",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "快斯陈",
          "association": "问题(question)要勇敢提出",
          "example": "I have a question. 我有一个问题。",
          "breakdown": ""
        }
      },
      {
        "en": "sunset",
        "phonetic": "sʌnset",
        "cn": "日落",
        "tips": "",
        "mnemonic": {
          "homophone": "三赛特",
          "association": "日落sun(太阳)+set(落下)",
          "example": "The sunset is beautiful! 日落好美！",
          "breakdown": "sun(太阳) + set(落下)"
        }
      },
      {
        "en": "time",
        "phonetic": "taım",
        "cn": "次;回",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "泰母",
          "association": "次/回(time)每一次都珍贵",
          "example": "Next time you can try. 下次你可以试试。",
          "breakdown": ""
        }
      }
    ],
    "sentences": [
      {
        "en": "What can you see in the sky?",
        "cn": "你能在天空中看到什么？",
        "chunks": [
          {
            "en": "What can you see",
            "cn": "你能看到什么"
          },
          {
            "en": "in the sky?",
            "cn": "在天空中？"
          }
        ]
      },
      {
        "en": "We can see the Sun and the clouds.",
        "cn": "我们能看到太阳和云。",
        "chunks": [
          {
            "en": "We can see",
            "cn": "我们能看到"
          },
          {
            "en": "the Sun",
            "cn": "太阳"
          },
          {
            "en": "and the clouds.",
            "cn": "和云。"
          }
        ]
      },
      {
        "en": "At night, we can see the Moon and the stars.",
        "cn": "在晚上，我们能看到月亮和星星。",
        "chunks": [
          {
            "en": "At night,",
            "cn": "在晚上，"
          },
          {
            "en": "we can see",
            "cn": "我们能看到"
          },
          {
            "en": "the Moon and the stars.",
            "cn": "月亮和星星。"
          }
        ]
      },
      {
        "en": "Is there any water on Mars?",
        "cn": "火星上有水吗？",
        "chunks": [
          {
            "en": "Is there any water",
            "cn": "有水吗"
          },
          {
            "en": "on Mars?",
            "cn": "火星上？"
          }
        ]
      },
      {
        "en": "Yes, there is. There is soil too.",
        "cn": "是的，有的。那里还有土壤。",
        "chunks": [
          {
            "en": "Yes, there is.",
            "cn": "是的，有的。"
          },
          {
            "en": "There is soil too.",
            "cn": "那里还有土壤。"
          }
        ]
      },
      {
        "en": "Are there any aliens?",
        "cn": "那儿有外星人吗？",
        "chunks": [
          {
            "en": "Are there any aliens?",
            "cn": "那儿有外星人吗？"
          }
        ]
      },
      {
        "en": "I don't think so. They say there aren't any living things.",
        "cn": "我不这样认为。据说那里没有生物。",
        "chunks": [
          {
            "en": "I don't think so.",
            "cn": "我不这样认为。"
          },
          {
            "en": "They say",
            "cn": "据说"
          },
          {
            "en": "there aren't any living things.",
            "cn": "那里没有生物。"
          }
        ]
      },
      {
        "en": "China already put a rover on Mars.",
        "cn": "中国已经在火星上放置了探测器。",
        "chunks": [
          {
            "en": "China already put",
            "cn": "中国已经放置了"
          },
          {
            "en": "a rover on Mars.",
            "cn": "探测器在火星上。"
          }
        ]
      },
      {
        "en": "The taikonauts get up early in the morning.",
        "cn": "中国航天员早上起床早。",
        "chunks": [
          {
            "en": "The taikonauts",
            "cn": "中国航天员"
          },
          {
            "en": "get up early",
            "cn": "起床早"
          },
          {
            "en": "in the morning.",
            "cn": "在早上。"
          }
        ]
      }
    ],
    "grammar": {
      "title": "There be 句型与 can",
      "desc": "用 There be 描述存在，用 can 表达能力。",
      "rules": [
        {
          "title": "There be 肯定句",
          "pattern": "There is + 单数 / There are + 复数",
          "examples": [
            "There is soil on Mars.",
            "There are stars in the sky."
          ]
        },
        {
          "title": "There be 疑问句",
          "pattern": "Is there / Are there + 名词?",
          "examples": [
            "Is there any water on Mars?",
            "Are there any aliens?"
          ]
        },
        {
          "title": "回答",
          "pattern": "Yes, there is/are. / No, there isn't/aren't.",
          "examples": [
            "Yes, there is.",
            "No, there aren't any living things."
          ]
        },
        {
          "title": "Can 表能力",
          "pattern": "主语 + can + 动词原形",
          "examples": [
            "We can see the Sun and clouds.",
            "What can you see in the sky?"
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Teacher",
          "Student"
        ],
        "lines": [
          {
            "speaker": "Teacher",
            "en": "What can you see in the sky?",
            "cn": "天空中能看到什么？"
          },
          {
            "speaker": "Student",
            "en": "We can see the Sun and the clouds.",
            "cn": "能看到太阳和云。"
          },
          {
            "speaker": "Student",
            "en": "At night, we can see the Moon and the stars.",
            "cn": "晚上能看到月亮和星星。"
          }
        ],
        "title": "A. What can we see in the sky?"
      },
      {
        "speakers": [
          "Student A",
          "Student B"
        ],
        "lines": [
          {
            "speaker": "Student A",
            "en": "Is there any water on Mars?",
            "cn": "火星上有水吗？"
          },
          {
            "speaker": "Student B",
            "en": "Yes, there is. There is soil too.",
            "cn": "有的。还有土壤。"
          },
          {
            "speaker": "Student A",
            "en": "Are there any aliens?",
            "cn": "有外星人吗？"
          },
          {
            "speaker": "Student B",
            "en": "I don't think so. They say there aren't any living things.",
            "cn": "不觉得。据说没有生物。"
          },
          {
            "speaker": "Student B",
            "en": "China already put a rover on Mars.",
            "cn": "中国已在火星放了探测器。"
          },
          {
            "speaker": "Student B",
            "en": "The taikonauts get up early in the morning.",
            "cn": "航天员早上起得早。"
          }
        ],
        "title": "B. What do we know about Earth and its neighbours?"
      }
    ],
    "coreQuestion": {
      "q": "Where are we in the universe?",
      "cn": "我们在宇宙中的什么位置？"
    },
    "letsLearn": [
      {
        "en": "We can see many stars in the night sky.",
        "cn": "我们能在夜空看到很多星星。"
      },
      {
        "en": "The Earth goes around the Sun once a year.",
        "cn": "地球每年绕太阳转一圈。"
      },
      {
        "en": "Mars is called the Red Planet because of its colour.",
        "cn": "火星因为颜色被称为红色星球。"
      },
      {
        "en": "There is no air on the Moon.",
        "cn": "月球上没有空气。"
      },
      {
        "en": "Astronauts wear special suits in outer space.",
        "cn": "宇航员在外太空穿特制服装。"
      },
      {
        "en": "China sent a rover called Zhurong to Mars.",
        "cn": "中国向火星发送了祝融号探测器。"
      },
      {
        "en": "The space station travels around the Earth very fast.",
        "cn": "空间站绕地球飞得非常快。"
      }
    ],
    "reading": {
      "title": "Meet a Taikonaut",
      "cnTitle": "认识一位航天员",
      "type": "人物介绍",
      "passages": [
        {
          "title": "",
          "author": "",
          "stars": 0,
          "text": "Hello! My name is Wang Wei. I am a taikonaut from China. I work and live on the space station for six months at a time. Every morning, I get up at 6:30. The Sun rises 16 times a day in space! After washing up, I check the machines and do science experiments. For lunch, I eat special space food. It comes in small bags. In the afternoon, I exercise for two hours. In space, your body becomes weak without exercise. In the evening, I look out of the window. The Earth looks so beautiful from here - blue oceans, white clouds, and green land. Sometimes I miss my family, but being a taikonaut is the best job in the world!",
          "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！",
                      "sentences": [
            {
              "en": "Hello!",
              "cn": "大家好！"
            },
            {
              "en": "My name is Wang Wei.",
              "cn": "我叫王伟，是一名中国航天员。"
            },
            {
              "en": "I am a taikonaut from China.",
              "cn": "我每次在空间站工作和生活六个月。"
            },
            {
              "en": "I work and live on the space station for six months at a time.",
              "cn": "每天早上六点半起床，太空中太阳一天升起16次！"
            },
            {
              "en": "Every morning, I get up at 6:30.",
              "cn": "洗漱后我检查设备做科学实验。"
            },
            {
              "en": "The Sun rises 16 times a day in space!",
              "cn": "午饭吃特制太空食品，装在小袋子里。"
            },
            {
              "en": "After washing up, I check the machines and do science experiments.",
              "cn": "下午锻炼两小时，太空中不锻炼身体会变弱。"
            },
            {
              "en": "For lunch, I eat special space food.",
              "cn": "傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。"
            },
            {
              "en": "It comes in small bags.",
              "cn": "有时我想家，但做航天员是世界上最好的工作！"
            },
            {
              "en": "In the afternoon, I exercise for two hours.",
              "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！"
            },
            {
              "en": "In space, your body becomes weak without exercise.",
              "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！"
            },
            {
              "en": "In the evening, I look out of the window.",
              "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！"
            },
            {
              "en": "The Earth looks so beautiful from here - blue oceans, white clouds, and green land.",
              "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！"
            },
            {
              "en": "Sometimes I miss my family, but being a taikonaut is the best job in the world!",
              "cn": "大家好！我叫王伟，是一名中国航天员。我每次在空间站工作和生活六个月。每天早上六点半起床，太空中太阳一天升起16次！洗漱后我检查设备做科学实验。午饭吃特制太空食品，装在小袋子里。下午锻炼两小时，太空中不锻炼身体会变弱。傍晚我望向窗外，地球看起来太美了——蓝色海洋、白色云朵、绿色大地。有时我想家，但做航天员是世界上最好的工作！"
            }
            ]
,
          "starsStr": "",
          "summary": "航天员王伟介绍太空生活：6:30起床、太阳日升16次、做实验吃太空食品、每天锻炼2小时，从太空看地球很美，虽想家但热爱工作。",
          "vocab": [
            {
              "en": "space station",
              "phonetic": "speɪs ˈsteɪʃən",
              "cn": "空间站"
            },
            {
              "en": "experiment",
              "phonetic": "ɪkˈsperɪmənt",
              "cn": "实验"
            },
            {
              "en": "rise",
              "phonetic": "raɪz",
              "cn": "升起"
            },
            {
              "en": "weak",
              "phonetic": "wiːk",
              "cn": "虚弱"
            },
            {
              "en": "ocean",
              "phonetic": "ˈəʊʃən",
              "cn": "海洋"
            }
          ],
          "highlights": [
            {
              "en": "The Sun rises 16 times a day in space!",
              "cn": "太空中太阳一天升起16次！",
              "why": "有趣太空事实"
            },
            {
              "en": "In space, your body becomes weak without exercise.",
              "cn": "太空中不锻炼身体会变弱。",
              "why": "becomes描述变化"
            },
            {
              "en": "The Earth looks so beautiful from here.",
              "cn": "地球看起来太美了。",
              "why": "looks so beautiful赞叹"
            }
          ],
          "writingTip": "写人物介绍：姓名/职业/日常/感受，用一般现在时。"
        }
      ],
      "questions": [
        {
          "q": "How long does Wang Wei stay on the space station?",
          "cn": "王伟在空间站待多久？"
        },
        {
          "q": "Why do taikonauts need to exercise in space?",
          "cn": "航天员为什么要在太空锻炼？"
        },
        {
          "q": "What does the Earth look like from space?",
          "cn": "从太空看地球是什么样子？"
        }
      ],
      "writingTip": "写人物介绍：名字 / 职业 / 日常工作 / 感受",
      "summary": "航天员王伟介绍太空站生活：早6:30起床、做实验、吃太空食品、每天锻炼两小时，从太空看地球很美，偶尔想家但热爱这份工作。",
      "vocab": [
        {
          "en": "space station",
          "phonetic": "speɪs ˈsteɪʃn",
          "cn": "空间站"
        },
        {
          "en": "experiment",
          "phonetic": "ɪkˈsperɪmənt",
          "cn": "实验"
        },
        {
          "en": "rise",
          "phonetic": "raɪz",
          "cn": "升起"
        },
        {
          "en": "weak",
          "phonetic": "wiːk",
          "cn": "虚弱的"
        },
        {
          "en": "ocean",
          "phonetic": "ˈəʊʃn",
          "cn": "海洋"
        }
      ],
      "highlights": [
        {
          "en": "The Sun rises 16 times a day in space!",
          "cn": "太空中太阳一天升起16次！",
          "why": "rise+次数+频度，一个惊人事实抓住读者"
        },
        {
          "en": "In space, your body becomes weak without exercise.",
          "cn": "太空中不锻炼身体会变弱。",
          "why": "without引出条件的简洁用法"
        },
        {
          "en": "The Earth looks so beautiful from here — blue oceans, white clouds, and green land.",
          "cn": "地球从这儿看太美了—蓝色海洋白色云朵绿色大地。",
          "why": "颜色词排比，写景的满分句式"
        }
      ]
    }
  },
  {
    "id": "u6",
    "title": "Unit 6",
    "subtitle": "Energy",
    "theme": "#6EC6A0",
    "icon": "⚡",
    "words": [
      {
        "en": "power",
        "phonetic": "paʊə(r)",
        "cn": "能;能量",
        "tips": "",
        "mnemonic": {
          "homophone": "帕瓦",
          "association": "能量(power)像大力水手吃菠菜",
          "example": "The power is off! 停电了！",
          "breakdown": ""
        }
      },
      {
        "en": "electricity",
        "phonetic": "ı,lek'trısəti",
        "cn": "电",
        "tips": "",
        "mnemonic": {
          "homophone": "伊莱克崔色梯",
          "association": "电(electricity)点亮世界",
          "example": "We use electricity every day. 我们每天用电。",
          "breakdown": ""
        }
      },
      {
        "en": "solar",
        "phonetic": "səʊlə(r)",
        "cn": "太阳的",
        "tips": "",
        "mnemonic": {
          "homophone": "搜乐",
          "association": "太阳的(solar)来自太阳(sol)",
          "example": "Solar energy is clean. 太阳能是清洁的。",
          "breakdown": ""
        }
      },
      {
        "en": "type",
        "phonetic": "taıp",
        "cn": "类型;种类",
        "tips": "",
        "mnemonic": {
          "homophone": "太普",
          "association": "类型(type)各种各样",
          "example": "What type of fruit is this? 这是什么水果？",
          "breakdown": ""
        }
      },
      {
        "en": "energy",
        "phonetic": "enədʒi",
        "cn": "能源",
        "tips": "",
        "mnemonic": {
          "homophone": "恩那吉",
          "association": "能源(energy)驱动世界运转",
          "example": "We need to save energy. 我们需要节约能源。",
          "breakdown": ""
        }
      },
      {
        "en": "source",
        "phonetic": "sɔ:s",
        "cn": "来源",
        "tips": "",
        "mnemonic": {
          "homophone": "索斯",
          "association": "来源(source)从哪里来",
          "example": "The Sun is a source of energy. 太阳是能源的来源。",
          "breakdown": ""
        }
      },
      {
        "en": "light",
        "phonetic": "laıt",
        "cn": "照亮",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "莱特",
          "association": "照亮(light)带来光明",
          "example": "Light the candle please. 请点亮蜡烛。",
          "breakdown": ""
        }
      },
      {
        "en": "heat",
        "phonetic": "hi:t",
        "cn": "加热;(使)变暖;热量",
        "tips": "",
        "mnemonic": {
          "homophone": "嘿特",
          "association": "加热(heat)变热乎了",
          "example": "Heat the water please. 请把水加热。",
          "breakdown": ""
        }
      },
      {
        "en": "cool",
        "phonetic": "ku:l",
        "cn": "(使)变凉;冷却",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "酷",
          "association": "冷却(cool)变凉快好酷",
          "example": "Let the tea cool down. 让茶凉一凉。",
          "breakdown": ""
        }
      },
      {
        "en": "run",
        "phonetic": "rʌn",
        "cn": "使运行",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "让",
          "association": "使运行(run)像跑步一样转",
          "example": "The machine is running. 机器在运转。",
          "breakdown": ""
        }
      },
      {
        "en": "resource",
        "phonetic": "rı'sɔ:s",
        "cn": "资源",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞索斯",
          "association": "资源(resource)很宝贵",
          "example": "Water is a natural resource. 水是自然资源。",
          "breakdown": ""
        }
      },
      {
        "en": "run out",
        "phonetic": "rʌn aʊt",
        "cn": "用完",
        "tips": "",
        "mnemonic": {
          "homophone": "让奥特",
          "association": "用完(run out)跑光了",
          "example": "We ran out of water. 我们水用完了。",
          "breakdown": "run(跑) + out(出去)"
        }
      },
      {
        "en": "few",
        "phonetic": "fju:",
        "cn": "不多;很少 (比较级fewer)",
        "tips": "",
        "mnemonic": {
          "homophone": "费油",
          "association": "很少(few)没几个",
          "example": "Few people know this. 很少有人知道这个。",
          "breakdown": ""
        }
      },
      {
        "en": "change",
        "phonetic": "tʃeındʒ",
        "cn": "(使)不同;改变",
        "tips": "",
        "mnemonic": {
          "homophone": "趁局",
          "association": "改变(change)趁局势变化",
          "example": "Let us change the plan. 我们改变计划吧。",
          "breakdown": ""
        }
      },
      {
        "en": "quick",
        "phonetic": "kwık",
        "cn": "迅速的;快的",
        "tips": "",
        "mnemonic": {
          "homophone": "快克",
          "association": "迅速(quick)快如闪电",
          "example": "Be quick! We are late! 快点！迟到了！",
          "breakdown": ""
        }
      },
      {
        "en": "shower",
        "phonetic": "ʃaʊə(r)",
        "cn": "淋浴",
        "tips": "",
        "mnemonic": {
          "homophone": "少沃",
          "association": "淋浴(shower)冲洗干净",
          "example": "I take a shower every day. 我每天淋浴。",
          "breakdown": ""
        }
      },
      {
        "en": "unplug",
        "phonetic": "ʌn'plʌg",
        "cn": "拔掉……的电源插头",
        "tips": "",
        "mnemonic": {
          "homophone": "安普拉格",
          "association": "拔插头不(un)通电(plug)",
          "example": "Unplug the TV when not using. 不用时拔掉电视插头。",
          "breakdown": "un(不) + plug(插头)"
        }
      },
      {
        "en": "difference",
        "phonetic": "dıfrəns",
        "cn": "差别;不同(之处)",
        "tips": "",
        "mnemonic": {
          "homophone": "地弗伦斯",
          "association": "差别(difference)不同之处",
          "example": "What is the difference? 差别是什么？",
          "breakdown": ""
        }
      },
      {
        "en": "reduce",
        "phonetic": "rı'dju:s",
        "cn": "减少",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞丢斯",
          "association": "减少(reduce)往下降",
          "example": "Reduce plastic bags. 减少塑料袋。",
          "breakdown": ""
        }
      },
      {
        "en": "air conditioner",
        "phonetic": "eə kən'dıʃənə(r)",
        "cn": "空调机",
        "tips": "",
        "mnemonic": {
          "homophone": "爱尔肯迪申纳",
          "association": "空调夏天救星",
          "example": "Turn off the air conditioner. 关掉空调。",
          "breakdown": "air(空气) + conditioner(调节器)"
        }
      },
      {
        "en": "drive",
        "phonetic": "draıv",
        "cn": "驾驶;开车",
        "tips": "",
        "mnemonic": {
          "homophone": "拽舞",
          "association": "开车(drive)掌握方向盘",
          "example": "Can you drive a car? 你会开车吗？",
          "breakdown": ""
        }
      },
      {
        "en": "reuse",
        "phonetic": "ri:'ju:z",
        "cn": "再次使用;重复使用",
        "tips": "",
        "mnemonic": {
          "homophone": "瑞优子",
          "association": "重复使用再(re)用(use)",
          "example": "Reuse your water bottle. 重复使用水瓶。",
          "breakdown": "re(再次) + use(使用)"
        }
      },
      {
        "en": "own",
        "phonetic": "əʊn",
        "cn": "自己的",
        "tips": "",
        "mnemonic": {
          "homophone": "欧恩",
          "association": "自己的(own)东西自己做主",
          "example": "I have my own room. 我有自己的房间。",
          "breakdown": ""
        }
      },
      {
        "en": "market",
        "phonetic": "mɑ:kıt",
        "cn": "集市;市场",
        "tips": "",
        "mnemonic": {
          "homophone": "马科特",
          "association": "市场(market)买东西的地方",
          "example": "Let us go to the market. 我们去市场吧。",
          "breakdown": ""
        }
      },
      {
        "en": "bottle",
        "phonetic": "bɒtl",
        "cn": "瓶子",
        "tips": "",
        "mnemonic": {
          "homophone": "包头",
          "association": "瓶子(bottle)装水的容器",
          "example": "Bring a water bottle. 带一个水瓶。",
          "breakdown": ""
        }
      },
      {
        "en": "top",
        "phonetic": "tɒp",
        "cn": "(位置、级别或程度)最高的",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "涛普",
          "association": "最高的(top)在最上面",
          "example": "I am at the top of the mountain! 我在山顶！",
          "breakdown": ""
        }
      },
      {
        "en": "useful",
        "phonetic": "ju:sfl",
        "cn": "有用的;有益的",
        "tips": "",
        "mnemonic": {
          "homophone": "优斯福",
          "association": "有用的(useful)帮了大忙",
          "example": "This book is very useful. 这本书很有用。",
          "breakdown": "use(用) + ful(充满)"
        }
      },
      {
        "en": "dirty",
        "phonetic": "dɜ:ti",
        "cn": "脏的",
        "tips": "核心词汇",
        "mnemonic": {
          "homophone": "得踢",
          "association": "脏的(dirty)需要清洗",
          "example": "My hands are dirty. 我的手脏了。",
          "breakdown": ""
        }
      },
      {
        "en": "side",
        "phonetic": "saıd",
        "cn": "一面;一边",
        "tips": "",
        "mnemonic": {
          "homophone": "赛的",
          "association": "一边(side)左边还是右边",
          "example": "Stand by my side. 站在我这边。",
          "breakdown": ""
        }
      }
    ],
    "sentences": [
      {
        "en": "What do you know about it?",
        "cn": "关于它你知道些什么？",
        "chunks": [
          {
            "en": "What do you know",
            "cn": "你知道些什么"
          },
          {
            "en": "about it?",
            "cn": "关于它？"
          }
        ]
      },
      {
        "en": "Running water can make electricity.",
        "cn": "流水可以发电。",
        "chunks": [
          {
            "en": "Running water",
            "cn": "流水"
          },
          {
            "en": "can make electricity.",
            "cn": "可以发电。"
          }
        ]
      },
      {
        "en": "What else do you want to know about water?",
        "cn": "关于水你还想了解些什么？",
        "chunks": [
          {
            "en": "What else",
            "cn": "还有什么"
          },
          {
            "en": "do you want to know",
            "cn": "你想了解"
          },
          {
            "en": "about water?",
            "cn": "关于水？"
          }
        ]
      },
      {
        "en": "Where does water come from?",
        "cn": "水从哪儿来？",
        "chunks": [
          {
            "en": "Where does water",
            "cn": "水从哪儿"
          },
          {
            "en": "come from?",
            "cn": "来？"
          }
        ]
      },
      {
        "en": "Wind power, solar power and water power are types of green energy.",
        "cn": "风能、太阳能和水能是不同类型的绿色能源。",
        "chunks": [
          {
            "en": "Wind power, solar power and water power",
            "cn": "风能、太阳能和水能"
          },
          {
            "en": "are types of",
            "cn": "是不同类型的"
          },
          {
            "en": "green energy.",
            "cn": "绿色能源。"
          }
        ]
      },
      {
        "en": "But many resources are running out.",
        "cn": "但是很多能源快要耗尽了。",
        "chunks": [
          {
            "en": "But many resources",
            "cn": "但是很多能源"
          },
          {
            "en": "are running out.",
            "cn": "快要耗尽了。"
          }
        ]
      },
      {
        "en": "What should we do?",
        "cn": "我们该怎么办？",
        "chunks": [
          {
            "en": "What should we do?",
            "cn": "我们该怎么办？"
          }
        ]
      },
      {
        "en": "How can we save energy?",
        "cn": "我们怎样才能节约能源？",
        "chunks": [
          {
            "en": "How can we",
            "cn": "我们怎样才能"
          },
          {
            "en": "save energy?",
            "cn": "节约能源？"
          }
        ]
      },
      {
        "en": "We can take quick showers.",
        "cn": "我们可以快速淋浴。",
        "chunks": [
          {
            "en": "We can take",
            "cn": "我们可以"
          },
          {
            "en": "quick showers.",
            "cn": "快速淋浴。"
          }
        ]
      },
      {
        "en": "We can also use LED lighting.",
        "cn": "我们还可以使用LED照明。",
        "chunks": [
          {
            "en": "We can also use",
            "cn": "我们还可以使用"
          },
          {
            "en": "LED lighting.",
            "cn": "LED照明。"
          }
        ]
      },
      {
        "en": "We should always unplug our computers and TVs.",
        "cn": "我们应该每次都拔掉电脑和电视的电源插头。",
        "chunks": [
          {
            "en": "We should always unplug",
            "cn": "我们应该每次都拔掉"
          },
          {
            "en": "our computers and TVs.",
            "cn": "电脑和电视的电源插头。"
          }
        ]
      },
      {
        "en": "We should use air conditioners less.",
        "cn": "我们应该少用空调。",
        "chunks": [
          {
            "en": "We should use",
            "cn": "我们应该少用"
          },
          {
            "en": "air conditioners less.",
            "cn": "空调。"
          }
        ]
      }
    ],
    "grammar": {
      "title": "情态动词 should/can",
      "desc": "用 should 和 can 讨论节能建议。",
      "rules": [
        {
          "title": "提建议 should",
          "pattern": "主语 + should + 动词原形",
          "examples": [
            "We should save energy.",
            "We should unplug computers and TVs."
          ]
        },
        {
          "title": "表能力 can",
          "pattern": "主语 + can + 动词原形",
          "examples": [
            "We can take quick showers.",
            "We can use LED lighting.",
            "Running water can make electricity."
          ]
        },
        {
          "title": "疑问句",
          "pattern": "How can we + 动词原形?",
          "examples": [
            "How can we save energy?",
            "What should we do?",
            "Where does water come from?"
          ]
        }
      ]
    },
    "dialogues": [
      {
        "speakers": [
          "Teacher",
          "Student"
        ],
        "lines": [
          {
            "speaker": "Teacher",
            "en": "What do you know about water?",
            "cn": "关于水你知道什么？"
          },
          {
            "speaker": "Student",
            "en": "Running water can make electricity.",
            "cn": "流水可以发电。"
          },
          {
            "speaker": "Teacher",
            "en": "Where does water come from?",
            "cn": "水从哪儿来？"
          },
          {
            "speaker": "Teacher",
            "en": "Wind power, solar power and water power are types of green energy.",
            "cn": "风能、太阳能、水能是绿色能源。"
          },
          {
            "speaker": "Teacher",
            "en": "But many resources are running out. What should we do?",
            "cn": "但很多资源快耗尽了。怎么办？"
          }
        ],
        "title": "A. Where do we get energy?"
      },
      {
        "speakers": [
          "Student A",
          "Student B"
        ],
        "lines": [
          {
            "speaker": "Student A",
            "en": "How can we save energy?",
            "cn": "怎么节约能源？"
          },
          {
            "speaker": "Student B",
            "en": "We can take quick showers.",
            "cn": "快速淋浴。"
          },
          {
            "speaker": "Student B",
            "en": "We can also use LED lighting.",
            "cn": "用LED灯。"
          },
          {
            "speaker": "Student B",
            "en": "We should always unplug our computers and TVs.",
            "cn": "每次拔掉电脑电视插头。"
          },
          {
            "speaker": "Student B",
            "en": "We should use air conditioners less.",
            "cn": "少用空调。"
          }
        ],
        "title": "B. How do we save energy?"
      }
    ],
    "coreQuestion": {
      "q": "Why is saving energy important?",
      "cn": "为什么节约能源很重要？"
    },
    "letsLearn": [
      {
        "en": "The Sun gives us light and heat every day.",
        "cn": "太阳每天给我们光和热。"
      },
      {
        "en": "Solar panels can turn sunlight into electricity.",
        "cn": "太阳能电池板能把阳光转为电。"
      },
      {
        "en": "Turn off the lights when you leave a room.",
        "cn": "离开房间时关灯。"
      },
      {
        "en": "We should not waste water. Every drop counts.",
        "cn": "我们不该浪费水，每一滴都珍贵。"
      },
      {
        "en": "Wind is also a clean source of energy.",
        "cn": "风也是一种清洁能源。"
      },
      {
        "en": "Remember to unplug your charger after using it.",
        "cn": "用完充电器记得拔插头。"
      },
      {
        "en": "Small changes can make a big difference.",
        "cn": "小小的改变能带来大大的不同。"
      }
    ],
    "reading": {
      "title": "Save Energy, Save Our Planet",
      "cnTitle": "节约能源，保护地球",
      "type": "杂志文章",
      "passages": [
        {
          "title": "",
          "author": "",
          "stars": 0,
          "text": "Energy is very important in our daily life. We use it to light our homes, cook our food, and run our machines. But did you know? Many of our energy sources are running out. Coal, oil and natural gas will not last forever. What can we do? First, we can use less energy at home. Turn off lights when you leave a room. Take shorter showers to save water and the energy to heat it. Unplug computers and TVs when you are not using them. Second, we can use more green energy. Solar power comes from the Sun. Wind power comes from the wind. Water power comes from running rivers. These sources will never run out and they are clean. Saving energy is not hard. Every small action counts. Let's start today!",
          "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！",
                      "sentences": [
            {
              "en": "Energy is very important in our daily life.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。"
            },
            {
              "en": "We use it to light our homes, cook our food, and run our machines.",
              "cn": "但你知道吗？"
            },
            {
              "en": "But did you know?",
              "cn": "很多能源正在耗尽——煤、石油和天然气不会永远用不完。"
            },
            {
              "en": "Many of our energy sources are running out.",
              "cn": "我们能做什么？"
            },
            {
              "en": "Coal, oil and natural gas will not last forever.",
              "cn": "首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。"
            },
            {
              "en": "What can we do?",
              "cn": "其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。"
            },
            {
              "en": "First, we can use less energy at home.",
              "cn": "这些能源用不完而且很清洁。"
            },
            {
              "en": "Turn off lights when you leave a room.",
              "cn": "节约能源并不难，每个小行动都有意义。"
            },
            {
              "en": "Take shorter showers to save water and the energy to heat it.",
              "cn": "从今天开始吧！"
            },
            {
              "en": "Unplug computers and TVs when you are not using them.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Second, we can use more green energy.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Solar power comes from the Sun.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Wind power comes from the wind.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Water power comes from running rivers.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "These sources will never run out and they are clean.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Saving energy is not hard.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Every small action counts.",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            },
            {
              "en": "Let's start today!",
              "cn": "能源在日常生活中非常重要，我们用它照明、做饭、驱动机器。但你知道吗？很多能源正在耗尽——煤、石油和天然气不会永远用不完。我们能做什么？首先，在家少用能源：离开房间关灯，缩短淋浴时间节约用水和加热的能源，不用时拔掉电脑电视插头。其次，多用绿色能源：太阳能来自太阳，风能来自风，水能来自河流。这些能源用不完而且很清洁。节约能源并不难，每个小行动都有意义。从今天开始吧！"
            }
            ]
,
          "starsStr": "",
          "summary": "能源很重要但传统能源在耗尽，应在家节约用电用水，多用太阳能风能水能等绿色能源，每个小行动都有意义。",
          "vocab": [
            {
              "en": "energy",
              "phonetic": "ˈenədʒi",
              "cn": "能源"
            },
            {
              "en": "source",
              "phonetic": "sɔːs",
              "cn": "来源"
            },
            {
              "en": "run out",
              "phonetic": "rʌn aʊt",
              "cn": "耗尽"
            },
            {
              "en": "coal",
              "phonetic": "kəʊl",
              "cn": "煤"
            },
            {
              "en": "action",
              "phonetic": "ˈækʃən",
              "cn": "行动"
            }
          ],
          "highlights": [
            {
              "en": "Many of our energy sources are running out.",
              "cn": "很多能源正在耗尽。",
              "why": "进行时表趋势"
            },
            {
              "en": "Solar power comes from the Sun. Wind power comes from the wind.",
              "cn": "太阳能来自太阳，风能来自风。",
              "why": "排比介绍绿色能源"
            },
            {
              "en": "Every small action counts.",
              "cn": "每个小行动都有意义。",
              "why": "counts表有意义"
            }
          ],
          "writingTip": "写倡议书：问题/建议(First,Second)/号召(Let's start)。"
        }
      ],
      "questions": [
        {
          "q": "What energy sources are running out?",
          "cn": "哪些能源正在耗尽？"
        },
        {
          "q": "What is green energy? Give two examples.",
          "cn": "什么是绿色能源？举两个例子。"
        },
        {
          "q": "What can you do at home to save energy?",
          "cn": "你在家能做些什么来节约能源？"
        }
      ],
      "writingTip": "写倡议书：问题 → 建议(First, Second) → 号召行动",
      "summary": "文章介绍能源的重要性，说明传统能源在耗尽，呼吁在家节约用电用水、多用太阳能风能水能等绿色能源。",
      "vocab": [
        {
          "en": "energy",
          "phonetic": "ˈenədʒi",
          "cn": "能源"
        },
        {
          "en": "source",
          "phonetic": "sɔːs",
          "cn": "来源"
        },
        {
          "en": "run out",
          "phonetic": "rʌn aʊt",
          "cn": "耗尽"
        },
        {
          "en": "coal",
          "phonetic": "kəʊl",
          "cn": "煤"
        },
        {
          "en": "action",
          "phonetic": "ˈækʃn",
          "cn": "行动"
        }
      ],
      "highlights": [
        {
          "en": "Many of our energy sources are running out.",
          "cn": "很多能源正在耗尽。",
          "why": "run out形象表达「耗尽」，比finish更地道"
        },
        {
          "en": "These sources will never run out and they are clean.",
          "cn": "这些能源用不完而且很清洁。",
          "why": "never+and并列两个优点，说服力强"
        },
        {
          "en": "Every small action counts. Let's start today!",
          "cn": "每个小行动都有意义。今天开始吧！",
          "why": "every...counts 表示「每个…都重要」，呼吁行动简洁有力"
        }
      ]
    }
  }
];

var IRREGULAR_VERBS = [
  {
    "verb": "be (am, is, are)",
    "past": "was, were",
    "zh": "是"
  },
  {
    "verb": "begin",
    "past": "began",
    "zh": "开始"
  },
  {
    "verb": "bring",
    "past": "brought",
    "zh": "带来"
  },
  {
    "verb": "buy",
    "past": "bought",
    "zh": "买"
  },
  {
    "verb": "catch",
    "past": "caught",
    "zh": "抓住；接住"
  },
  {
    "verb": "come",
    "past": "came",
    "zh": "来"
  },
  {
    "verb": "cut",
    "past": "cut",
    "zh": "切；割"
  },
  {
    "verb": "do",
    "past": "did",
    "zh": "做"
  },
  {
    "verb": "draw",
    "past": "drew",
    "zh": "画；拉"
  },
  {
    "verb": "drink",
    "past": "drank",
    "zh": "喝"
  },
  {
    "verb": "drive",
    "past": "drove",
    "zh": "驾驶"
  },
  {
    "verb": "eat",
    "past": "ate",
    "zh": "吃"
  },
  {
    "verb": "feel",
    "past": "felt",
    "zh": "感觉"
  },
  {
    "verb": "find",
    "past": "found",
    "zh": "找到"
  },
  {
    "verb": "fly",
    "past": "flew",
    "zh": "飞"
  },
  {
    "verb": "get",
    "past": "got",
    "zh": "得到；到达"
  },
  {
    "verb": "give",
    "past": "gave",
    "zh": "给"
  },
  {
    "verb": "go",
    "past": "went",
    "zh": "去"
  },
  {
    "verb": "have (has)",
    "past": "had",
    "zh": "有"
  },
  {
    "verb": "hear",
    "past": "heard",
    "zh": "听见"
  },
  {
    "verb": "hurt",
    "past": "hurt",
    "zh": "受伤；使疼痛"
  },
  {
    "verb": "keep",
    "past": "kept",
    "zh": "保持；保存"
  },
  {
    "verb": "know",
    "past": "knew",
    "zh": "知道"
  },
  {
    "verb": "learn",
    "past": "learnt, learned",
    "zh": "学习"
  },
  {
    "verb": "let",
    "past": "let",
    "zh": "让"
  },
  {
    "verb": "make",
    "past": "made",
    "zh": "制作；使"
  },
  {
    "verb": "meet",
    "past": "met",
    "zh": "遇见"
  },
  {
    "verb": "put",
    "past": "put",
    "zh": "放"
  },
  {
    "verb": "read",
    "past": "read",
    "zh": "阅读"
  },
  {
    "verb": "run",
    "past": "ran",
    "zh": "跑"
  },
  {
    "verb": "say",
    "past": "said",
    "zh": "说"
  },
  {
    "verb": "see",
    "past": "saw",
    "zh": "看见"
  },
  {
    "verb": "sell",
    "past": "sold",
    "zh": "卖"
  },
  {
    "verb": "sing",
    "past": "sang",
    "zh": "唱"
  },
  {
    "verb": "sit",
    "past": "sat",
    "zh": "坐"
  },
  {
    "verb": "sleep",
    "past": "slept",
    "zh": "睡觉"
  },
  {
    "verb": "speak",
    "past": "spoke",
    "zh": "说；说话"
  },
  {
    "verb": "stand",
    "past": "stood",
    "zh": "站立"
  },
  {
    "verb": "swim",
    "past": "swam",
    "zh": "游泳"
  },
  {
    "verb": "take",
    "past": "took",
    "zh": "拿；带走"
  },
  {
    "verb": "teach",
    "past": "taught",
    "zh": "教"
  },
  {
    "verb": "tell",
    "past": "told",
    "zh": "告诉"
  },
  {
    "verb": "think",
    "past": "thought",
    "zh": "想；认为"
  },
  {
    "verb": "wake",
    "past": "woke",
    "zh": "醒来"
  },
  {
    "verb": "wear",
    "past": "wore",
    "zh": "穿；戴"
  },
  {
    "verb": "win",
    "past": "won",
    "zh": "赢"
  },
  {
    "verb": "write",
    "past": "wrote",
    "zh": "写"
  }
];

module.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };
