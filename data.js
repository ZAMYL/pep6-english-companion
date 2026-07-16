// ===================================
// 静态数据库 - 新版人教PEP六年级上册
// 预留数据源，等待后续填充
// ===================================

// 数据结构说明（供后续填充参考）：
// 
// 每个单元包含：
//   - id: 单元编号
//   - title: 单元标题（中英双语）
//   - theme: 主题色（十六进制）
//   - icon: 图标 Emoji
//   - words: 核心词汇列表
//       - en: 英文单词
//       - phonetic: 音标
//       - cn: 中文释义
//       - tips: 记忆提示
//   - sentences: 课文句子列表
//       - en: 英文句子
//       - cn: 中文翻译
//       - chunks: 意群拆解 [{ en, cn }]

const UNITS = [
  {
    id: 'u1',
    title: 'Unit 1',
    subtitle: 'How can I get there?',
    icon: '🗺️',
    theme: '#7EC8A0',
    words: [
      { en: 'science', phonetic: '/ˈsaɪəns/', cn: '科学', tips: 'museum = 博物馆，连起来记：science museum 科学博物馆' },
      { en: 'museum', phonetic: '/mjuːˈziːəm/', cn: '博物馆', tips: '注意发音，mu-se-um 三个音节' },
      { en: 'post office', phonetic: '/pəʊst ˈɒfɪs/', cn: '邮局', tips: 'post 邮寄 + office 办公室' },
      { en: 'bookstore', phonetic: '/ˈbʊkstɔː(r)/', cn: '书店', tips: 'book 书 + store 商店 = 书店' },
      { en: 'cinema', phonetic: '/ˈsɪnəmə/', cn: '电影院', tips: '也可以说 movie theater' },
      { en: 'hospital', phonetic: '/ˈhɒspɪtl/', cn: '医院', tips: '注意 p 不发音，读作 hos-pi-tal' },
      { en: 'crossing', phonetic: '/ˈkrɒsɪŋ/', cn: '十字路口', tips: 'cross 穿过 + ing' },
      { en: 'turn', phonetic: '/tɜːn/', cn: '转弯', tips: 'turn left 左转 / turn right 右转' },
      { en: 'left', phonetic: '/left/', cn: '左边', tips: '左手 L 形帮助记忆' },
      { en: 'straight', phonetic: '/streɪt/', cn: '直走', tips: 'go straight 直走' }
    ],
    sentences: [
      { en: "Where is the science museum?", cn: "科学博物馆在哪里？", chunks: [
        { en: "Where is", cn: "在哪里" },
        { en: "the science museum", cn: "科学博物馆" }
      ]},
      { en: "It's near the library.", cn: "它在图书馆附近。", chunks: [
        { en: "It's", cn: "它在" },
        { en: "near the library", cn: "图书馆附近" }
      ]},
      { en: "How can we get there?", cn: "我们怎么到那里去？", chunks: [
        { en: "How can we", cn: "我们怎么" },
        { en: "get there", cn: "到那里" }
      ]},
      { en: "Turn left at the bookstore.", cn: "在书店左转。", chunks: [
        { en: "Turn left", cn: "左转" },
        { en: "at the bookstore", cn: "在书店" }
      ]}
    ]
  },
  {
    id: 'u2',
    title: 'Unit 2',
    subtitle: 'Ways to go to school',
    icon: '🚌',
    theme: '#7EB8D4',
    words: [
      { en: 'on foot', phonetic: '/ɒn fʊt/', cn: '步行', tips: '走路去 = go on foot' },
      { en: 'by bus', phonetic: '/baɪ bʌs/', cn: '乘公交车', tips: 'by + 交通工具 = 乘坐某种交通工具' },
      { en: 'by bike', phonetic: '/baɪ baɪk/', cn: '骑自行车', tips: 'bike = bicycle 的简称' },
      { en: 'by subway', phonetic: '/baɪ ˈsʌbweɪ/', cn: '乘地铁', tips: '英国也说 underground 或 tube' },
      { en: 'by taxi', phonetic: '/baɪ ˈtæksi/', cn: '乘出租车', tips: 'taxi = cab 出租车' },
      { en: 'by train', phonetic: '/baɪ treɪn/', cn: '乘火车', tips: 'train station 火车站' },
      { en: 'slow down', phonetic: '/sləʊ daʊn/', cn: '慢下来', tips: 'slow 慢 + down 向下' },
      { en: 'stop', phonetic: '/stɒp/', cn: '停下来', tips: 'bus stop 公交站' },
      { en: 'wait', phonetic: '/weɪt/', cn: '等待', tips: 'wait for... 等待某物/某人' },
      { en: 'traffic lights', phonetic: '/ˈtræfɪk laɪts/', cn: '交通信号灯', tips: 'red light 停，green light 走' }
    ],
    sentences: [
      { en: "How do you come to school?", cn: "你怎么来学校的？", chunks: [
        { en: "How do you", cn: "你怎么" },
        { en: "come to school", cn: "来学校" }
      ]},
      { en: "I usually come on foot.", cn: "我通常步行来。", chunks: [
        { en: "I usually come", cn: "我通常来" },
        { en: "on foot", cn: "步行" }
      ]},
      { en: "In the USA people on bikes must wear a helmet.", cn: "在美国，骑自行车的人必须戴头盔。", chunks: [
        { en: "In the USA", cn: "在美国" },
        { en: "people on bikes", cn: "骑自行车的人" },
        { en: "must wear a helmet", cn: "必须戴头盔" }
      ]},
      { en: "Don't go at the red light!", cn: "红灯时不要走！", chunks: [
        { en: "Don't go", cn: "不要走" },
        { en: "at the red light", cn: "在红灯时" }
      ]}
    ]
  },
  {
    id: 'u3',
    title: 'Unit 3',
    subtitle: 'My weekend plan',
    icon: '📅',
    theme: '#F9D56E',
    words: [
      { en: 'visit', phonetic: '/ˈvɪzɪt/', cn: '拜访', tips: 'visit my grandparents 看望爷爷奶奶' },
      { en: 'film', phonetic: '/fɪlm/', cn: '电影', tips: '美式常用 movie' },
      { en: 'trip', phonetic: '/trɪp/', cn: '旅行', tips: 'take a trip 去旅行' },
      { en: 'supermarket', phonetic: '/ˈsuːpəmɑːkɪt/', cn: '超市', tips: 'super 超级 + market 市场' },
      { en: 'evening', phonetic: '/ˈiːvnɪŋ/', cn: '傍晚', tips: 'in the evening 在傍晚' },
      { en: 'tonight', phonetic: '/təˈnaɪt/', cn: '今晚', tips: 'to + night = 今晚' },
      { en: 'tomorrow', phonetic: '/təˈmɒrəʊ/', cn: '明天', tips: 'see you tomorrow 明天见' },
      { en: 'dictionary', phonetic: '/ˈdɪkʃənri/', cn: '字典', tips: 'dic-tion-a-ry 四个音节' },
      { en: 'comic book', phonetic: '/ˈkɒmɪk bʊk/', cn: '漫画书', tips: 'comic 连环画 + book 书' },
      { en: 'word book', phonetic: '/wɜːd bʊk/', cn: '单词书', tips: 'word 单词 + book 书' }
    ],
    sentences: [
      { en: "What are you going to do tomorrow?", cn: "你明天打算做什么？", chunks: [
        { en: "What are you going to do", cn: "你打算做什么" },
        { en: "tomorrow", cn: "明天" }
      ]},
      { en: "I'm going to have an art lesson.", cn: "我打算上一节美术课。", chunks: [
        { en: "I'm going to", cn: "我打算" },
        { en: "have an art lesson", cn: "上一节美术课" }
      ]},
      { en: "We're going to draw some pictures in Renmin Park.", cn: "我们打算去人民公园画画。", chunks: [
        { en: "We're going to", cn: "我们打算" },
        { en: "draw some pictures", cn: "画一些画" },
        { en: "in Renmin Park", cn: "在人民公园" }
      ]},
      { en: "Have a good time!", cn: "玩得开心！", chunks: [
        { en: "Have a good time", cn: "玩得开心" }
      ]}
    ]
  },
  {
    id: 'u4',
    title: 'Unit 4',
    subtitle: 'I have a pen pal',
    icon: '✉️',
    theme: '#F5A66E',
    words: [
      { en: 'pen pal', phonetic: '/pen pæl/', cn: '笔友', tips: 'pen 笔 + pal 朋友' },
      { en: 'hobby', phonetic: '/ˈhɒbi/', cn: '爱好', tips: '复数是 hobbies，y 变 i 加 es' },
      { en: 'jasmine', phonetic: '/ˈdʒæzmɪn/', cn: '茉莉花', tips: '一种花的名字' },
      { en: 'idea', phonetic: '/aɪˈdɪə/', cn: '想法', tips: 'Good idea! 好主意！' },
      { en: 'amazing', phonetic: '/əˈmeɪzɪŋ/', cn: '令人惊奇的', tips: 'amaze 使惊奇 + ing' },
      { en: 'shall', phonetic: '/ʃæl/', cn: '将要', tips: 'Shall we...? 我们...好吗？' },
      { en: 'goal', phonetic: '/ɡəʊl/', cn: '目标', tips: '也可指足球的球门' },
      { en: 'join', phonetic: '/dʒɔɪn/', cn: '加入', tips: 'join us 加入我们' },
      { en: 'club', phonetic: '/klʌb/', cn: '俱乐部', tips: 'English club 英语俱乐部' },
      { en: 'share', phonetic: '/ʃeə(r)/', cn: '分享', tips: 'share with... 和某人分享' }
    ],
    sentences: [
      { en: "What are your hobbies?", cn: "你的爱好是什么？", chunks: [
        { en: "What are", cn: "什么是" },
        { en: "your hobbies", cn: "你的爱好" }
      ]},
      { en: "I like reading stories.", cn: "我喜欢读故事。", chunks: [
        { en: "I like", cn: "我喜欢" },
        { en: "reading stories", cn: "读故事" }
      ]},
      { en: "Does he live in Sydney?", cn: "他住在悉尼吗？", chunks: [
        { en: "Does he live", cn: "他住" },
        { en: "in Sydney", cn: "在悉尼" }
      ]},
      { en: "No, he doesn't.", cn: "不，他不是。", chunks: [
        { en: "No, he doesn't", cn: "不，他不是" }
      ]}
    ]
  },
  {
    id: 'u5',
    title: 'Unit 5',
    subtitle: 'What does he do?',
    icon: '👨‍⚕️',
    theme: '#A78BFA',
    words: [
      { en: 'factory', phonetic: '/ˈfæktri/', cn: '工厂', tips: 'factory worker 工厂工人' },
      { en: 'worker', phonetic: '/ˈwɜːkə(r)/', cn: '工人', tips: 'work 工作 + er = 工人' },
      { en: 'postman', phonetic: '/ˈpəʊstmən/', cn: '邮递员', tips: 'post 邮件 + man 人' },
      { en: 'businessman', phonetic: '/ˈbɪznəsmæn/', cn: '商人', tips: 'business 商业 + man 人' },
      { en: 'police officer', phonetic: '/pəˈliːs ˈɒfɪsə(r)/', cn: '警察', tips: 'police 警察 + officer 官员' },
      { en: 'fisherman', phonetic: '/ˈfɪʃəmən/', cn: '渔民', tips: 'fish 鱼 + er + man' },
      { en: 'scientist', phonetic: '/ˈsaɪəntɪst/', cn: '科学家', tips: 'science 科学 + ist' },
      { en: 'pilot', phonetic: '/ˈpaɪlət/', cn: '飞行员', tips: '开飞机的人' },
      { en: 'coach', phonetic: '/kəʊtʃ/', cn: '教练', tips: '也可指长途巴士' },
      { en: 'reporter', phonetic: '/rɪˈpɔːtə(r)/', cn: '记者', tips: 'report 报道 + er' }
    ],
    sentences: [
      { en: "What does he do?", cn: "他是做什么的？", chunks: [
        { en: "What does he do", cn: "他是做什么的" }
      ]},
      { en: "He's a businessman.", cn: "他是一个商人。", chunks: [
        { en: "He's", cn: "他是一个" },
        { en: "a businessman", cn: "商人" }
      ]},
      { en: "Where does he work?", cn: "他在哪里工作？", chunks: [
        { en: "Where does he work", cn: "他在哪里工作" }
      ]},
      { en: "He works at sea.", cn: "他在海上工作。", chunks: [
        { en: "He works", cn: "他工作" },
        { en: "at sea", cn: "在海上" }
      ]}
    ]
  },
  {
    id: 'u6',
    title: 'Unit 6',
    subtitle: 'How do you feel?',
    icon: '😊',
    theme: '#F472B6',
    words: [
      { en: 'angry', phonetic: '/ˈæŋɡri/', cn: '生气的', tips: 'be angry with... 对某人生气' },
      { en: 'afraid', phonetic: '/əˈfreɪd/', cn: '害怕的', tips: 'be afraid of... 害怕某物' },
      { en: 'sad', phonetic: '/sæd/', cn: '难过的', tips: '反义词是 happy' },
      { en: 'worried', phonetic: '/ˈwʌrid/', cn: '担心的', tips: 'worry 担心 + ied' },
      { en: 'happy', phonetic: '/ˈhæpi/', cn: '开心的', tips: '反义词是 sad' },
      { en: 'ill', phonetic: '/ɪl/', cn: '生病的', tips: '同义词是 sick' },
      { en: 'wrong', phonetic: '/rɒŋ/', cn: '有毛病的', tips: '反义词是 right' },
      { en: 'wear', phonetic: '/weə(r)/', cn: '穿着', tips: 'wear warm clothes 穿暖和的衣服' },
      { en: 'deep', phonetic: '/diːp/', cn: '深的', tips: 'take a deep breath 深呼吸' },
      { en: 'breath', phonetic: '/breθ/', cn: '呼吸', tips: 'take a deep breath 深呼吸' }
    ],
    sentences: [
      { en: "How do you feel?", cn: "你感觉怎么样？", chunks: [
        { en: "How do you feel", cn: "你感觉怎么样" }
      ]},
      { en: "I feel happy.", cn: "我感到开心。", chunks: [
        { en: "I feel", cn: "我感到" },
        { en: "happy", cn: "开心" }
      ]},
      { en: "You should see a doctor.", cn: "你应该去看医生。", chunks: [
        { en: "You should", cn: "你应该" },
        { en: "see a doctor", cn: "看医生" }
      ]},
      { en: "Don't be sad.", cn: "别难过。", chunks: [
        { en: "Don't be", cn: "不要" },
        { en: "sad", cn: "难过" }
      ]}
    ]
  }
];

module.exports = { UNITS };
