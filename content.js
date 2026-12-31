/* =========================================================
   我们的 2026 · 内容配置（唯一需要你改的文件）
   ---------------------------------------------------------
   1. 写成 {{像这样}} 的都是占位，页面上会显示成虚线高亮；换成真实内容后高亮自动消失。
   2. 照片已全部接好（photos_web/），每个时间点都用了对应文件夹里的全部照片。
   3. 带 video 字段的是实况照片（点开大图自动播放，原声保留）；删掉 video 就变回普通照片。
   4. 章节结构：序章 → 01 一些特殊日子 → 02 艺术细菌 → 03 逃离北京 → 04 幸福日常
              → 05 照片墙 → 06 信 → 07 我们的 2027 → 结尾
   5. 彩蛋「事故档案」：结尾页脚连点 3 次解锁，内容在文件最后的 accident 里。
   6. 首页入口：打开页面会先出现一张日历，要在日历上点亮「一切开始的那一天」才翻得开，
      那一天就是 code（四位：月+日，0417 = 4 月 17 日）。内容在下面的 lock 里；
      code 留空或不是四位数字 = 不显示这一页。
   7. 信封：内容在 letter 的 to / from / seal / tip / back 里；
      信纸正文在 letter.body（一行一段，想分几段就写几行），greeting 是称呼，ps 是附言。
   8. 声音：背景音乐和音效都是代码合成的（audio.js），不需要音频文件；
      meta.sound 改成 false 可整体静音；meta.bgm 填音频路径则改播你的歌。
   9. 封面天数：**相遇从 meta.meetDate（04.17）算，在一起从 meta.startDate（05.13）算**，
      两个数各自累计（都按「过了多少天」算，所以 08.21 是第 100 天、11.29 是第 200 天）。
      留空 meetDate 就只显示在一起的天数。
  10. 名字：两人**并列出现**时，我写成 meta.myNamePair（睿睿），和你对称；
      单独出现时用 meta.myName（睿）。页脚、愿望单、信封这些并列的地方都走 myNamePair。
   ========================================================= */

window.CONTENT = {
  "meta": {
    "gfName": "雪雪",
    "myName": "睿",
    "myNamePair": "睿睿",
    "startDate": "2026-05-13",
    "meetDate": "2026-04-17",
    "years": "1",
    "bgm": "",
    "sound": true
  },
  "lock": {
    "code": "0417",
    "title": "序",
    "line": "点亮一切开始的那一天",
    "hint": "",
    "wrong": "不是这一天～",
    "nudgeAfter": 5,
    "unlocked": "2026.04.17",
    "unlockedNote": "一眼万年"
  },
  "cover": {
    "title": "我们的 2026",
    "sub": "雪雪 & 睿睿 · 第 1 年",
    "quote": "这一年最好的一件事，是遇见了你。",
    "dateRange": "2026.04.17 — 2026.12.31",
    "button": "开启回忆"
  },
  "quotes": {
    "ch1": "那些日子，总也忘不了",
    "ch2": "流行、嘻哈、古典、美术，艺术细菌大爆发！",
    "ch3": "每一次出逃，都是为了和你多待一会儿",
    "ch4": "和你的每一天都有惊喜和快乐",
    "ch5": "网盘里更多~",
    "ch6": "这次没手写，但保证是手敲的 😜",
    "ch7": "还有好多想要一起做的事"
  },
  "stats": {
    "trips": "8",
    "meals": "数不清",
    "photos": "内存告急",
    "photosLabel": "的照片"
  },
  "timeline": [
    {
      "month": 4,
      "date": "04.17",
      "title": "第一次见面",
      "target": "ev-0417"
    },
    {
      "month": 4,
      "date": "04.18",
      "title": "第一次约会 · 第一次给你拍照",
      "target": "ev-0418a"
    },
    {
      "month": 4,
      "date": "04.18",
      "title": "第一次约会 · 第一次一起吃饭",
      "target": "ev-0418b"
    },
    {
      "month": 5,
      "date": "05.13",
      "title": "第一次牵手",
      "target": "ev-0513"
    },
    {
      "month": 5,
      "date": "05.17",
      "title": "第一次合影",
      "target": "ev-0517"
    },
    {
      "month": 5,
      "date": "05.20",
      "title": "520",
      "target": "ev-0520"
    },
    {
      "month": 5,
      "date": "05.25",
      "title": "北野",
      "target": "ev-0525"
    },
    {
      "month": 6,
      "date": "06.12",
      "title": "蔡依林",
      "target": "ev-0612"
    },
    {
      "month": 6,
      "date": "06.13",
      "title": "马克西姆",
      "target": "ev-0613"
    },
    {
      "month": 7,
      "date": "07.03",
      "title": "毕业典礼",
      "target": "ev-0703"
    },
    {
      "month": 8,
      "date": "08.01",
      "title": "TizzyT",
      "target": "ev-0801a"
    },
    {
      "month": 8,
      "date": "08.01",
      "title": "看美术展",
      "target": "ev-0801b"
    },
    {
      "month": 8,
      "date": "08.14",
      "title": "山西忻州",
      "target": "ev-0814"
    },
    {
      "month": 8,
      "date": "08.15",
      "title": "七夕",
      "target": "ev-0815"
    },
    {
      "month": 8,
      "date": "08.21",
      "title": "100 天纪念日",
      "target": "ev-0821"
    },
    {
      "month": 9,
      "date": "09.13",
      "title": "廊坊戏剧幻城",
      "target": "ev-0913"
    },
    {
      "month": 9,
      "date": "09.19",
      "title": "驻马店 · 朋友的婚礼",
      "target": "ev-0919"
    },
    {
      "month": 10,
      "date": "10.01",
      "title": "太湖湾音乐节",
      "target": "ev-1001"
    },
    {
      "month": 10,
      "date": "10.01",
      "title": "常州 + 芜湖",
      "target": "ev-1001b"
    },
    {
      "month": 10,
      "date": "10.11",
      "title": "廊坊 · 朋友的婚礼",
      "target": "ev-1011"
    },
    {
      "month": 10,
      "date": "10.24",
      "title": "环球影城 + 城市图书馆",
      "target": "ev-1024"
    },
    {
      "month": 11,
      "date": "11.14",
      "title": "雪雪的生日 · 农历十月初六",
      "target": "ev-1114"
    },
    {
      "month": 11,
      "date": "11.29",
      "title": "200 天纪念日",
      "target": "ev-1129"
    },
    {
      "month": 12,
      "date": "12.20",
      "title": "定亲饭",
      "target": "ev-1220"
    },
    {
      "month": 12,
      "date": "12.25",
      "title": "阿那亚",
      "target": "ev-1225"
    }
  ],
  "specialDays": [
    {
      "id": "ev-0417",
      "date": "2026.04.17",
      "title": "第一次见面",
      "desc": "真是个美好的春日",
      "photos": [
        "photos_web/p20260417_01.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0418a",
      "date": "2026.04.18",
      "title": "第一次约会 · 第一次给你拍照",
      "desc": "咋拍咋好看",
      "photos": [
        "photos_web/p20260418_02.webp",
        "photos_web/p20260418_03.webp",
        "photos_web/p20260418_04.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0418b",
      "date": "2026.04.18",
      "title": "第一次约会 · 第一次一起吃饭",
      "desc": "蓝色港湾，正缘！",
      "photos": [
        {
          "src": "photos_web/p20260418_01.webp",
          "video": "photos_web/p20260418_01.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-0513",
      "date": "2026.05.13",
      "title": "第一次牵手",
      "desc": "不敢相信，这是真的",
      "photos": [
        "photos_web/p20260513_01.webp",
        "photos_web/p20260513_02.webp",
        "photos_web/p20260513_03.webp"
      ],
      "big": true
    },
    {
      "id": "ev-0517",
      "date": "2026.05.17",
      "title": "第一次合影",
      "desc": "也是迟来的第一束花",
      "photos": [
        "photos_web/p20260517_01.webp",
        "photos_web/p20260517_02.webp",
        {
          "src": "photos_web/p20260517_03.webp",
          "video": "photos_web/p20260517_03.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-0520",
      "date": "2026.05.20",
      "title": "520",
      "desc": "我爱你",
      "photos": [
        {
          "src": "photos_web/p20260520_01.webp",
          "video": "photos_web/p20260520_01.mp4"
        },
        {
          "src": "photos_web/p20260520_02.webp",
          "video": "photos_web/p20260520_02.mp4"
        },
        "photos_web/p20260520_03.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0703",
      "date": "2026.07.03",
      "title": "毕业典礼",
      "desc": "你在身边，胸有成竹",
      "photos": [
        "photos_web/p20260703_01.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0815",
      "date": "2026.08.15",
      "title": "七夕",
      "desc": "我想要陪在你的周围",
      "photos": [
        {
          "src": "photos_web/p20260815_01.webp",
          "video": "photos_web/p20260815_01.mp4"
        },
        "photos_web/p20260815_02.webp",
        "photos_web/p20260815_03.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0821",
      "date": "2026.08.21",
      "title": "100 天纪念日",
      "desc": "跟你爱到100岁~",
      "audio": "music/100.mp3",
      "audioTitle": "TizzyT《100》",
      "lyric": "我想要陪在你的周围，跟你爱到100岁",
      "photos": [
        "photos_web/p20260821_01.webp",
        "photos_web/p20260821_02.webp"
      ],
      "big": false
    },
    {
      "id": "ev-1114",
      "date": "2026.11.14",
      "title": "雪雪的生日 · 农历十月初六",
      "desc": "生日快乐，我的女孩",
      "photos": [
        {
          "src": "photos_web/p20261114_01.webp",
          "video": "photos_web/p20261114_01.mp4"
        },
        "photos_web/p20261114_02.webp",
        "photos_web/p20261114_03.webp",
        "photos_web/p20261114_04.webp",
        "photos_web/p20261114_05.webp",
        "photos_web/p20261114_06.webp"
      ],
      "big": true
    },
    {
      "id": "ev-1129",
      "date": "2026.11.29",
      "title": "200 天纪念日",
      "desc": "从此有帽子戴了",
      "photos": [
        {
          "src": "photos_web/p20261129_01.webp",
          "video": "photos_web/p20261129_01.mp4"
        },
        "photos_web/p20261129_02.webp"
      ],
      "big": false
    },
    {
      "id": "ev-1220",
      "date": "2026.12.20",
      "title": "定亲饭",
      "desc": "两家人，一张桌，我们",
      "photos": [
        "photos_web/p20261220_01.webp",
        "photos_web/p20261220_02.webp",
        "photos_web/p20261220_03.webp"
      ],
      "big": true
    }
  ],
  "art": [
    {
      "id": "ev-0612",
      "date": "2026.06.12",
      "title": "蔡依林",
      "desc": "雪雪的妆造很哇塞",
      "photos": [
        "photos_web/p20260612_01.webp",
        "photos_web/p20260612_02.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0613",
      "date": "2026.06.13",
      "title": "马克西姆",
      "desc": "不明觉厉",
      "photos": [
        "photos_web/p20260613_01.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0801a",
      "date": "2026.08.01",
      "title": "TizzyT",
      "desc": "小问题~",
      "photos": [
        {
          "src": "photos_web/p20260801_01.webp",
          "video": "photos_web/p20260801_01.mp4"
        },
        {
          "src": "photos_web/p20260801_02.webp",
          "video": "photos_web/p20260801_02.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-0801b",
      "date": "2026.08.01",
      "title": "看美术展",
      "desc": "假装看得懂",
      "photos": [
        {
          "src": "photos_web/p20260801_03.webp",
          "video": "photos_web/p20260801_03.mp4"
        },
        "photos_web/p20260801_04.webp"
      ],
      "big": false
    },
    {
      "id": "ev-1001",
      "date": "2026.10.01",
      "title": "太湖湾音乐节",
      "desc": "可是雪~",
      "photos": [
        {
          "src": "photos_web/p20261001_01.webp",
          "video": "photos_web/p20261001_01.mp4"
        },
        {
          "src": "photos_web/p20261001_02.webp",
          "video": "photos_web/p20261001_02.mp4"
        },
        "photos_web/p20261001_03.webp"
      ],
      "big": false
    }
  ],
  "trips": [
    {
      "id": "ev-0525",
      "date": "2026.05.25",
      "title": "北野",
      "desc": "自驾区真不戳",
      "photos": [
        "photos_web/p20260525_01.webp",
        "photos_web/p20260525_02.webp",
        "photos_web/p20260525_03.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0814",
      "date": "2026.08.14 - 08.16",
      "title": "山西忻州",
      "desc": "古城、铁花、温泉、雄关",
      "photos": [
        {
          "src": "photos_web/p20260814_01.webp",
          "video": "photos_web/p20260814_01.mp4"
        },
        {
          "src": "photos_web/p20260814_02.webp",
          "video": "photos_web/p20260814_02.mp4"
        },
        {
          "src": "photos_web/p20260814_03.webp",
          "video": "photos_web/p20260814_03.mp4"
        },
        {
          "src": "photos_web/p20260814_04.webp",
          "video": "photos_web/p20260814_04.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-0913",
      "date": "2026.09.13",
      "title": "廊坊戏剧幻城",
      "desc": "可惜没咋拍照",
      "photos": [
        {
          "src": "photos_web/p20260913_01.webp",
          "video": "photos_web/p20260913_01.mp4"
        },
        {
          "src": "photos_web/p20260913_02.webp",
          "video": "photos_web/p20260913_02.mp4"
        },
        "photos_web/p20260913_03.webp"
      ],
      "big": false
    },
    {
      "id": "ev-0919",
      "date": "2026.09.19",
      "title": "驻马店 · 朋友的婚礼",
      "desc": "有点远，但值得",
      "photos": [
        {
          "src": "photos_web/p20260919_01.webp",
          "video": "photos_web/p20260919_01.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-1001b",
      "date": "2026.10.01 - 10.04",
      "title": "常州 + 芜湖",
      "desc": "旅游+探亲，啥都不耽误",
      "photos": [
        "photos_web/p20261001_04.webp",
        "photos_web/p20261001_05.webp",
        "photos_web/p20261001_06.webp",
        "photos_web/p20261001_07.webp"
      ],
      "big": false
    },
    {
      "id": "ev-1011",
      "date": "2026.10.11",
      "title": "廊坊 · 朋友的婚礼",
      "desc": "打入内部，认真学习",
      "photos": [
        "photos_web/p20261011_01.webp",
        "photos_web/p20261011_02.webp",
        "photos_web/p20261011_03.webp"
      ],
      "big": false
    },
    {
      "id": "ev-1024",
      "date": "2026.10.24 - 10.25",
      "title": "环球影城 + 城市图书馆",
      "desc": "劳逸结合",
      "photos": [
        "photos_web/p20261024_01.webp",
        "photos_web/p20261024_02.webp",
        {
          "src": "photos_web/p20261024_03.webp",
          "video": "photos_web/p20261024_03.mp4"
        }
      ],
      "big": false
    },
    {
      "id": "ev-1225",
      "date": "2026.12.25 - 12.27",
      "title": "阿那亚",
      "desc": "冷，并快乐着。",
      "photos": [
        {
          "src": "photos_web/p20261225_01.webp",
          "video": "photos_web/p20261225_01.mp4"
        },
        {
          "src": "photos_web/p20261225_02.webp",
          "video": "photos_web/p20261225_02.mp4"
        }
      ],
      "big": true
    }
  ],
  "daily": [
    {
      "text": "",
      "photo": "photos_web/p20260524_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20260605_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261007_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261007_02.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261007_03.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261025_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261206_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261213_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261216_01.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261227_02.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261227_03.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261227_04.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261227_05.webp"
    },
    {
      "text": "",
      "photo": "photos_web/p20261227_06.webp"
    }
  ],
  "wall": [
    {
      "src": "photos_web/p20260417_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.04.17",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260418_01.webp",
      "video": "photos_web/p20260418_01.mp4",
      "caption": "",
      "date": "2026.04.18",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260418_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.04.18",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260418_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.04.18",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260418_04.webp",
      "video": "",
      "caption": "",
      "date": "2026.04.18",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260513_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.13",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260513_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.13",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260513_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.13",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260517_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.17",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260517_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.17",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260517_03.webp",
      "video": "photos_web/p20260517_03.mp4",
      "caption": "",
      "date": "2026.05.17",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260520_01.webp",
      "video": "photos_web/p20260520_01.mp4",
      "caption": "",
      "date": "2026.05.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260520_02.webp",
      "video": "photos_web/p20260520_02.mp4",
      "caption": "",
      "date": "2026.05.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260520_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260524_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.24",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20260525_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.25",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260525_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.25",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260525_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.05.25",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260605_01.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20260612_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.06.12",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260612_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.06.12",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260613_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.06.13",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260703_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.07.03",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260801_01.webp",
      "video": "photos_web/p20260801_01.mp4",
      "caption": "",
      "date": "2026.08.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260801_02.webp",
      "video": "photos_web/p20260801_02.mp4",
      "caption": "",
      "date": "2026.08.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260801_03.webp",
      "video": "photos_web/p20260801_03.mp4",
      "caption": "",
      "date": "2026.08.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260801_04.webp",
      "video": "",
      "caption": "",
      "date": "2026.08.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20260814_01.webp",
      "video": "photos_web/p20260814_01.mp4",
      "caption": "",
      "date": "2026.08.14",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260814_02.webp",
      "video": "photos_web/p20260814_02.mp4",
      "caption": "",
      "date": "2026.08.14",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260814_03.webp",
      "video": "photos_web/p20260814_03.mp4",
      "caption": "",
      "date": "2026.08.14",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260814_04.webp",
      "video": "photos_web/p20260814_04.mp4",
      "caption": "",
      "date": "2026.08.14",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260815_01.webp",
      "video": "photos_web/p20260815_01.mp4",
      "caption": "",
      "date": "2026.08.15",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260815_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.08.15",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260815_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.08.15",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260821_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.08.21",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260821_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.08.21",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20260913_01.webp",
      "video": "photos_web/p20260913_01.mp4",
      "caption": "",
      "date": "2026.09.13",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260913_02.webp",
      "video": "photos_web/p20260913_02.mp4",
      "caption": "",
      "date": "2026.09.13",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260913_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.09.13",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20260919_01.webp",
      "video": "photos_web/p20260919_01.mp4",
      "caption": "",
      "date": "2026.09.19",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261001_01.webp",
      "video": "photos_web/p20261001_01.mp4",
      "caption": "",
      "date": "2026.10.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20261001_02.webp",
      "video": "photos_web/p20261001_02.mp4",
      "caption": "",
      "date": "2026.10.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20261001_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.01",
      "tag": "艺术细菌"
    },
    {
      "src": "photos_web/p20261001_04.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.01",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261001_05.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.01",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261001_06.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.01",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261001_07.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.01",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261007_01.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261007_02.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261007_03.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261011_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.11",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261011_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.11",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261011_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.11",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261024_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.24",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261024_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.24",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261024_03.webp",
      "video": "photos_web/p20261024_03.mp4",
      "caption": "",
      "date": "2026.10.24",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261025_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.10.25",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261114_01.webp",
      "video": "photos_web/p20261114_01.mp4",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261114_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261114_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261114_04.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261114_05.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261114_06.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.14",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261129_01.webp",
      "video": "photos_web/p20261129_01.mp4",
      "caption": "",
      "date": "2026.11.29",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261129_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.11.29",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261206_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.12.06",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261213_01.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261216_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.12.16",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261220_01.webp",
      "video": "",
      "caption": "",
      "date": "2026.12.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261220_02.webp",
      "video": "",
      "caption": "",
      "date": "2026.12.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261220_03.webp",
      "video": "",
      "caption": "",
      "date": "2026.12.20",
      "tag": "一些特殊日子"
    },
    {
      "src": "photos_web/p20261225_01.webp",
      "video": "photos_web/p20261225_01.mp4",
      "caption": "",
      "date": "2026.12.26",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261225_02.webp",
      "video": "photos_web/p20261225_02.mp4",
      "caption": "",
      "date": "2026.12.25",
      "tag": "逃离北京"
    },
    {
      "src": "photos_web/p20261227_02.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261227_03.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261227_04.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261227_05.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    },
    {
      "src": "photos_web/p20261227_06.webp",
      "video": "",
      "caption": "",
      "date": "",
      "tag": "幸福日常"
    }
  ],
  "compare": {
    "first": {
      "src": "photos_web/p20260517_01.webp",
      "video": "",
      "caption": "花店",
      "date": "2026.05.17"
    },
    "latest": {
      "src": "photos_web/p20261225_01.webp",
      "video": "photos_web/p20261225_01.mp4",
      "caption": "海边",
      "date": "2026.12.26"
    },
    "note": "你一直在身边"
  },
  "letter": {
    "to": "雪雪",
    "from": "睿睿",
    "seal": "2026",
    "tip": "轻点火漆，拆开这封信",
    "back": "把信放回信封",
    "greeting": "雪雪，",
    "body": [
      "新年快乐，不知不觉，已经和你一起走过了2026。",
      "这一年也许是我生命中最为特殊的一年，我的身边有了你，从此单调的生活开始充满色彩、世界的边界开始不断拓展。",
      "世界好大，好精彩，有你在身边，真好。",
      "这一年我有好多事情做的不够好，有时粗心大意惹得你着急，有时直男思维惹得你生气，还止不住的长胖惹得你嫌弃😭。",
      "但请孟老师相信，我一定会不断让自己变得更好，好好学习，继续努力、改正缺点、天天向上，为我们未来的美好生活添砖加瓦💪",
      "虽然2027的第一天没能陪在你身边，但~~第二天大概是可以的~~（划掉），但我们还有之后的每一天😁想想还是很幸福呢。",
      "2027，继续牵着你的手，和你一起，去看更大的世界，去见更美好的未来🌈。"
    ],
    "sign": "睿睿 · 2026.12.31",
    "ps": "（AI率0%哦）"
  },
  "wishes": [
    { "icon": "🎿", "text": "一起滑雪" },
    { "icon": "🚗", "text": "整一辆车" },
    { "icon": "🏠", "text": "搬到一起" },
    { "icon": "🏃", "text": "要一起多运动" },
    { "icon": "⚖️", "text": "要减肥10斤" },
    { "icon": "🧐", "text": "要更细心" },
    { "icon": "🌙", "text": "要早睡早起" },
    { "icon": "💖", "text": "要更爱雪雪" }
  ],
  "wishesSelf": {
    "icon": "✍️",
    "placeholder": "这一行留给你，写一个你的愿望",
    "placeholderMore": "再写一条…"
  },
  "ending": {
    "title": "2027，接着一起走",
    "sub": "新年快乐，雪雪",
    "egg": "你是我最亮的星"
  },
  "accident": {
    "hint": "✦ 页脚藏了一份卷宗",
    "taps": 3,
    "tapHint": "再点 {n} 次，卷宗就出来了",
    "no": "档案编号 · 2026 · 内部",
    "title": "事故档案",
    "subtitle": "以下内容仅供内部传阅，阅后请勿外传（外传也没人看）",
    "cases": [
      {
        "no": "案件 No.01",
        "date": "2026.08.16",
        "title": "急刹被追尾",
        "photos": [
          "photos_web/p20261227_01.webp"
        ]
      },
      {
        "no": "案件 No.02",
        "date": "2026.10.04",
        "title": "地库剐蹭",
        "photos": [
          "photos_web/p20261004_01.webp"
        ]
      }
    ],
    "promise": {
      "title": "保 证 书",
      "text": "本人 睿睿 郑重承诺：吃一堑长一智，认真开车，远离事故。",
      "signer": "保证人：睿睿",
      "supervisor": "雪雪"
    },
    "stamp": "绝不再犯",
    "stampButton": "盖章存档",
    "stampDone": "已存档 · 绝不再犯（大概）",
    "closing": "结论：事故 2 起，经验 +2，钱包 −2。"
  }
};
