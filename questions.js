/* Generated from amc8-web origin/main src/data (Monster Challenge sections). Do not edit by hand. */
window.ARENA_SECTIONS = [
 {
  "id": "1.1",
  "title": {
   "en": "Order of Operations & Clever Computation",
   "zh": "运算顺序与巧算"
  },
  "problems": [
   {
    "id": "2010Q1",
    "name": {
     "en": "Acorn",
     "zh": "橡果"
    },
    "title": {
     "en": "Combine three groups",
     "zh": "合计三个班的人数"
    },
    "stem": {
     "en": "At Euclid Middle School the mathematics teachers are Miss Germain, Mr. Newton, and Mrs. Young. There are 11 students in Miss Germain’s class, 8 students in Mr. Newton’s class, and 9 students in Mrs. Young’s class taking the AMC 8 Contest this year. How many mathematics students at Euclid Middle School are taking the contest?",
     "zh": "Euclid 中学的数学老师是 Germain 老师、Newton 老师和 Young 老师。今年三个班分别有 11 人、8 人和 9 人参加 AMC 8 竞赛。这所学校一共有多少名学生参赛？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan counts everyone taking the contest?",
       "zh": "怎样数出所有参赛学生？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Add the three class counts",
         "zh": "把三个班的参赛人数相加"
        }
       },
       "B": {
        "text": {
         "en": "Use only the largest class count",
         "zh": "只用人数最多的班的人数"
        },
        "hint": {
         "en": "The two other classes also have students taking the contest.",
         "zh": "另外两个班也有学生参赛。"
        }
       },
       "C": {
        "text": {
         "en": "Treat the three classes as the same size",
         "zh": "把三个班的参赛人数当成一样多"
        },
        "hint": {
         "en": "Use 11, 8, and 9 as given. The three counts are different.",
         "zh": "按题目给出的 11、8、9 计算，三个数各不相同。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Add 11 + 8 + 9. A useful pair is 11 and 9.",
       "zh": "计算 11 + 8 + 9。可以先加 11 和 9。"
      }
     },
     {
      "prompt": {
       "en": "What is 11 + 9?",
       "zh": "11 + 9 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "19",
         "zh": "19"
        },
        "hint": {
         "en": "19 comes from adding 11 and 8. This pair uses 9.",
         "zh": "11 加 8 得 19。这一组加的是 9。"
        }
       },
       "B": {
        "text": {
         "en": "21",
         "zh": "21"
        },
        "hint": {
         "en": "Take 1 from 11 and add it to 9 to make two tens.",
         "zh": "从 11 中挪 1 给 9，正好得到两个 10。"
        }
       },
       "C": {
        "text": {
         "en": "20",
         "zh": "20"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "11 + 9 = 20",
       "zh": "11 + 9 = 20"
      }
     },
     {
      "prompt": {
       "en": "The two classes have 20 students altogether. Add the remaining 8. What is the total?",
       "zh": "两个班一共有 20 人，再加上另一个班的 8 人，总人数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "20 students",
         "zh": "20 人"
        },
        "hint": {
         "en": "20 covers two classes. Include the 8 students from Mr. Newton’s class.",
         "zh": "20 只包括两个班。还要加上 Newton 老师班里的 8 人。"
        }
       },
       "B": {
        "text": {
         "en": "28 students",
         "zh": "28 人"
        }
       },
       "C": {
        "text": {
         "en": "29 students",
         "zh": "29 人"
        },
        "hint": {
         "en": "The 9 students were already used to make 20. Add 8 this time.",
         "zh": "9 人已经算在 20 人里，这一步加 8。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "28 students are taking the contest.",
       "zh": "共有 28 人参赛。"
      }
     }
    ]
   },
   {
    "id": "2006Q2",
    "name": {
     "en": "Dot",
     "zh": "点点"
    },
    "title": {
     "en": "Apply the scoring rule",
     "zh": "按计分规则计算"
    },
    "stem": {
     "en": "On the AMC 8 contest Billy answers 13 questions correctly, answers 7 questions incorrectly and doesn’t answer the last 5. What is his score?\nIn this contest, a correct answer earns 1 point. A wrong answer or a blank earns 0 points.",
     "zh": "Billy 在 AMC 8 竞赛中答对了 13 题，答错了 7 题，最后 5 题没有作答。他得了多少分？\n本题采用 AMC 8 的计分规则。答对一题得 1 分，答错或不答得 0 分。"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan finds Billy’s score?",
       "zh": "怎样计算 Billy 的得分？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Count every question as one point",
         "zh": "每道题都记 1 分"
        },
        "hint": {
         "en": "Only a correct answer earns a point.",
         "zh": "只有答对的题才得分。"
        }
       },
       "B": {
        "text": {
         "en": "Find the points from each group of answers",
         "zh": "按计分规则算出每类题的得分"
        }
       },
       "C": {
        "text": {
         "en": "Subtract one point for each wrong answer",
         "zh": "每答错一题扣 1 分"
        },
        "hint": {
         "en": "A wrong answer earns zero points, so it contributes zero to the sum.",
         "zh": "答错一题得 0 分，所以错题对总分的贡献是 0。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Correct answers earn 1 point each. Wrong and blank answers earn 0.",
       "zh": "对题每题 1 分，错题和空题每题 0 分。"
      }
     },
     {
      "prompt": {
       "en": "How many points do the wrong answers and blanks earn altogether?",
       "zh": "错题和空题一共得了多少分？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0 points",
         "zh": "0 分"
        }
       },
       "B": {
        "text": {
         "en": "7 points",
         "zh": "7 分"
        },
        "hint": {
         "en": "There are 7 wrong answers, and each earns 0 points.",
         "zh": "有 7 道错题，每道得 0 分。"
        }
       },
       "C": {
        "text": {
         "en": "12 points",
         "zh": "12 分"
        },
        "hint": {
         "en": "12 counts all the wrong and blank questions. Multiply that count by 0 to get its points.",
         "zh": "12 是错题和空题的总数。这个题数乘 0 才是得分。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Wrong answers and blanks add 0 points.",
       "zh": "错题和空题一共得 0 分。"
      }
     },
     {
      "prompt": {
       "en": "Billy answered 13 questions correctly. What is his total score?",
       "zh": "Billy 答对了 13 道题。他的总分是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "6 points",
         "zh": "6 分"
        },
        "hint": {
         "en": "Keep all the points from correct answers. Each wrong answer adds zero points.",
         "zh": "对题的得分都保留，错题加 0 分。"
        }
       },
       "B": {
        "text": {
         "en": "26 points",
         "zh": "26 分"
        },
        "hint": {
         "en": "Multiply 13 by 1, the points per correct answer.",
         "zh": "用答对的 13 题乘以每题的 1 分。"
        }
       },
       "C": {
        "text": {
         "en": "13 points",
         "zh": "13 分"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Billy scored 13 points.",
       "zh": "Billy 得了 13 分。"
      }
     }
    ]
   },
   {
    "id": "2025Q2",
    "name": {
     "en": "Glyph",
     "zh": "符符"
    },
    "title": {
     "en": "Add the values of the symbols",
     "zh": "按符号查值，再相加"
    },
    "stem": {
     "en": "The key shows the ancient Egyptian hieroglyphs used for different numbers. For example, three arches and two strokes represent 32. What number is represented by the combination of hieroglyphs beneath the key?",
     "zh": "图中给出了古埃及数字象形符号与数值的对应关系。例如，三个拱形和两条竖线表示 32。图例下方的那组象形符号表示多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which rule gives the value even if a symbol type is missing?",
       "zh": "如果有的符号没有出现，哪条规则仍能正确求出总值？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Use the total number of symbols as the answer",
         "zh": "把符号个数直接当成答案"
        },
        "hint": {
         "en": "The example uses five symbols to give 32. The symbols have different values.",
         "zh": "例子用五个符号表示 32，所以每种符号有对应的数值。"
        }
       },
       "B": {
        "text": {
         "en": "Use the key to find each symbol’s value and add the values",
         "zh": "按图例查出每个符号的数值，再相加"
        }
       },
       "C": {
        "text": {
         "en": "Join the counts for symbols shown, skipping missing place values",
         "zh": "只把出现过的符号个数依次拼起来，跳过缺失的数位"
        },
        "hint": {
         "en": "Read each symbol’s value from the key. A missing symbol type still has a contribution of zero.",
         "zh": "要按图例找到每个符号对应的数值；没出现的那类符号贡献为 0。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Multiply each symbol’s value by its count, then add the contributions.",
       "zh": "每种符号的数值乘以个数，最后把各部分相加。"
      }
     },
     {
      "prompt": {
       "en": "What is the combined value of the finger and the coils in the target row?",
       "zh": "题目中弯指形和卷形的数值合计是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1,400",
         "zh": "1,400"
        },
        "hint": {
         "en": "Check the key. The bent finger and the lotus have different values.",
         "zh": "看图例。弯指形与莲花形表示的数值不同。"
        }
       },
       "B": {
        "text": {
         "en": "14,000",
         "zh": "14,000"
        },
        "hint": {
         "en": "A coil is worth 100. The 1,000 symbol is the lotus.",
         "zh": "每个卷形表示 100；莲花形才表示 1,000。"
        }
       },
       "C": {
        "text": {
         "en": "10,400",
         "zh": "10,400"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Finger and coils: 10,400.",
       "zh": "弯指形和卷形合计 10,400。"
      }
     },
     {
      "prompt": {
       "en": "What is the combined value of the arches and strokes in the target row?",
       "zh": "题目中拱形和竖线的数值合计是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "23",
         "zh": "23"
        }
       },
       "B": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "There are five symbols in these two groups. Each arch contributes 10 and each stroke contributes 1.",
         "zh": "这两组共有五个符号，但每个拱形表示 10，每条竖线表示 1。"
        }
       },
       "C": {
        "text": {
         "en": "32",
         "zh": "32"
        },
        "hint": {
         "en": "The worked example has three arches and two strokes. Recount the arches in the target row.",
         "zh": "例子中是三个拱形、两条竖线。请重新数题目中拱形的个数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Arches and strokes: 23.",
       "zh": "拱形和竖线合计 23。"
      }
     },
     {
      "prompt": {
       "en": "Add 10,400 and 23. What number do the symbols represent?",
       "zh": "把 10,400 和 23 相加。这组符号表示多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "14,023",
         "zh": "14,023"
        },
        "hint": {
         "en": "The coil contribution is 400, so it goes in the hundreds place.",
         "zh": "卷形合计为 400，所以 4 应在百位。"
        }
       },
       "B": {
        "text": {
         "en": "10,423",
         "zh": "10,423"
        }
       },
       "C": {
        "text": {
         "en": "14,230",
         "zh": "14,230"
        },
        "hint": {
         "en": "Keep the smaller subtotal as 23, with 2 tens and 3 ones.",
         "zh": "较小的一部分是 23，其中 2 在十位、3 在个位。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The number is 10,423.",
       "zh": "这组符号表示 10,423。"
      }
     }
    ],
    "figure": {
     "source": "game/2025-hieroglyphs.webp",
     "description": {
      "en": "Key: bird 100,000, bent finger 10,000, lotus 1,000, coil 100, arch 10, stroke 1. The target row shows finger, coil, coil, coil, coil, arch, arch, stroke, stroke, stroke.",
      "zh": "图例：鸟形为 100,000，弯指形为 10,000，莲花形为 1,000，卷形为 100，拱形为 10，竖线为 1。题目中的符号依次为弯指、卷、卷、卷、卷、拱、拱、竖线、竖线、竖线。"
     }
    }
   },
   {
    "id": "2005Q1",
    "name": {
     "en": "Sprout",
     "zh": "芽芽"
    },
    "title": {
     "en": "Undo an operation",
     "zh": "用逆运算还原原数"
    },
    "stem": {
     "en": "Connie multiplies a number by 2 and gets 60 as her answer. However, she should have divided the number by 2 to get the correct answer. What is the correct answer?",
     "zh": "Connie 把一个数乘以 2，得到 60。她本应该把这个数除以 2。正确的结果是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How should you use the mistaken result of 60?",
       "zh": "怎样处理误算得到的 60？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Halve 60 and stop",
         "zh": "把 60 除以 2 就结束"
        },
        "hint": {
         "en": "One division recovers the starting number. Next, divide the starting number by 2 as instructed.",
         "zh": "除一次可以找回原数。接下来按题意把原数除以 2。"
        }
       },
       "B": {
        "text": {
         "en": "Undo the mistake, then follow the instruction",
         "zh": "先撤销错误运算，再按题意计算"
        }
       },
       "C": {
        "text": {
         "en": "Double the mistaken result",
         "zh": "把错误的结果再乘以 2"
        },
        "hint": {
         "en": "What operation takes a doubled number back to its starting value?",
         "zh": "一个数已经乘以 2，要用什么运算才能找回原数？"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Undo the doubling, then halve the starting number.",
       "zh": "先还原原数，再把原数除以 2。"
      }
     },
     {
      "prompt": {
       "en": "What was the starting number?",
       "zh": "原数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "30",
         "zh": "30"
        }
       },
       "B": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "Check by doubling your choice. Does it give 60?",
         "zh": "把你选的数乘以 2，看看能不能得到 60。"
        }
       },
       "C": {
        "text": {
         "en": "120",
         "zh": "120"
        },
        "hint": {
         "en": "Undo doubling by dividing 60 by 2.",
         "zh": "要撤销乘以 2，就把 60 除以 2。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The starting number is 60 ÷ 2 = 30.",
       "zh": "原数是 60 ÷ 2 = 30。"
      }
     },
     {
      "prompt": {
       "en": "The starting number is 30. What result do you get when you divide it by 2 as instructed?",
       "zh": "原数是 30。按题意除以 2，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "7.5",
         "zh": "7.5"
        },
        "hint": {
         "en": "Apply the intended division just once to the starting number, 30.",
         "zh": "从原数 30 开始，按题意除以 2 一次。"
        }
       },
       "B": {
        "text": {
         "en": "30",
         "zh": "30"
        },
        "hint": {
         "en": "You have found the starting number. Now divide it by 2.",
         "zh": "你已经找到了原数。接下来把它除以 2。"
        }
       },
       "C": {
        "text": {
         "en": "15",
         "zh": "15"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The correct result is 30 ÷ 2 = 15.",
       "zh": "正确结果是 30 ÷ 2 = 15。"
      }
     }
    ]
   },
   {
    "id": "2008Q1",
    "name": {
     "en": "Pebble",
     "zh": "石仔"
    },
    "title": {
     "en": "Find both costs before subtracting",
     "zh": "先求两笔花费，再算剩余"
    },
    "stem": {
     "en": "Susan had $50 to spend at the carnival. She spent $12 on food and twice as much on rides. How many dollars did she have left to spend?",
     "zh": "Susan 有 50 美元可以在游乐会上花。她在食物上花了 12 美元，在游乐项目上花的钱是食物的两倍。她还剩多少美元？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan finds the amount left?",
       "zh": "哪种方法能求出剩下的钱？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Treat the two costs as equal",
         "zh": "把两笔花费看成相等"
        },
        "hint": {
         "en": "“Twice as much” tells you to double the food cost to find the ride cost.",
         "zh": "“两倍”表示用食物的花费乘以 2，就能求出游乐项目的花费。"
        }
       },
       "B": {
        "text": {
         "en": "Subtract only the ride cost from $50",
         "zh": "从 50 美元中只减去游乐费"
        },
        "hint": {
         "en": "There are two expenses. Where does the $12 for food fit into the plan?",
         "zh": "题目中有两笔花费。食物花的 12 美元也要放进计算里。"
        }
       },
       "C": {
        "text": {
         "en": "Find the ride cost, then subtract both costs",
         "zh": "先求游乐费，再扣掉两笔花费"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Double $12 to find the ride cost, then subtract both costs.",
       "zh": "先把 12 美元翻倍求游乐费，再扣除两笔花费。"
      }
     },
     {
      "prompt": {
       "en": "Food cost $12. The rides cost twice as much. How much did the rides cost?",
       "zh": "餐费是 12 美元，游乐费是餐费的两倍。游乐费是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "$24",
         "zh": "24 美元"
        }
       },
       "B": {
        "text": {
         "en": "$12",
         "zh": "12 美元"
        },
        "hint": {
         "en": "$12 is the food cost. Double it to find the ride cost.",
         "zh": "12 美元是食物的花费。把它乘以 2 就能求出游乐费。"
        }
       },
       "C": {
        "text": {
         "en": "$36",
         "zh": "36 美元"
        },
        "hint": {
         "en": "$36 includes food and rides. This step asks for just the rides.",
         "zh": "36 美元包含食物和游乐项目。这一步只问游乐费。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Food costs $12. Rides cost 2 × $12 = $24.",
       "zh": "食物花了 12 美元，游乐项目花了 12 × 2 = 24 美元。"
      }
     },
     {
      "prompt": {
       "en": "Susan spent $12 + $24 = $36. How much money does she have left?",
       "zh": "Susan 一共花了 12 + 24 = 36 美元。她还剩多少钱？"
      },
      "options": {
       "A": {
        "text": {
         "en": "$26",
         "zh": "26 美元"
        },
        "hint": {
         "en": "$50 − $24 accounts for the rides. Include the food cost too.",
         "zh": "50 − 24 已经扣除了游乐费，还要扣除食物的花费。"
        }
       },
       "B": {
        "text": {
         "en": "$14",
         "zh": "14 美元"
        }
       },
       "C": {
        "text": {
         "en": "$38",
         "zh": "38 美元"
        },
        "hint": {
         "en": "$50 − $12 accounts for the food. Include the ride cost too.",
         "zh": "50 − 12 已经扣除了食物的花费，还要扣除游乐费。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Susan has $50 − ($12 + $24) = $14 left.",
       "zh": "Susan 还剩 50 − (12 + 24) = 14 美元。"
      }
     }
    ]
   },
   {
    "id": "2023Q1",
    "name": {
     "en": "Orbit",
     "zh": "轨道"
    },
    "title": {
     "en": "Evaluate each group before subtracting",
     "zh": "先算两个括号，再相减"
    },
    "stem": {
     "en": "What is the value of (8 × 4 + 2) − (8 + 4 × 2)?",
     "zh": "(8 × 4 + 2) − (8 + 4 × 2) 的值是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan respects both parentheses and multiplication?",
       "zh": "怎样同时遵守括号和乘法的运算顺序？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Multiply inside each group, then evaluate the groups",
         "zh": "在每个括号内先乘后加"
        }
       },
       "B": {
        "text": {
         "en": "Add first inside each group",
         "zh": "每个括号内先加再乘"
        },
        "hint": {
         "en": "Parentheses separate the two groups. Inside each group, multiplication still comes before addition.",
         "zh": "括号把算式分成两组，每组内仍然先乘后加。"
        }
       },
       "C": {
        "text": {
         "en": "Subtract the two 8s first",
         "zh": "先把两个 8 相减"
        },
        "hint": {
         "en": "The outside minus sign subtracts the entire second group from the entire first group.",
         "zh": "括号外的减号表示第一个括号的值减去整个第二个括号的值。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The left group is 8 × 4 + 2. The right group is 8 + 4 × 2.",
       "zh": "左边算 8 × 4 + 2，右边算 8 + 4 × 2。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of the left group, 8 × 4 + 2?",
       "zh": "左边括号 8 × 4 + 2 的值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "48",
         "zh": "48"
        },
        "hint": {
         "en": "48 comes from 8 × (4 + 2). Here, multiply 8 × 4 before adding 2.",
         "zh": "48 来自 8 × (4 + 2)。这里先算 8 × 4，再加 2。"
        }
       },
       "B": {
        "text": {
         "en": "34",
         "zh": "34"
        }
       },
       "C": {
        "text": {
         "en": "32",
         "zh": "32"
        },
        "hint": {
         "en": "32 is the value of 8 × 4. Now add the 2.",
         "zh": "32 是 8 × 4 的值。接下来还要加 2。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The left group equals 34.",
       "zh": "左边括号的值是 34。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of the right group, 8 + 4 × 2?",
       "zh": "右边括号 8 + 4 × 2 的值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "24",
         "zh": "24"
        },
        "hint": {
         "en": "24 comes from (8 + 4) × 2. In this group, 4 × 2 comes first.",
         "zh": "24 来自 (8 + 4) × 2。这个括号里先算 4 × 2。"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "8 is the product 4 × 2. Include the other 8 as an addend.",
         "zh": "8 是 4 × 2 的积，再加上算式开头的 8。"
        }
       },
       "C": {
        "text": {
         "en": "16",
         "zh": "16"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The right group equals 16.",
       "zh": "右边括号的值是 16。"
      }
     },
     {
      "prompt": {
       "en": "What is the value after subtracting the right group from the left group?",
       "zh": "用左边括号的值减去右边括号的值，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "18",
         "zh": "18"
        }
       },
       "B": {
        "text": {
         "en": "−18",
         "zh": "−18"
        },
        "hint": {
         "en": "Start with the left group, 34, and subtract the right group, 16.",
         "zh": "从左边括号的 34 开始，减去右边括号的 16。"
        }
       },
       "C": {
        "text": {
         "en": "50",
         "zh": "50"
        },
        "hint": {
         "en": "The sign between the groups is subtraction.",
         "zh": "两个括号之间是减号。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "34 − 16 = 18",
       "zh": "34 − 16 = 18"
      }
     }
    ]
   },
   {
    "id": "2017Q1",
    "name": {
     "en": "Spark",
     "zh": "火花"
    },
    "title": {
     "en": "Evaluate before comparing",
     "zh": "先算出各式的值，再比较"
    },
    "stem": {
     "en": "Which of the following values is largest?\n(1) 2 + 0 + 1 + 7\n(2) 2 × 0 + 1 + 7\n(3) 2 + 0 × 1 + 7\n(4) 2 + 0 + 1 × 7\n(5) 2 × 0 × 1 × 7",
     "zh": "下列五个算式中，哪个值最大？\n(1) 2 + 0 + 1 + 7\n(2) 2 × 0 + 1 + 7\n(3) 2 + 0 × 1 + 7\n(4) 2 + 0 + 1 × 7\n(5) 2 × 0 × 1 × 7"
    },
    "steps": [
     {
      "prompt": {
       "en": "How should you evaluate these expressions before comparing?",
       "zh": "比较大小之前，应该怎样计算这些算式？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Add before multiplying",
         "zh": "先加后乘"
        },
        "hint": {
         "en": "With addition and multiplication together, evaluate each product first.",
         "zh": "算式中同时有加法和乘法时，先算乘法。"
        }
       },
       "B": {
        "text": {
         "en": "Ignore every 0 wherever it appears",
         "zh": "一律跳过算式中的 0"
        },
        "hint": {
         "en": "Adding zero keeps a number the same. Multiplying by zero changes the product to zero.",
         "zh": "加 0 时原数不变，乘 0 时积为 0。"
        }
       },
       "C": {
        "text": {
         "en": "Multiply before adding",
         "zh": "先乘后加"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Calculate products first. The all-product expression (5) is 0.",
       "zh": "先乘后加。第 (5) 个算式全是乘法，乘积为 0。"
      }
     },
     {
      "prompt": {
       "en": "What is expression (2), 2 × 0 + 1 + 7?",
       "zh": "第 (2) 个算式 2 × 0 + 1 + 7 的值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "8",
         "zh": "8"
        }
       },
       "B": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "The product 2 × 0 is zero. The + 1 + 7 is still outside that product.",
         "zh": "2 × 0 等于 0，乘积之外还要加 1 和 7。"
        }
       },
       "C": {
        "text": {
         "en": "10",
         "zh": "10"
        },
        "hint": {
         "en": "Here the 2 is a factor in 2 × 0. It does not remain as a separate addend.",
         "zh": "这里的 2 是 2 × 0 的因数，先与 0 相乘。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Expression (2) is 8. Expression (5) is 0.",
       "zh": "第 (2) 式等于 8，第 (5) 式等于 0。"
      }
     },
     {
      "prompt": {
       "en": "What happens when you evaluate expressions (3) and (4)?",
       "zh": "第 (3) 式和第 (4) 式算出来有什么关系？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(3) is larger",
         "zh": "第 (3) 式更大"
        },
        "hint": {
         "en": "In (4), start with 1 × 7 = 7, then add 2 and 0.",
         "zh": "第 (4) 式先算 1 × 7 = 7，再加 2 和 0。"
        }
       },
       "B": {
        "text": {
         "en": "Both equal 9",
         "zh": "两式都等于 9"
        }
       },
       "C": {
        "text": {
         "en": "(4) is larger",
         "zh": "第 (4) 式更大"
        },
        "hint": {
         "en": "In (3), 0 × 1 is zero, but the 2 and 7 are separate addends.",
         "zh": "第 (3) 式的 0 × 1 等于 0，另外还要加 2 和 7。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Expressions (3) and (4) both equal 9.",
       "zh": "第 (3) 式和第 (4) 式都等于 9。"
      }
     },
     {
      "prompt": {
       "en": "Evaluate 2 + 0 + 1 + 7, then compare all five results. What is the largest value?",
       "zh": "算出 2 + 0 + 1 + 7，再比较五个结果。最大值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "9 is the value of (3) and (4). Include the all-addition expression (1) in the comparison.",
         "zh": "9 是第 (3) 式和第 (4) 式的值。还要算出全是加法的第 (1) 式再比较。"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "8 is the result of (2). Expressions (3) and (4) already give a larger value.",
         "zh": "8 是第 (2) 式的值，第 (3) 式和第 (4) 式的值都更大。"
        }
       },
       "C": {
        "text": {
         "en": "10",
         "zh": "10"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The largest value is 10, from 2 + 0 + 1 + 7.",
       "zh": "最大值是 10，由 2 + 0 + 1 + 7 得到。"
      }
     }
    ]
   },
   {
    "id": "2014Q1",
    "name": {
     "en": "Nimbus",
     "zh": "云团"
    },
    "title": {
     "en": "Follow the order of operations",
     "zh": "按运算顺序计算"
    },
    "stem": {
     "en": "Harry and Terry are each told to calculate 8 − (2 + 5). Harry gets the correct answer. Terry ignores the parentheses and calculates 8 − 2 + 5. If Harry’s answer is H and Terry’s answer is T, what is H − T?",
     "zh": "Harry 和 Terry 都要计算 8 − (2 + 5)。Harry 算对了。Terry 忽略括号，计算的是 8 − 2 + 5。设 Harry 的答案是 H，Terry 的答案是 T，H − T 等于多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which rule fits both expressions?",
       "zh": "哪条运算规则适用于这两个算式？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Parentheses first, then add or subtract left to right",
         "zh": "先算括号，括号外加减从左到右"
        }
       },
       "B": {
        "text": {
         "en": "Always add before subtracting",
         "zh": "加法总比减法先算"
        },
        "hint": {
         "en": "Addition and subtraction have the same priority. Without parentheses, start on the left.",
         "zh": "加法和减法同级。没有括号时，从左边开始算。"
        }
       },
       "C": {
        "text": {
         "en": "Always go left to right",
         "zh": "两个算式都直接从左到右"
        },
        "hint": {
         "en": "Look at Harry’s expression. What must you calculate inside the parentheses?",
         "zh": "看看 Harry 的算式。括号里有什么需要先算？"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Harry starts with 2 + 5. Terry starts with 8 − 2.",
       "zh": "Harry 先算 2 + 5。Terry 先算 8 − 2。"
      }
     },
     {
      "prompt": {
       "en": "What value does Harry get for 8 − (2 + 5)?",
       "zh": "Harry 算出的 8 − (2 + 5) 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "11",
         "zh": "11"
        },
        "hint": {
         "en": "11 comes from going left to right. Start inside Harry’s parentheses.",
         "zh": "11 是直接从左到右算出的结果。Harry 的算式要先算括号。"
        }
       },
       "B": {
        "text": {
         "en": "1",
         "zh": "1"
        }
       },
       "C": {
        "text": {
         "en": "7",
         "zh": "7"
        },
        "hint": {
         "en": "7 is the sum inside the parentheses. Use it to finish the subtraction.",
         "zh": "7 是括号里的和。把它代回去，完成减法。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "H = 8 − (2 + 5) = 1. T = (8 − 2) + 5 = 11.",
       "zh": "H = 8 − (2 + 5) = 1，T = (8 − 2) + 5 = 11。"
      }
     },
     {
      "prompt": {
       "en": "Using H = 1 and T = 11, what is H − T?",
       "zh": "已知 H = 1、T = 11，H − T 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "10",
         "zh": "10"
        },
        "hint": {
         "en": "Start at H = 1 on a number line and move 11 units left.",
         "zh": "在数轴上从 H = 1 出发，向左移动 11 格。"
        }
       },
       "B": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "The question uses subtraction. Start from H and subtract T.",
         "zh": "题目问的是差。从 H 出发，减去 T。"
        }
       },
       "C": {
        "text": {
         "en": "−10",
         "zh": "−10"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The difference is H − T = 1 − 11 = −10.",
       "zh": "两数的差为 H − T = 1 − 11 = −10。"
      }
     }
    ]
   },
   {
    "id": "2026Q1",
    "name": {
     "en": "Triplet",
     "zh": "三叶"
    },
    "title": {
     "en": "Group a repeating sign pattern",
     "zh": "按重复的加减号分组"
    },
    "stem": {
     "en": "What is the value of the following expression?\n1 + 2 − 3 + 4 + 5 − 6 + 7 + 8 − 9 + 10 + 11 − 12",
     "zh": "下面的算式等于多少？\n1 + 2 − 3 + 4 + 5 − 6 + 7 + 8 − 9 + 10 + 11 − 12"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which grouping follows the repeating signs?",
       "zh": "怎样分组能看出加减号的重复规律？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Use pairs with the same sign pattern",
         "zh": "每两项一组，让每组符号相同"
        },
        "hint": {
         "en": "Compare the first two pairs. The first is +, + and the next is −, +.",
         "zh": "看看前两组。前两项是正、正，接下来两项是负、正。"
        }
       },
       "B": {
        "text": {
         "en": "Use triples, with two additions and one subtraction",
         "zh": "每三项一组，两项加、一项减"
        }
       },
       "C": {
        "text": {
         "en": "Add all twelve numbers as positive values",
         "zh": "把十二个数都按正数相加"
        },
        "hint": {
         "en": "Keep the minus signs in front of 3, 6, 9, and 12 when you group.",
         "zh": "分组时保留 3、6、9、12 前面的减号。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Group terms into four triples with the pattern +, +, −.",
       "zh": "按正、正、负分成四组，每组三项。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of the first triple, 1 + 2 − 3?",
       "zh": "第一组 1 + 2 − 3 的值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "3 is the sum of 1 and 2. Subtract 3 to finish the group.",
         "zh": "1 加 2 得 3，再减去 3 才算完这一组。"
        }
       },
       "B": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "Keep the minus sign in front of the last 3.",
         "zh": "最后的 3 前面有减号。"
        }
       },
       "C": {
        "text": {
         "en": "0",
         "zh": "0"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The first triple has value 0.",
       "zh": "第一组的值是 0。"
      }
     },
     {
      "prompt": {
       "en": "Moving to the next triple adds 3 to each of its three numbers. By how much does the triple’s value increase?",
       "zh": "换到下一组时，三个数都增大 3。每组的计算结果比前一组大多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "The first two numbers are added. The third number is subtracted.",
         "zh": "前两个数是加上的，第三个数是减掉的。"
        }
       },
       "B": {
        "text": {
         "en": "3",
         "zh": "3"
        }
       },
       "C": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "Both addends contribute an increase of 3, and the subtracted number also increases by 3.",
         "zh": "两个加数各增大 3，被减掉的数也增大 3。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The four triple values are 0, 3, 6, and 9.",
       "zh": "四组的值依次是 0、3、6、9。"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of the four triple values?",
       "zh": "四组的值相加，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "18",
         "zh": "18"
        }
       },
       "B": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "Include the second triple’s value, 3, along with 6 and 9.",
         "zh": "除了 6 和 9，还要算上第二组的 3。"
        }
       },
       "C": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "9 is the value of the last triple. Add the four triple values together.",
         "zh": "9 是最后一组的值，还要把四组的值相加。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "0 + 3 + 6 + 9 = 18",
       "zh": "0 + 3 + 6 + 9 = 18"
      }
     }
    ]
   },
   {
    "id": "2026Q2",
    "name": {
     "en": "Mosaic",
     "zh": "拼图"
    },
    "title": {
     "en": "Count by layer and multiply",
     "zh": "分层计数后求和"
    },
    "stem": {
     "en": "In the array shown below, three 3s are surrounded by 2s, which are in turn surrounded by a border of 1s. What is the sum of the numbers in the array?",
     "zh": "下图中，三个 3 被一圈 2 围住，外面再围了一圈 1。图中所有数字的和是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan can find the sum using the layers?",
       "zh": "怎样利用每层的数字求和？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Count every cell as one",
         "zh": "每个格子都算 1"
        },
        "hint": {
         "en": "Cells in the middle layers carry values of 2 and 3.",
         "zh": "中间两层的格子里的数是 2 或 3。"
        }
       },
       "B": {
        "text": {
         "en": "Count each kind of number and multiply by its value",
         "zh": "分别数出每种数字，再乘以它的值"
        }
       },
       "C": {
        "text": {
         "en": "Add 1, 2, and 3 once each",
         "zh": "1、2、3 各加一次"
        },
        "hint": {
         "en": "Each number in the array contributes once for every cell in which it appears.",
         "zh": "每个数字出现几次，就要加几次。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Find the number of copies of 1, 2, and 3. The center has three 3s.",
       "zh": "分别求 1、2、3 的个数。中心有三个 3。"
      }
     },
     {
      "prompt": {
       "en": "How many 1s are on the outer border?",
       "zh": "最外圈共有多少个 1？"
      },
      "options": {
       "A": {
        "text": {
         "en": "20",
         "zh": "20"
        }
       },
       "B": {
        "text": {
         "en": "14",
         "zh": "14"
        },
        "hint": {
         "en": "The top and bottom rows make 14. Count the 1s along the two sides too.",
         "zh": "上下两行共有 14 个 1，还要数左右两边。"
        }
       },
       "C": {
        "text": {
         "en": "24",
         "zh": "24"
        },
        "hint": {
         "en": "If you count all four sides in full, you count each corner twice.",
         "zh": "四条边都从头数到尾，会把每个角各数两次。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The outer border has twenty 1s.",
       "zh": "最外圈有 20 个 1。"
      }
     },
     {
      "prompt": {
       "en": "How many 2s are in the layer around the 3s?",
       "zh": "围着三个 3 的一圈里，共有多少个 2？"
      },
      "options": {
       "A": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "The inner rectangle has 15 cells in total. Exclude the three center 3s.",
         "zh": "内层长方形共有 15 格，要去掉中心的 3 个 3。"
        }
       },
       "B": {
        "text": {
         "en": "10",
         "zh": "10"
        },
        "hint": {
         "en": "The two full rows of 2s give 10. The middle row has a 2 at each end.",
         "zh": "两整行共有 10 个 2，中间一行的两端各有 1 个 2。"
        }
       },
       "C": {
        "text": {
         "en": "12",
         "zh": "12"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "There are 20 ones, 12 twos, and 3 threes.",
       "zh": "共有 20 个 1、12 个 2 和 3 个 3。"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of all the numbers in the array?",
       "zh": "图中所有数字相加，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "35",
         "zh": "35"
        },
        "hint": {
         "en": "35 is the number of cells. A cell with 2 adds 2, and a cell with 3 adds 3.",
         "zh": "35 是格子的总数。写 2 的每格加 2，写 3 的每格加 3。"
        }
       },
       "B": {
        "text": {
         "en": "53",
         "zh": "53"
        }
       },
       "C": {
        "text": {
         "en": "41",
         "zh": "41"
        },
        "hint": {
         "en": "Check the middle layer. Twelve copies of 2 contribute 12 × 2.",
         "zh": "检查中间一圈。12 个 2 的和是 12 × 2。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "20 + 24 + 9 = 53",
       "zh": "20 + 24 + 9 = 53"
      }
     }
    ],
    "grid": [
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1
     ],
     [
      1,
      2,
      2,
      2,
      2,
      2,
      1
     ],
     [
      1,
      2,
      3,
      3,
      3,
      2,
      1
     ],
     [
      1,
      2,
      2,
      2,
      2,
      2,
      1
     ],
     [
      1,
      1,
      1,
      1,
      1,
      1,
      1
     ]
    ]
   },
   {
    "id": "2017Q5",
    "name": {
     "en": "Factor",
     "zh": "因数兽"
    },
    "title": {
     "en": "Simplify a product over a sum",
     "zh": "化简分子是积、分母是和的分数"
    },
    "stem": {
     "en": "What is the value of (1 × 2 × 3 × 4 × 5 × 6 × 7 × 8) / (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8)?",
     "zh": "求 (1 × 2 × 3 × 4 × 5 × 6 × 7 × 8) / (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8) 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "How can you simplify before multiplying the large numerator?",
       "zh": "分子里的乘积很大，怎样先化简？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Cancel each top factor with an equal bottom addend",
         "zh": "把分子的每个因数与分母相同的加数约去"
        },
        "hint": {
         "en": "Cancellation works on factors of a whole expression. The bottom is still a sum.",
         "zh": "约分要约去整个式子的公因数。现在分母还是一个和。"
        }
       },
       "B": {
        "text": {
         "en": "Find the denominator, then look for matching factors",
         "zh": "先算出分母，再找分子中能约分的因数"
        }
       },
       "C": {
        "text": {
         "en": "Treat the bottom as another product",
         "zh": "把分母也当成一个乘积"
        },
        "hint": {
         "en": "The bottom signs are all +. Evaluate that sum before looking for factors.",
         "zh": "分母里全是加号。先算出和，再分解成因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Start by adding the numbers 1 through 8.",
       "zh": "先把 1 到 8 的整数相加。"
      }
     },
     {
      "prompt": {
       "en": "Pair the end terms: (1 + 8), (2 + 7), (3 + 6), and (4 + 5). What is the denominator?",
       "zh": "首尾配对：(1 + 8)、(2 + 7)、(3 + 6)、(4 + 5)。分母是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "32",
         "zh": "32"
        },
        "hint": {
         "en": "The largest addend is 8, but each pair sums to 9. Count four pairs.",
         "zh": "最大的加数是 8，但每组的和是 9。共有 4 组。"
        }
       },
       "B": {
        "text": {
         "en": "72",
         "zh": "72"
        },
        "hint": {
         "en": "There are 8 individual terms and only 4 pairs, each summing to 9.",
         "zh": "一共有 8 项，但只有 4 对，每对的和是 9。"
        }
       },
       "C": {
        "text": {
         "en": "36",
         "zh": "36"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Denominator: 36.",
       "zh": "分母等于 36。"
      }
     },
     {
      "prompt": {
       "en": "Which three numerator factors multiply to the denominator 36?",
       "zh": "分子中哪三个因数的乘积恰好等于分母 36？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2 × 3 × 6",
         "zh": "2 × 3 × 6"
        }
       },
       "B": {
        "text": {
         "en": "2 × 3 × 8",
         "zh": "2 × 3 × 8"
        },
        "hint": {
         "en": "2 × 3 = 6. To reach 36, what should multiply that 6?",
         "zh": "2 × 3 = 6。要得到 36，还要乘哪个因数？"
        }
       },
       "C": {
        "text": {
         "en": "3 × 4 × 6",
         "zh": "3 × 4 × 6"
        },
        "hint": {
         "en": "3 × 4 = 12, and 12 × 6 is 72. Look for a pair whose product is 6 before multiplying by 6.",
         "zh": "3 × 4 = 12，12 × 6 = 72。先找相乘得到 6 的两个数，再乘 6。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "After canceling: 1 × 4 × 5 × 7 × 8.",
       "zh": "约分后剩下 1 × 4 × 5 × 7 × 8。"
      }
     },
     {
      "prompt": {
       "en": "Group 4 × 5 = 20 and 7 × 8 = 56. What is 20 × 56?",
       "zh": "把 4 × 5 = 20 和 7 × 8 = 56 分别算好。20 × 56 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "112",
         "zh": "112"
        },
        "hint": {
         "en": "112 is 2 × 56. Multiplying by 20 adds a factor of 10.",
         "zh": "112 是 2 × 56。乘 20 还要再乘 10。"
        }
       },
       "B": {
        "text": {
         "en": "2240",
         "zh": "2240"
        },
        "hint": {
         "en": "A factor of 2 was already canceled. Calculate just 20 × 56.",
         "zh": "因数 2 已经约去。这里只算 20 × 56。"
        }
       },
       "C": {
        "text": {
         "en": "1120",
         "zh": "1120"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The value is 1120.",
       "zh": "结果是 1120。"
      }
     }
    ]
   },
   {
    "id": "2016Q8",
    "name": {
     "en": "Twin",
     "zh": "双子兽"
    },
    "title": {
     "en": "Pair descending even numbers",
     "zh": "将递减的偶数两两配对"
    },
    "stem": {
     "en": "Find the value of 100 − 98 + 96 − 94 + 92 − 90 + ⋯ + 8 − 6 + 4 − 2.",
     "zh": "求 100 − 98 + 96 − 94 + 92 − 90 + ⋯ + 8 − 6 + 4 − 2 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which grouping keeps the original signs?",
       "zh": "哪种配对保留了原式中各项的符号？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(100 + 98) + (96 + 94) + ⋯",
         "zh": "(100 + 98) + (96 + 94) + ⋯"
        },
        "hint": {
         "en": "The 98 and 94 are subtracted in the original expression. Keep those signs.",
         "zh": "原式减去了 98 和 94。配对时保留这两个减号。"
        }
       },
       "B": {
        "text": {
         "en": "(98 − 100) + (94 − 96) + ⋯",
         "zh": "(98 − 100) + (94 − 96) + ⋯"
        },
        "hint": {
         "en": "The first two signed terms are +100 and −98. Do not swap their signs.",
         "zh": "头两项是 +100 和 −98。不能把这两个数的符号互换。"
        }
       },
       "C": {
        "text": {
         "en": "(100 − 98) + (96 − 94) + ⋯",
         "zh": "(100 − 98) + (96 − 94) + ⋯"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Use (100 − 98) + (96 − 94) + ⋯ + (4 − 2).",
       "zh": "配成 (100 − 98) + (96 − 94) + ⋯ + (4 − 2)。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of each difference?",
       "zh": "每一组的差是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2",
         "zh": "2"
        }
       },
       "B": {
        "text": {
         "en": "−2",
         "zh": "−2"
        },
        "hint": {
         "en": "In each pair the larger even number comes first, as in 96 − 94.",
         "zh": "每组都是较大的偶数在前，例如 96 − 94。"
        }
       },
       "C": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "4 is the drop from 100 to 96 across two pairs. Find the gap within one pair.",
         "zh": "4 是从第一组的 100 到第二组的 96 的差。请看一组内部的差。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Each pair contributes 2.",
       "zh": "每组的差都是 2。"
      }
     },
     {
      "prompt": {
       "en": "From 2 through 100 there are 100 ÷ 2 = 50 even numbers. How many pairs is that?",
       "zh": "从 2 到 100 有 100 ÷ 2 = 50 个偶数，可以组成多少对？"
      },
      "options": {
       "A": {
        "text": {
         "en": "50",
         "zh": "50"
        },
        "hint": {
         "en": "50 is the number of individual even numbers. Count two numbers per pair.",
         "zh": "50 是偶数的个数。每组要用两个偶数。"
        }
       },
       "B": {
        "text": {
         "en": "25",
         "zh": "25"
        }
       },
       "C": {
        "text": {
         "en": "100",
         "zh": "100"
        },
        "hint": {
         "en": "100 is the largest number in the expression. Start from the 50 even numbers, then pair them.",
         "zh": "100 是式子里最大的数。要从 50 个偶数出发，再两两配对。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "There are 25 pairs.",
       "zh": "一共有 25 组。"
      }
     },
     {
      "prompt": {
       "en": "What is the total of 25 pairs worth 2 each?",
       "zh": "一共有 25 组，每组的值是 2。总和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "25",
         "zh": "25"
        },
        "hint": {
         "en": "25 counts the pairs. Each pair adds 2, so use 25 × 2.",
         "zh": "25 是组数。每组贡献 2，计算 25 × 2。"
        }
       },
       "B": {
        "text": {
         "en": "100",
         "zh": "100"
        },
        "hint": {
         "en": "Multiply the 25 pairs by 2 per pair. Multiplying 50 by 2 counts each pair twice.",
         "zh": "用 25 组乘每组的 2。如果用 50 × 2，每组就被重复计算了。"
        }
       },
       "C": {
        "text": {
         "en": "50",
         "zh": "50"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The value is 50.",
       "zh": "结果是 50。"
      }
     }
    ]
   },
   {
    "id": "2018Q5",
    "name": {
     "en": "Oddtail",
     "zh": "单尾兽"
    },
    "title": {
     "en": "Pair odd and even terms and keep the leftover",
     "zh": "奇偶项配对，保留落单项"
    },
    "stem": {
     "en": "What is the value of 1 + 3 + 5 + ⋯ + 2017 + 2019 − 2 − 4 − 6 − ⋯ − 2016 − 2018?",
     "zh": "求 1 + 3 + 5 + ⋯ + 2017 + 2019 − 2 − 4 − 6 − ⋯ − 2016 − 2018 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which rewrite uses every signed term once?",
       "zh": "哪一种改写把原式里每个带符号的项都用了一次？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(1 − 2) + (3 − 4) + ⋯ + (2017 − 2018)",
         "zh": "(1 − 2) + (3 − 4) + ⋯ + (2017 − 2018)"
        },
        "hint": {
         "en": "Those pairs leave one odd number out. Check where 2019 appears.",
         "zh": "这样配对会漏掉一个奇数。看看 2019 有没有出现。"
        }
       },
       "B": {
        "text": {
         "en": "1 + (3 − 2) + (5 − 4) + ⋯ + (2019 − 2018)",
         "zh": "1 + (3 − 2) + (5 − 4) + ⋯ + (2019 − 2018)"
        }
       },
       "C": {
        "text": {
         "en": "1 + 3 + 5 + ⋯ + 2019 − 2018",
         "zh": "1 + 3 + 5 + ⋯ + 2019 − 2018"
        },
        "hint": {
         "en": "The original subtracts every even number from 2 through 2018. Include all those subtractions.",
         "zh": "原式减去了从 2 到 2018 的每个偶数。这些减项都要保留。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Keep the initial 1 and use pairs (3 − 2), (5 − 4), …, (2019 − 2018).",
       "zh": "保留开头的 1，再配成 (3 − 2)、(5 − 4)、…、(2019 − 2018)。"
      }
     },
     {
      "prompt": {
       "en": "What does each pair, such as (5 − 4), add to the total?",
       "zh": "像 (5 − 4) 这样的每组差，对总和贡献多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "The odd and even numbers are consecutive but unequal.",
         "zh": "奇数和偶数彼此相邻，但它们不相等。"
        }
       },
       "B": {
        "text": {
         "en": "−1",
         "zh": "−1"
        },
        "hint": {
         "en": "Each pair subtracts the smaller even number from the larger odd number.",
         "zh": "每组都用较大的奇数减去较小的偶数。"
        }
       },
       "C": {
        "text": {
         "en": "1",
         "zh": "1"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Every pair contributes 1.",
       "zh": "每组贡献 1。"
      }
     },
     {
      "prompt": {
       "en": "There is one pair for each of 2, 4, …, 2018. How many pairs are there?",
       "zh": "2、4、…、2018 中的每个偶数都配成一组。一共有多少组？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1009",
         "zh": "1009"
        }
       },
       "B": {
        "text": {
         "en": "1010",
         "zh": "1010"
        },
        "hint": {
         "en": "The initial odd number 1 is a leftover. Count just the even partners, 2 through 2018.",
         "zh": "开头的奇数 1 是落单项。组数只数从 2 到 2018 的偶数。"
        }
       },
       "C": {
        "text": {
         "en": "2018",
         "zh": "2018"
        },
        "hint": {
         "en": "The list skips the odd numbers. Divide 2018 by 2 to count the even numbers.",
         "zh": "数列跳过了所有奇数。用 2018 除以 2，数出偶数的个数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "There are 1009 pairs plus the leftover 1.",
       "zh": "有 1009 组，另外还剩开头的 1。"
      }
     },
     {
      "prompt": {
       "en": "What is the total including the unpaired 1?",
       "zh": "把落单的 1 也加进去，总和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1009",
         "zh": "1009"
        },
        "hint": {
         "en": "1009 accounts for the pairs. Add the initial 1 as well.",
         "zh": "1009 只算了配好的各组。还要加上开头的 1。"
        }
       },
       "B": {
        "text": {
         "en": "1010",
         "zh": "1010"
        }
       },
       "C": {
        "text": {
         "en": "1008",
         "zh": "1008"
        },
        "hint": {
         "en": "The term left on its own is +1, so it raises the total by 1.",
         "zh": "落单的是 +1，所以总和应增加 1。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The value is 1010.",
       "zh": "结果是 1010。"
      }
     }
    ]
   },
   {
    "id": "2013Q3",
    "name": {
     "en": "Pulse",
     "zh": "脉冲兽"
    },
    "title": {
     "en": "Pair signed terms before multiplying",
     "zh": "先将带符号的项配对，再乘外面的数"
    },
    "stem": {
     "en": "What is the value of 4 × (−1 + 2 − 3 + 4 − 5 + 6 − 7 + ⋯ + 1000)?",
     "zh": "求 4 × (−1 + 2 − 3 + 4 − 5 + 6 − 7 + ⋯ + 1000) 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which setup makes the parentheses easier to evaluate?",
       "zh": "怎样整理括号里的各项，算起来更容易？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Group as (−1 + 2) + (−3 + 4) + ⋯",
         "zh": "分成 (−1 + 2) + (−3 + 4) + ⋯"
        }
       },
       "B": {
        "text": {
         "en": "Group as (1 + 2) + (3 + 4) + ⋯",
         "zh": "分成 (1 + 2) + (3 + 4) + ⋯"
        },
        "hint": {
         "en": "Keep the sign on each term when adding parentheses. Every odd term is negative.",
         "zh": "加括号时保留每一项的符号。题目里的奇数项都带负号。"
        }
       },
       "C": {
        "text": {
         "en": "Multiply just the first term by 4",
         "zh": "只把第一项乘以 4"
        },
        "hint": {
         "en": "The 4 multiplies the whole sum. First simplify the sum inside the parentheses.",
         "zh": "4 乘的是括号内的整个和。先化简括号里的和。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The groups are (−1 + 2), (−3 + 4), …, (−999 + 1000).",
       "zh": "各组为 (−1 + 2)、(−3 + 4)、…、(−999 + 1000)。"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of each pair, such as −3 + 4?",
       "zh": "每组的和是多少？例如 −3 + 4。"
      },
      "options": {
       "A": {
        "text": {
         "en": "−1",
         "zh": "−1"
        },
        "hint": {
         "en": "In −3 + 4, the positive number is larger in magnitude by 1.",
         "zh": "−3 + 4 中，正数的绝对值比负数的绝对值大 1。"
        }
       },
       "B": {
        "text": {
         "en": "1",
         "zh": "1"
        }
       },
       "C": {
        "text": {
         "en": "7",
         "zh": "7"
        },
        "hint": {
         "en": "7 comes from 3 + 4. Keep the minus sign in −3 + 4.",
         "zh": "7 来自 3 + 4。请保留 −3 + 4 里的负号。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Each pair sums to 1.",
       "zh": "每组的和都是 1。"
      }
     },
     {
      "prompt": {
       "en": "There are 1000 terms. How many pairs of two terms are there?",
       "zh": "原式括号里有 1000 项。每两项一组，共有多少组？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1000",
         "zh": "1000"
        },
        "hint": {
         "en": "1000 counts the individual terms. Put two terms in each group.",
         "zh": "1000 是单独的项数。每组有两项。"
        }
       },
       "B": {
        "text": {
         "en": "250",
         "zh": "250"
        },
        "hint": {
         "en": "Each pair contains 2 terms. The outside multiplier 4 does not change the number of pairs.",
         "zh": "每组有 2 项。括号外的乘数 4 不影响组数。"
        }
       },
       "C": {
        "text": {
         "en": "500",
         "zh": "500"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Inside the parentheses: 500 × 1 = 500.",
       "zh": "括号里是 500 × 1 = 500。"
      }
     },
     {
      "prompt": {
       "en": "Now apply the outside 4. What is the full expression worth?",
       "zh": "现在乘上括号外的 4。整个式子的值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2000",
         "zh": "2000"
        }
       },
       "B": {
        "text": {
         "en": "500",
         "zh": "500"
        },
        "hint": {
         "en": "500 is the value inside the parentheses. There is still a factor of 4 outside.",
         "zh": "500 是括号里的值。别忘了括号外还有乘数 4。"
        }
       },
       "C": {
        "text": {
         "en": "504",
         "zh": "504"
        },
        "hint": {
         "en": "The 4 multiplies 500. It is not added to the sum.",
         "zh": "4 要乘以 500。这里不是相加。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The value is 2000.",
       "zh": "结果是 2000。"
      }
     }
    ]
   },
   {
    "id": "2000Q8",
    "name": {
     "en": "Stack",
     "zh": "叠叠"
    },
    "title": {
     "en": "Subtract visible dots from the total",
     "zh": "用总点数减去可见点数"
    },
    "stem": {
     "en": "Three dice with faces numbered 1 through 6 are stacked as shown. Seven of the eighteen faces are visible, leaving eleven faces hidden (back, bottom, between). What is the total number of dots hidden in this view?",
     "zh": "三颗骰子堆叠如图。每颗骰子的六个面分别有 1 到 6 个点。十八个面中有七个面看得见，其余十一个面藏在背面、底面或接触处。看不见的点一共有多少个？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How can you find the hidden dots using the picture?",
       "zh": "怎样利用图形求出看不见的点数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Use 11 as the number of hidden dots",
         "zh": "把 11 当成看不见的点数"
        },
        "hint": {
         "en": "Eleven counts faces. Each face can have several dots.",
         "zh": "11 数的是面。每个面上可能有多个点。"
        }
       },
       "B": {
        "text": {
         "en": "Subtract visible dots from all dots",
         "zh": "用总点数减去可见点数"
        }
       },
       "C": {
        "text": {
         "en": "Only add the dots in the picture",
         "zh": "只把图中看得见的点相加"
        },
        "hint": {
         "en": "That gives the visible dots. How can you use that count to get the hidden part?",
         "zh": "这样求出的是可见点数。想想怎样用它得到看不见的点数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Hidden dots = all dots − visible dots.",
       "zh": "看不见的点数＝总点数−可见点数。"
      }
     },
     {
      "prompt": {
       "en": "One die has 1 + 2 + 3 + 4 + 5 + 6 = 21 dots. How many dots do all three dice have?",
       "zh": "一颗骰子有 1＋2＋3＋4＋5＋6＝21 个点。三颗骰子一共有多少个点？"
      },
      "options": {
       "A": {
        "text": {
         "en": "21",
         "zh": "21"
        },
        "hint": {
         "en": "That counts one die. There are three dice in the stack.",
         "zh": "这是单颗骰子的点数。图中一共有三颗骰子。"
        }
       },
       "B": {
        "text": {
         "en": "126",
         "zh": "126"
        },
        "hint": {
         "en": "The 21 dots already include all six faces of one die. Multiply by the number of dice.",
         "zh": "21 已经包括一颗骰子的六个面。只需乘骰子的颗数。"
        }
       },
       "C": {
        "text": {
         "en": "63",
         "zh": "63"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Total dots: 63.",
       "zh": "总点数是 63。"
      }
     },
     {
      "prompt": {
       "en": "How many dots are visible on the seven faces shown?",
       "zh": "图中看得见的七个面上，一共有多少个点？"
      },
      "options": {
       "A": {
        "text": {
         "en": "22",
         "zh": "22"
        }
       },
       "B": {
        "text": {
         "en": "7",
         "zh": "7"
        },
        "hint": {
         "en": "Seven is the number of visible faces. Count the dots on each face.",
         "zh": "7 是看得见的面数。请数每个面上的点数。"
        }
       },
       "C": {
        "text": {
         "en": "17",
         "zh": "17"
        },
        "hint": {
         "en": "Check the front face of the bottom die. It contributes five dots.",
         "zh": "检查最下面那颗骰子的正面；这个面还有 5 个点。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Visible dots: 22.",
       "zh": "可见点数是 22。"
      }
     },
     {
      "prompt": {
       "en": "Of the 63 dots, 22 are visible. How many are hidden?",
       "zh": "63 个点中有 22 个看得见。有多少个点看不见？"
      },
      "options": {
       "A": {
        "text": {
         "en": "22",
         "zh": "22"
        },
        "hint": {
         "en": "Twenty-two is the visible count. Use the rest of the total.",
         "zh": "22 是可见点数。求的是总数中剩下的部分。"
        }
       },
       "B": {
        "text": {
         "en": "41",
         "zh": "41"
        }
       },
       "C": {
        "text": {
         "en": "52",
         "zh": "52"
        },
        "hint": {
         "en": "Subtract the visible dot count, 22. Eleven describes hidden faces.",
         "zh": "减去看得见的 22 个点。11 指的是看不见的面数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Hidden dots: 41.",
       "zh": "看不见的点数是 41。"
      }
     }
    ],
    "figure": {
     "source": "game/2000-dice.webp",
     "description": {
      "en": "Three dice in a vertical stack. The top die shows 1 on top, 2 at the front and 3 at the right. The middle die shows 4 at the front and 6 at the right. The bottom die shows 5 at the front and 1 at the right.",
      "zh": "三颗骰子竖直叠放。最上面一颗的顶面为 1 点、正面为 2 点、右面为 3 点。中间一颗的正面为 4 点、右面为 6 点。最下面一颗的正面为 5 点、右面为 1 点。"
     }
    }
   },
   {
    "id": "2006Q9",
    "name": {
     "en": "Link",
     "zh": "链环兽"
    },
    "title": {
     "en": "Cancel common factors in a long product",
     "zh": "在长连乘式中约去公因数"
    },
    "stem": {
     "en": "What is the product (3/2) × (4/3) × (5/4) × ⋯ × (2006/2005)?",
     "zh": "求乘积 (3/2) × (4/3) × (5/4) × ⋯ × (2006/2005)。"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is a good first move?",
       "zh": "先怎么处理这个连乘式？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Add the numerators and add the denominators",
         "zh": "分子相加，分母也相加"
        },
        "hint": {
         "en": "The fractions are multiplied. Think of each numerator and denominator as a factor.",
         "zh": "这些分数是相乘的。把每个分子和分母看成乘积里的因数。"
        }
       },
       "B": {
        "text": {
         "en": "Write one fraction and cancel common factors",
         "zh": "写成一个大分数，再约去共有的因数"
        }
       },
       "C": {
        "text": {
         "en": "Replace each fraction with the difference of its two numbers",
         "zh": "把每个分数换成分子减分母的差"
        },
        "hint": {
         "en": "The fraction bar means division. Look for equal factors above and below it.",
         "zh": "分数线表示除法。找一找分子和分母中相同的因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Top factors: 3 through 2006. Bottom factors: 2 through 2005.",
       "zh": "分子的因数从 3 到 2006，分母的因数从 2 到 2005。"
      }
     },
     {
      "prompt": {
       "en": "Which entire range occurs both above and below the fraction bar?",
       "zh": "哪一段整数在分子和分母中都出现？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2 through 2005",
         "zh": "2 到 2005"
        },
        "hint": {
         "en": "The top starts at 3. Does it contain a factor of 2 from the listed range?",
         "zh": "分子列出的第一个因数是 3。这一列里有单独的 2 吗？"
        }
       },
       "B": {
        "text": {
         "en": "3 through 2006",
         "zh": "3 到 2006"
        },
        "hint": {
         "en": "The bottom stops at 2005. Find the last listed factor both rows share.",
         "zh": "分母只列到 2005。找出上下两列最后一个相同的因数。"
        }
       },
       "C": {
        "text": {
         "en": "3 through 2005",
         "zh": "3 到 2005"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Cancel every listed factor from 3 through 2005.",
       "zh": "把 3 到 2005 的每个共有因数约去。"
      }
     },
     {
      "prompt": {
       "en": "Which fraction is left after those cancellations?",
       "zh": "约去共有因数后，分数变成什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2006/2",
         "zh": "2006/2"
        }
       },
       "B": {
        "text": {
         "en": "2006/2005",
         "zh": "2006/2005"
        },
        "hint": {
         "en": "2005 occurs in both rows and cancels. Which bottom factor has no match?",
         "zh": "2005 在两列中都出现，已经约去了。分母还有哪个因数没有对应项？"
        }
       },
       "C": {
        "text": {
         "en": "2/2006",
         "zh": "2/2006"
        },
        "hint": {
         "en": "Check the original ends. The 2 is below the fraction bar and the 2006 is above it.",
         "zh": "看看原式两端。2 在分母上，2006 在分子上。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Remaining fraction: 2006/2.",
       "zh": "剩下的分数是 2006/2。"
      }
     },
     {
      "prompt": {
       "en": "What is 2006 ÷ 2?",
       "zh": "2006 ÷ 2 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1002",
         "zh": "1002"
        },
        "hint": {
         "en": "Split 2006 into 2000 + 6 and halve each part.",
         "zh": "把 2006 拆成 2000 + 6，各除以 2。"
        }
       },
       "B": {
        "text": {
         "en": "1003",
         "zh": "1003"
        }
       },
       "C": {
        "text": {
         "en": "2006",
         "zh": "2006"
        },
        "hint": {
         "en": "The remaining denominator is 2, so divide the numerator by 2.",
         "zh": "分母还剩 2，所以要把分子除以 2。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The product is 1003.",
       "zh": "乘积是 1003。"
      }
     }
    ]
   },
   {
    "id": "2018Q2",
    "name": {
     "en": "Cascade",
     "zh": "叠浪兽"
    },
    "title": {
     "en": "Rewrite fractions before canceling",
     "zh": "先把每个因数写成一个分数，再约分"
    },
    "stem": {
     "en": "What is the value of (1 + 1/1) × (1 + 1/2) × (1 + 1/3) × (1 + 1/4) × (1 + 1/5) × (1 + 1/6)?",
     "zh": "求 (1 + 1/1) × (1 + 1/2) × (1 + 1/3) × (1 + 1/4) × (1 + 1/5) × (1 + 1/6) 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "What makes this product easier to simplify?",
       "zh": "怎样整理，能让这个乘积更容易化简？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Write each parenthesis as one fraction",
         "zh": "先把每个括号内的和写成一个分数"
        }
       },
       "B": {
        "text": {
         "en": "Keep only the 1/1, 1/2, …, 1/6 and multiply those",
         "zh": "只保留 1/1、1/2、…、1/6，把它们相乘"
        },
        "hint": {
         "en": "Each factor includes a whole 1 as well as a fraction. Combine both parts.",
         "zh": "每个因数里，分数前面还有一个完整的 1。要把两部分合起来。"
        }
       },
       "C": {
        "text": {
         "en": "Add the six parenthesized expressions",
         "zh": "把六个括号里的和再相加"
        },
        "hint": {
         "en": "The six parentheses are connected by multiplication signs.",
         "zh": "这六个括号之间是乘号。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Use 1 + 1/n = (n + 1)/n in each factor.",
       "zh": "每个因数可用 1 + 1/n = (n + 1)/n 改写。"
      }
     },
     {
      "prompt": {
       "en": "Try the pattern on 1 + 1/4. Which fraction is it?",
       "zh": "用同样的方法改写 1 + 1/4，得到哪个分数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2/4",
         "zh": "2/4"
        },
        "hint": {
         "en": "A whole 1 equals 4/4. Add 1/4 to that.",
         "zh": "完整的 1 等于 4/4。再加上 1/4。"
        }
       },
       "B": {
        "text": {
         "en": "4/5",
         "zh": "4/5"
        },
        "hint": {
         "en": "The denominator stays 4. Since 1 + 1/4 is larger than 1, its numerator is larger than 4.",
         "zh": "分母仍是 4。因为 1 + 1/4 大于 1，分子应大于 4。"
        }
       },
       "C": {
        "text": {
         "en": "5/4",
         "zh": "5/4"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The product is (2/1) × (3/2) × (4/3) × (5/4) × (6/5) × (7/6).",
       "zh": "乘积改写为 (2/1) × (3/2) × (4/3) × (5/4) × (6/5) × (7/6)。"
      }
     },
     {
      "prompt": {
       "en": "Which range lists exactly the factors that appear in both the numerator and denominator?",
       "zh": "哪一段恰好是分子和分母中都出现的因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1 through 7",
         "zh": "1 到 7"
        },
        "hint": {
         "en": "1 is listed only on the bottom, and 7 only on the top. Find the overlap.",
         "zh": "1 只列在分母，7 只列在分子。请找两列重叠的部分。"
        }
       },
       "B": {
        "text": {
         "en": "2 through 6",
         "zh": "2 到 6"
        }
       },
       "C": {
        "text": {
         "en": "3 through 6",
         "zh": "3 到 6"
        },
        "hint": {
         "en": "That range does cancel, but one smaller number appears in both (2/1) and (3/2).",
         "zh": "这几个数确实能约去，但 (2/1) 和 (3/2) 之间还有一个更小的相同因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Only 7 on top and 1 on the bottom remain.",
       "zh": "分子只剩 7，分母只剩 1。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of the remaining fraction?",
       "zh": "剩下的分数等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "7",
         "zh": "7"
        }
       },
       "B": {
        "text": {
         "en": "7/6",
         "zh": "7/6"
        },
        "hint": {
         "en": "6 cancels with the 6 above it. The remaining denominator is 1.",
         "zh": "分母的 6 已与分子的 6 约去。分母剩下的是 1。"
        }
       },
       "C": {
        "text": {
         "en": "1/7",
         "zh": "1/7"
        },
        "hint": {
         "en": "The remaining 7 was a numerator, and 1 was a denominator.",
         "zh": "剩下的 7 在分子上，1 在分母上。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The product is 7.",
       "zh": "乘积是 7。"
      }
     }
    ]
   },
   {
    "id": "2022Q8",
    "name": {
     "en": "Offset",
     "zh": "错位"
    },
    "title": {
     "en": "Cancel matching factors in two products",
     "zh": "约掉两串乘积中的相同因数"
    },
    "stem": {
     "en": "What is the value of (1/3) × (2/4) × (3/5) × … × (18/20) × (19/21) × (20/22)?",
     "zh": "求 (1/3) × (2/4) × (3/5) × … × (18/20) × (19/21) × (20/22) 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is a useful way to organize all the factors?",
       "zh": "怎样整理所有因数，比较容易约分？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Add the numerators and add the denominators",
         "zh": "分别把分子相加、分母相加"
        },
        "hint": {
         "en": "Each fraction is being multiplied. The top numbers form a product, and the bottom numbers form a product.",
         "zh": "这里是分数相乘。上面的数相乘，下面的数也相乘。"
        }
       },
       "B": {
        "text": {
         "en": "Round every fraction before multiplying",
         "zh": "先把每个分数四舍五入，再相乘"
        },
        "hint": {
         "en": "The question asks for an exact value. Keep the integer factors so you can cancel them.",
         "zh": "题目要求精确值。保留整数因数，才能找出可以约掉的部分。"
        }
       },
       "C": {
        "text": {
         "en": "Combine the numerators and denominators into two products",
         "zh": "把分子、分母分别合成两个乘积"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Top: 1 × 2 × … × 20. Bottom: 3 × 4 × … × 22.",
       "zh": "分子：1×2×…×20。分母：3×4×…×22。"
      }
     },
     {
      "prompt": {
       "en": "Which numbers appear in both products?",
       "zh": "哪一段数在分子和分母中都出现？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1 through 20",
         "zh": "1 到 20"
        },
        "hint": {
         "en": "The denominator starts with 3. Neither 1 nor 2 appears there.",
         "zh": "分母从 3 开始，其中没有 1 或 2。"
        }
       },
       "B": {
        "text": {
         "en": "3 through 20",
         "zh": "3 到 20"
        }
       },
       "C": {
        "text": {
         "en": "3 through 22",
         "zh": "3 到 22"
        },
        "hint": {
         "en": "The numerator ends at 20. It has no factors of 21 or 22 in the written sequence.",
         "zh": "分子写出的这串数到 20 为止，不包含 21 或 22。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Cancel the common factors 3 through 20.",
       "zh": "约掉两边共有的 3 到 20。"
      }
     },
     {
      "prompt": {
       "en": "Which fraction remains after canceling 3 through 20?",
       "zh": "约掉 3 到 20 后，剩下哪个分数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(1 × 2)/(21 × 22)",
         "zh": "(1×2)/(21×22)"
        }
       },
       "B": {
        "text": {
         "en": "1/(21 × 22)",
         "zh": "1/(21×22)"
        },
        "hint": {
         "en": "The 2 is also at the beginning of the numerator. There is no matching 2 among the listed denominator factors.",
         "zh": "分子开头还有一个 2。分母写出的这一串因数里没有可以配对的 2。"
        }
       },
       "C": {
        "text": {
         "en": "(1 × 2)/22",
         "zh": "(1×2)/22"
        },
        "hint": {
         "en": "Check both factors beyond 20 in the denominator. They both remain after the identical factors cancel.",
         "zh": "检查分母中大于 20 的两个因数。约掉相同的因数后，这两个数都保留。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Remaining fraction: 2/462.",
       "zh": "剩下的分数是 2/462。"
      }
     },
     {
      "prompt": {
       "en": "What is 2/462 in lowest terms?",
       "zh": "2/462 化成最简分数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1/462",
         "zh": "1/462"
        },
        "hint": {
         "en": "If you halve the numerator, halve the denominator as well to preserve the value.",
         "zh": "分子除以 2 时，分母也要除以 2，才能保持分数值不变。"
        }
       },
       "B": {
        "text": {
         "en": "1/132",
         "zh": "1/132"
        },
        "hint": {
         "en": "Check the digits by multiplying your denominator by 2. It should give 462.",
         "zh": "把你的分母乘以 2 检查一下，应当得到 462。"
        }
       },
       "C": {
        "text": {
         "en": "1/231",
         "zh": "1/231"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Product: 1/231.",
       "zh": "乘积是 1/231。"
      }
     }
    ]
   },
   {
    "id": "2020Q12",
    "name": {
     "en": "Factor",
     "zh": "因因"
    },
    "title": {
     "en": "Keep the large factorial intact",
     "zh": "保留大阶乘，化简其他因数"
    },
    "stem": {
     "en": "For a positive integer n, the factorial n! is the product of the integers from n down to 1. For example, 6! = 6 × 5 × 4 × 3 × 2 × 1. What value of N satisfies 5! × 9! = 12 × N!?",
     "zh": "对正整数 n，阶乘 n! 表示从 n 到 1 的所有整数相乘。例如 6!＝6×5×4×3×2×1。等式 5!×9!＝12×N! 中，N 等于多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which operation isolates N! while keeping 9! as a factor?",
       "zh": "要单独得到 N!，同时保留因数 9!，该做哪一步？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Multiply both sides by 12",
         "zh": "两边都乘以 12"
        },
        "hint": {
         "en": "Multiplication would add another factor of 12. Which inverse operation removes it?",
         "zh": "再乘会多出一个因数 12。要消去它，应该用哪种逆运算？"
        }
       },
       "B": {
        "text": {
         "en": "Subtract 12 from both sides",
         "zh": "两边都减去 12"
        },
        "hint": {
         "en": "The 12 multiplies N!, so use the inverse of multiplication.",
         "zh": "12 与 N! 是相乘的关系，所以要用乘法的逆运算。"
        }
       },
       "C": {
        "text": {
         "en": "Divide both sides by 12",
         "zh": "两边都除以 12"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "N! = (5! ÷ 12) × 9!.",
       "zh": "N!＝(5!÷12)×9!。"
      }
     },
     {
      "prompt": {
       "en": "What is the smaller factorial, 5!?",
       "zh": "较小的阶乘 5! 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "120",
         "zh": "120"
        }
       },
       "B": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "Fifteen is the sum from 1 to 5. The definition calls for a product.",
         "zh": "15 是 1 到 5 的和。阶乘要把这些数相乘。"
        }
       },
       "C": {
        "text": {
         "en": "24",
         "zh": "24"
        },
        "hint": {
         "en": "That is 4!. Include the factor 5 to get 5!.",
         "zh": "24 是 4!。还要乘上 5 才是 5!。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "5! = 120.",
       "zh": "5!＝120。"
      }
     },
     {
      "prompt": {
       "en": "What number multiplies 9! after you divide 120 by 12?",
       "zh": "120 除以 12 后，9! 前面的因数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "120",
         "zh": "120"
        },
        "hint": {
         "en": "One hundred twenty is 5!. You still need to divide by 12.",
         "zh": "120 是 5!；还需要除以 12。"
        }
       },
       "B": {
        "text": {
         "en": "10",
         "zh": "10"
        }
       },
       "C": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "12 is the divisor. Check which number multiplied by 12 gives 120.",
         "zh": "12 是除数。看看哪个数乘以 12 等于 120。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "N! = 10 × 9!.",
       "zh": "N!＝10×9!。"
      }
     },
     {
      "prompt": {
       "en": "If N! = 10 × 9!, what is N?",
       "zh": "如果 N!＝10×9!，N 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "10",
         "zh": "10"
        }
       },
       "B": {
        "text": {
         "en": "11",
         "zh": "11"
        },
        "hint": {
         "en": "11! would have one more factor, 11. The largest factor shown here is 10.",
         "zh": "11! 还会多一个因数 11。这里最大的因数是 10。"
        }
       },
       "C": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "9! starts at 9. Multiplying by 10 extends the product up to 10.",
         "zh": "9! 从 9 起算。再乘上 10 后，乘积的起点是 10。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "N = 10.",
       "zh": "N＝10。"
      }
     }
    ]
   },
   {
    "id": "2019Q17",
    "name": {
     "en": "Twincoil",
     "zh": "双卷"
    },
    "title": {
     "en": "Split the product into two canceling chains",
     "zh": "把乘积拆成两条可约分的链"
    },
    "stem": {
     "en": "What is the value of ((1 × 3)/(2 × 2)) × ((2 × 4)/(3 × 3)) × ((3 × 5)/(4 × 4)) × … × ((97 × 99)/(98 × 98)) × ((98 × 100)/(99 × 99))?",
     "zh": "求 ((1×3)/(2×2)) × ((2×4)/(3×3)) × ((3×5)/(4×4)) × … × ((97×99)/(98×98)) × ((98×100)/(99×99)) 的值。"
    },
    "steps": [
     {
      "prompt": {
       "en": "How can you rewrite each term to organize the cancellation?",
       "zh": "怎样改写每一项，让约分有规律地进行？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Split each term into two fractions, then multiply the first fractions and the second fractions separately",
         "zh": "把每项拆成两个分数，再把各项的第一个分数、第二个分数分别相乘"
        }
       },
       "B": {
        "text": {
         "en": "Use the first and last terms only",
         "zh": "只保留第一项和最后一项"
        },
        "hint": {
         "en": "The middle terms contain the factors that cancel. Keep track of them before crossing anything out.",
         "zh": "中间项提供了用于约分的因数。先找清各因数，再消去。"
        }
       },
       "C": {
        "text": {
         "en": "Subtract the denominator from the numerator in every term",
         "zh": "每一项都用分子减去分母"
        },
        "hint": {
         "en": "Here each term is a ratio. Splitting its products into fractions preserves the value.",
         "zh": "每一项都是一个比。把分子、分母中的乘积拆为两个分数，才能保持原值。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "First chain: 1/2 × 2/3 × … × 98/99. Second chain: 3/2 × 4/3 × … × 100/99.",
       "zh": "第一条链：1/2 × 2/3 × … × 98/99。第二条链：3/2 × 4/3 × … × 100/99。"
      }
     },
     {
      "prompt": {
       "en": "What does the first chain, 1/2 × 2/3 × … × 98/99, reduce to?",
       "zh": "第一条链 1/2 × 2/3 × … × 98/99 化简后等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1/98",
         "zh": "1/98"
        },
        "hint": {
         "en": "The 98 in the final numerator cancels. The final denominator is 99.",
         "zh": "末项分子 98 会被约掉。末项分母是 99。"
        }
       },
       "B": {
        "text": {
         "en": "1/99",
         "zh": "1/99"
        }
       },
       "C": {
        "text": {
         "en": "1/2",
         "zh": "1/2"
        },
        "hint": {
         "en": "The 2 in the first denominator cancels against the 2 in the next numerator.",
         "zh": "首项分母的 2 与下一项分子的 2 约掉了。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "First chain = 1/99.",
       "zh": "第一条链等于 1/99。"
      }
     },
     {
      "prompt": {
       "en": "What does the second chain, 3/2 × 4/3 × … × 100/99, reduce to?",
       "zh": "第二条链 3/2 × 4/3 × … × 100/99 化简后等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "100/99",
         "zh": "100/99"
        },
        "hint": {
         "en": "The final denominator 99 cancels against the numerator of the previous fraction.",
         "zh": "最后一个分母 99 和前一个分数的分子 99 约掉了。"
        }
       },
       "B": {
        "text": {
         "en": "99/2",
         "zh": "99/2"
        },
        "hint": {
         "en": "The last numerator is 100. Check which of 99 and 100 has a matching denominator.",
         "zh": "最后一个分子是 100。检查 99 和 100 中哪个在分母也出现。"
        }
       },
       "C": {
        "text": {
         "en": "100/2",
         "zh": "100/2"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Second chain = 50.",
       "zh": "第二条链等于 50。"
      }
     },
     {
      "prompt": {
       "en": "Multiply the results from the two chains, 1/99 and 50. What is the product?",
       "zh": "两条链的结果是 1/99 和 50。它们的乘积是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "50/99",
         "zh": "50/99"
        }
       },
       "B": {
        "text": {
         "en": "100/99",
         "zh": "100/99"
        },
        "hint": {
         "en": "The second chain is 100/2, so multiply 1/99 by 50.",
         "zh": "第二条链是 100/2，所以用 1/99 乘以 50。"
        }
       },
       "C": {
        "text": {
         "en": "50",
         "zh": "50"
        },
        "hint": {
         "en": "Fifty is the value of the second chain. Include the factor from the first chain.",
         "zh": "50 只是第二条链的值，还要乘第一条链的结果。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Product: 50/99.",
       "zh": "乘积是 50/99。"
      }
     }
    ]
   }
  ]
 },
 {
  "id": "1.2",
  "title": {
   "en": "Fractions & Decimal Operations",
   "zh": "分数与小数运算"
  },
  "problems": [
   {
    "id": "2012Q4",
    "name": {
     "en": "Crust",
     "zh": "脆饼"
    },
    "title": {
     "en": "Compare a part with the whole",
     "zh": "用部分除以整体"
    },
    "stem": {
     "en": "Peter’s family ordered a 12-slice pizza for dinner. Peter ate one slice and shared another slice equally with his brother Paul. What fraction of the pizza did Peter eat?",
     "zh": "Peter 一家晚餐点了一个切成 12 片的披萨。Peter 吃了 1 片，又和兄弟 Paul 平分了另一片。Peter 吃了整个披萨的几分之几？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan finds the fraction of the whole pizza Peter ate?",
       "zh": "用什么方法能求出 Peter 吃了整个披萨的几分之几？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Find how many slices Peter ate, then divide by 12",
         "zh": "先算 Peter 吃了几片，再除以 12"
        }
       },
       "B": {
        "text": {
         "en": "Divide the slices Peter ate by 2, the number sharing",
         "zh": "把 Peter 吃的片数除以一起分披萨的 2 人"
        },
        "hint": {
         "en": "Two people share one slice. To find a fraction of the whole pizza, use all 12 slices as the whole.",
         "zh": "两人只平分其中 1 片。求占整个披萨的比例时，要把全部 12 片看作整体。"
        }
       },
       "C": {
        "text": {
         "en": "Count both slices as full slices Peter ate",
         "zh": "把两片都算成 Peter 吃的整片"
        },
        "hint": {
         "en": "Peter ate one whole slice. He got only half of the slice he shared with Paul.",
         "zh": "Peter 吃了 1 整片。和 Paul 平分的那一片，他只吃了一半。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Whole pizza = 12 slices. Peter’s share of the second slice = 1/2 slice.",
       "zh": "整个披萨有 12 片。第二片中，Peter 分到了 1/2 片。"
      }
     },
     {
      "prompt": {
       "en": "How many slices did Peter eat altogether?",
       "zh": "Peter 一共吃了几片？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1/2 slice",
         "zh": "1/2 片"
        },
        "hint": {
         "en": "Half a slice is his part of the second slice. Include the whole slice he ate too.",
         "zh": "半片是 Peter 从第二片分到的量，还要加上他吃的那一整片。"
        }
       },
       "B": {
        "text": {
         "en": "2 slices",
         "zh": "2 片"
        },
        "hint": {
         "en": "Count only Peter’s half of the second slice.",
         "zh": "第二片只算 Peter 分到的那一半。"
        }
       },
       "C": {
        "text": {
         "en": "3/2 slices",
         "zh": "3/2 片"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Peter ate 3/2 slices out of 12 slices.",
       "zh": "整个披萨有 12 片，Peter 吃了其中的 3/2 片。"
      }
     },
     {
      "prompt": {
       "en": "What fraction of the whole pizza did Peter eat?",
       "zh": "Peter 吃了整个披萨的几分之几？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1/24",
         "zh": "1/24"
        },
        "hint": {
         "en": "1/24 is the fraction of the pizza in half of one slice. Add the whole slice Peter ate.",
         "zh": "1/24 只对应半片，还要算上 Peter 吃的那一整片。"
        }
       },
       "B": {
        "text": {
         "en": "1/8",
         "zh": "1/8"
        }
       },
       "C": {
        "text": {
         "en": "1/6",
         "zh": "1/6"
        },
        "hint": {
         "en": "1/6 equals 2/12, or two full slices. Divide Peter’s actual 3/2 slices by 12.",
         "zh": "1/6 等于 2/12，表示两整片。Peter 实际吃了 3/2 片，用这个片数除以 12。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Peter ate 1/8 of the pizza.",
       "zh": "Peter 吃了整个披萨的 1/8。"
      }
     }
    ]
   },
   {
    "id": "2024Q2",
    "name": {
     "en": "Ripple",
     "zh": "波波"
    },
    "title": {
     "en": "Write the quotients as decimals",
     "zh": "把分数化成小数再相加"
    },
    "stem": {
     "en": "What is the value of this expression in decimal form?\n44/11 + 110/44 + 44/1100",
     "zh": "把下面算式的结果写成小数。\n44/11 + 110/44 + 44/1100"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which plan makes this sum easy to evaluate in decimal form?",
       "zh": "用什么方法可以方便地求出这个和的小数形式？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Add the numerators and add the denominators",
         "zh": "把分子相加，再把分母相加"
        },
        "hint": {
         "en": "Adding fractions requires a common denominator or an equivalent representation such as decimals.",
         "zh": "分数相加可以先通分，也可以先化成小数。分母不能直接相加。"
        }
       },
       "B": {
        "text": {
         "en": "Replace each denominator with 100 and keep its numerator",
         "zh": "把三个分母都换成 100，分子保持原样"
        },
        "hint": {
         "en": "If you scale a denominator, scale its numerator by the same factor to keep the fraction’s value.",
         "zh": "分母乘或除以多少，分子也要乘或除以同一个数，分数的值才不变。"
        }
       },
       "C": {
        "text": {
         "en": "Evaluate each quotient, then add the results",
         "zh": "先分别算出三个商，再把它们相加"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "44/11 = 4",
       "zh": "44/11 = 4"
      }
     },
     {
      "prompt": {
       "en": "Which decimal equals 110/44?",
       "zh": "110/44 等于哪个小数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2.5",
         "zh": "2.5"
        }
       },
       "B": {
        "text": {
         "en": "0.25",
         "zh": "0.25"
        },
        "hint": {
         "en": "110 is larger than 44, so 110/44 is greater than 1. Divide both numbers by 22 to get 5/2.",
         "zh": "110 大于 44，所以 110/44 大于 1。分子和分母同时除以 22，可以得到 5/2。"
        }
       },
       "C": {
        "text": {
         "en": "2.05",
         "zh": "2.05"
        },
        "hint": {
         "en": "110/44 = 5/2 = 2 + 1/2. Convert the remaining half to tenths.",
         "zh": "110/44 = 5/2 = 2 + 1/2。把剩下的 1/2 化成十分之几。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "110/44 = 2.5",
       "zh": "110/44 = 2.5"
      }
     },
     {
      "prompt": {
       "en": "Which decimal equals 44/1100?",
       "zh": "44/1100 等于哪个小数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0.4",
         "zh": "0.4"
        },
        "hint": {
         "en": "Divide both numbers by 11. The result is 4/100, four hundredths.",
         "zh": "分子和分母同时除以 11，得到 4/100，也就是 4 个百分之一。"
        }
       },
       "B": {
        "text": {
         "en": "0.04",
         "zh": "0.04"
        }
       },
       "C": {
        "text": {
         "en": "0.004",
         "zh": "0.004"
        },
        "hint": {
         "en": "Check the denominator: 1100 ÷ 11 = 100. Put the 4 in the hundredths place.",
         "zh": "检查分母：1100 ÷ 11 = 100。所以 4 应该放在百分位。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "44/1100 = 0.04",
       "zh": "44/1100 = 0.04"
      }
     },
     {
      "prompt": {
       "en": "Line up the decimal points. What is 4 + 2.5 + 0.04?",
       "zh": "把小数点对齐。4 + 2.5 + 0.04 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "6.54",
         "zh": "6.54"
        }
       },
       "B": {
        "text": {
         "en": "6.9",
         "zh": "6.9"
        },
        "hint": {
         "en": "6.9 adds four tenths to 6.5. The last term is four hundredths.",
         "zh": "6.9 相当于把 0.4 加到 6.5 上。最后一项是 0.04，要加在百分位。"
        }
       },
       "C": {
        "text": {
         "en": "6.504",
         "zh": "6.504"
        },
        "hint": {
         "en": "The 4 in 0.04 goes in the hundredths place, immediately after the tenths digit 5.",
         "zh": "0.04 中的 4 在百分位，紧跟在十分位的 5 后面。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "4.00 + 2.50 + 0.04 = 6.54",
       "zh": "4.00 + 2.50 + 0.04 = 6.54"
      }
     }
    ]
   },
   {
    "id": "2000Q2",
    "name": {
     "en": "Flip",
     "zh": "翻翻"
    },
    "title": {
     "en": "Compare a number with its reciprocal",
     "zh": "比较一个数和它的倒数"
    },
    "stem": {
     "en": "Which of these numbers is less than its reciprocal?\nOriginal choices: −2, −1, 0, 1, 2.",
     "zh": "下列哪个数小于它的倒数？\n原题选项：−2，−1，0，1，2。"
    },
    "steps": [
     {
      "prompt": {
       "en": "How should you test the five numbers?",
       "zh": "该怎样检验这五个数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Compare each number n with −n",
         "zh": "把每个数 n 与 −n 比较"
        },
        "hint": {
         "en": "−n is the opposite of n. A nonzero number multiplied by its reciprocal gives 1.",
         "zh": "−n 是 n 的相反数。一个非零数乘以它的倒数，乘积是 1。"
        }
       },
       "B": {
        "text": {
         "en": "Compare each nonzero number n with 1/n",
         "zh": "把每个非零数 n 与 1/n 比较"
        }
       },
       "C": {
        "text": {
         "en": "Use 0 as its own reciprocal and test all five",
         "zh": "把 0 当作它自己的倒数，再检验五个数"
        },
        "hint": {
         "en": "Zero times any number is zero, so no number can multiply by zero to give 1.",
         "zh": "零乘任何数都等于零，因此找不到一个数乘以零得到 1。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Test n < 1/n for n ≠ 0.",
       "zh": "对非零的 n，检验 n < 1/n。"
      }
     },
     {
      "prompt": {
       "en": "Which three original choices can you rule out because the reciprocal is equal or undefined?",
       "zh": "哪三个原题选项可以排除，因为它们等于自己的倒数，或没有倒数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "−2, 0, and 2",
         "zh": "−2、0 和 2"
        },
        "hint": {
         "en": "Zero is out, but the reciprocals of −2 and 2 have magnitude 1/2, different from 2.",
         "zh": "零可以排除；−2 和 2 的倒数的绝对值都是 1/2，与 2 不同。"
        }
       },
       "B": {
        "text": {
         "en": "−1, 1, and 2",
         "zh": "−1、1 和 2"
        },
        "hint": {
         "en": "The reciprocals of −1 and 1 equal the original numbers. Compare 1/2 with 2, and remember that 1/0 is undefined.",
         "zh": "−1 和 1 分别等于自己的倒数。再比较 1/2 与 2，注意 1/0 没有定义。"
        }
       },
       "C": {
        "text": {
         "en": "−1, 0, and 1",
         "zh": "−1、0 和 1"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The remaining numbers to compare are −2 and 2.",
       "zh": "还要比较的两个数是 −2 和 2。"
      }
     },
     {
      "prompt": {
       "en": "What are the reciprocals of −2 and 2, in that order?",
       "zh": "−2 和 2 的倒数分别是什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "−1/2 and 1/2",
         "zh": "−1/2 和 1/2"
        }
       },
       "B": {
        "text": {
         "en": "1/2 and −1/2",
         "zh": "1/2 和 −1/2"
        },
        "hint": {
         "en": "For each pair, the signs must match so the product is positive 1.",
         "zh": "每个数与它的倒数同号，乘积才会等于正的 1。"
        }
       },
       "C": {
        "text": {
         "en": "−2 and 2",
         "zh": "−2 和 2"
        },
        "hint": {
         "en": "Find 1 ÷ (−2) and 1 ÷ 2. Squaring either original number gives 4 instead of 1.",
         "zh": "分别计算 1 ÷ (−2) 和 1 ÷ 2。这两个原数各自平方都等于 4。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Compare −2 with −1/2, and 2 with 1/2.",
       "zh": "比较 −2 与 −1/2，再比较 2 与 1/2。"
      }
     },
     {
      "prompt": {
       "en": "Which original choice is less than its reciprocal?",
       "zh": "哪个原题选项小于它的倒数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "On the number line, 2 lies to the right of 1/2. The question asks for a number on the left of its reciprocal.",
         "zh": "在数轴上，2 在 1/2 的右边。题目要找的是位于自己倒数左边的数。"
        }
       },
       "B": {
        "text": {
         "en": "−2",
         "zh": "−2"
        }
       },
       "C": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "A reciprocal must multiply by the original number to give 1. Multiplying by 0 can never give 1.",
         "zh": "一个数与它的倒数相乘必须等于 1。零乘任何数都无法得到 1。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "−2 is less than its reciprocal.",
       "zh": "−2 小于它的倒数。"
      }
     }
    ]
   },
   {
    "id": "2005Q6",
    "name": {
     "en": "Digit",
     "zh": "数豆"
    },
    "title": {
     "en": "Compare digits by place value",
     "zh": "逐位比较小数大小"
    },
    "stem": {
     "en": "Suppose d is a digit. For how many values of d is 2.00d5 > 2.005?",
     "zh": "设 d 是一个数字。能使 2.00d5 > 2.005 成立的 d 有多少个？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How should you line up the two decimals before comparing them?",
       "zh": "比较两个小数前，怎样把它们的数位对齐？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Rewrite 2.005 as 2.0005",
         "zh": "把 2.005 改写成 2.0005"
        },
        "hint": {
         "en": "Inserting a zero before 5 moves the 5 to a different place. Put a zero at the right end instead.",
         "zh": "在 5 前面插入 0 会改变 5 的数位。可以在最右边添 0。"
        }
       },
       "B": {
        "text": {
         "en": "Rewrite 2.005 as 2.0050 and compare from left to right",
         "zh": "把 2.005 写成 2.0050，再从左往右逐位比较"
        }
       },
       "C": {
        "text": {
         "en": "Compare only the last digit of each written number",
         "zh": "只比较两个数写出来的最后一位"
        },
        "hint": {
         "en": "The last digits shown in 2.00d5 and 2.005 sit in different places. Line up the decimal points first.",
         "zh": "2.00d5 和 2.005 写出来的最后一位不在同一个数位。先把小数点对齐。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Line up 2.00d5 and 2.0050.",
       "zh": "把 2.00d5 和 2.0050 按数位对齐。"
      }
     },
     {
      "prompt": {
       "en": "At the first place that could differ, which digits do you compare?",
       "zh": "来到第一处可能不同的数位时，要比较哪两个数字？"
      },
      "options": {
       "A": {
        "text": {
         "en": "d and 5 in the thousandths place",
         "zh": "千分位的 d 和 5"
        }
       },
       "B": {
        "text": {
         "en": "5 and 0 in the ten-thousandths place",
         "zh": "万分位的 5 和 0"
        },
        "hint": {
         "en": "Compare the thousandths digits d and 5 first. The final digits matter only if those digits tie.",
         "zh": "先比较千分位的 d 和 5。它们相等时，才比较最后一位。"
        }
       },
       "C": {
        "text": {
         "en": "0 and 0 in the hundredths place",
         "zh": "百分位的 0 和 0"
        },
        "hint": {
         "en": "The hundredths digits are always equal. Look one place to the right.",
         "zh": "百分位都一定是 0，要再向右看一位。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "If d > 5, the inequality holds. If d < 5, it fails. Check the tie d = 5 next.",
       "zh": "d > 5 时不等式成立，d < 5 时不成立。接下来检查 d = 5 的情况。"
      }
     },
     {
      "prompt": {
       "en": "If d = 5, how does 2.0055 compare with 2.0050?",
       "zh": "如果 d = 5，2.0055 和 2.0050 谁更大？"
      },
      "options": {
       "A": {
        "text": {
         "en": "They are equal",
         "zh": "两数相等"
        },
        "hint": {
         "en": "The numbers agree through the thousandths. Compare 5 and 0 in the next place.",
         "zh": "两数到千分位都相同，再比较下一位的 5 和 0。"
        }
       },
       "B": {
        "text": {
         "en": "2.0055 is smaller",
         "zh": "2.0055 更小"
        },
        "hint": {
         "en": "At the first differing place, the left number has 5 and the right number has 0.",
         "zh": "第一处不同的数位上，左边是 5，右边是 0。"
        }
       },
       "C": {
        "text": {
         "en": "2.0055 is larger",
         "zh": "2.0055 更大"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The inequality holds when d = 5 or d > 5.",
       "zh": "d = 5 或 d > 5 时，不等式成立。"
      }
     },
     {
      "prompt": {
       "en": "How many digits d satisfy the inequality?",
       "zh": "有多少个数字 d 能使不等式成立？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "Counting 6, 7, 8 and 9 gives four digits. Include d = 5 because its last digit wins the tie.",
         "zh": "6、7、8、9 一共是 4 个。d = 5 时，比较最后一位后也成立，所以要把 5 算进去。"
        }
       },
       "B": {
        "text": {
         "en": "5",
         "zh": "5"
        }
       },
       "C": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "Start at 5 and stop at 9. A digit can be any integer from 0 through 9.",
         "zh": "从 5 开始数，到 9 为止。数字 d 只能是 0 到 9 之间的整数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Five digits work: 5, 6, 7, 8 and 9.",
       "zh": "共有 5 个数字符合条件：5、6、7、8、9。"
      }
     }
    ]
   },
   {
    "id": "2019Q3",
    "name": {
     "en": "Overone",
     "zh": "盈一"
    },
    "title": {
     "en": "Compare the parts above 1",
     "zh": "比较超过 1 的部分"
    },
    "stem": {
     "en": "Which of the following is the correct order of the fractions 15/11, 19/15, and 17/13, from least to greatest?",
     "zh": "把分数 15/11、19/15 和 17/13 从小到大排列，正确的顺序是什么？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What do you notice when you subtract each denominator from its numerator?",
       "zh": "分别用分子减去分母，会发现什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "The differences are 4, 6, and 8",
         "zh": "三个差依次是 4、6、8"
        },
        "hint": {
         "en": "Match each numerator with its own denominator. For the second fraction, calculate 19 − 15.",
         "zh": "每个分子要减去同一个分数里的分母。第二个分数应计算 19 − 15。"
        }
       },
       "B": {
        "text": {
         "en": "The differences are all 2",
         "zh": "三个差都是 2"
        },
        "hint": {
         "en": "The denominators 11, 13, and 15 are spaced by 2 once sorted. Here the first subtraction is 15 − 11.",
         "zh": "分母 11、13、15 按大小排列后间隔是 2。这一步先计算 15 − 11。"
        }
       },
       "C": {
        "text": {
         "en": "The differences are all 4",
         "zh": "三个差都是 4"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Every fraction has the form (denominator + 4) / denominator.",
       "zh": "三个分数都可以写成（分母 + 4）÷ 分母。"
      }
     },
     {
      "prompt": {
       "en": "How can you split 15/11 into 1 plus a fraction?",
       "zh": "怎样把 15/11 拆成 1 加一个分数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1 + 4/11",
         "zh": "1 + 4/11"
        }
       },
       "B": {
        "text": {
         "en": "1 + 4/15",
         "zh": "1 + 4/15"
        },
        "hint": {
         "en": "The denominator stays 11 when you split 15/11 into 11/11 and the leftover part.",
         "zh": "把 15/11 拆成 11/11 与剩余部分时，分母仍然是 11。"
        }
       },
       "C": {
        "text": {
         "en": "1 + 11/4",
         "zh": "1 + 11/4"
        },
        "hint": {
         "en": "The leftover numerator is 4, and the whole was split into 11 equal parts.",
         "zh": "剩余的分子是 4，整体仍被分成 11 等份。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Compare the parts above 1: 4/11, 4/15, and 4/13.",
       "zh": "接下来比较超过 1 的部分：4/11、4/15 和 4/13。"
      }
     },
     {
      "prompt": {
       "en": "Which order puts these three parts above 1 from least to greatest?",
       "zh": "哪个选项把三个超过 1 的部分从小到大排好了？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4/11 < 4/13 < 4/15",
         "zh": "4/11 < 4/13 < 4/15"
        },
        "hint": {
         "en": "If the same whole is divided into 15 equal parts rather than 11, each part is smaller. You are taking four parts either way.",
         "zh": "把同样大的整体分成 15 等份时，每份比分成 11 等份时小。两个分数都取四份。"
        }
       },
       "B": {
        "text": {
         "en": "4/15 < 4/13 < 4/11",
         "zh": "4/15 < 4/13 < 4/11"
        }
       },
       "C": {
        "text": {
         "en": "4/13 < 4/15 < 4/11",
         "zh": "4/13 < 4/15 < 4/11"
        },
        "hint": {
         "en": "Compare the first two denominators. A fifteenth of a whole is smaller than a thirteenth.",
         "zh": "比较前两个分数的分母。十五分之一比十三分之一小。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The parts above 1 are ordered 4/15 < 4/13 < 4/11.",
       "zh": "超过 1 的部分按从小到大排列是 4/15 < 4/13 < 4/11。"
      }
     },
     {
      "prompt": {
       "en": "Add 1 back to each part. What is the order of the original fractions?",
       "zh": "每个部分都加回 1。原来的三个分数应该怎样排列？"
      },
      "options": {
       "A": {
        "text": {
         "en": "15/11 < 17/13 < 19/15",
         "zh": "15/11 < 17/13 < 19/15"
        },
        "hint": {
         "en": "Adding the same amount to every number preserves the order. The smallest part above 1 is 4/15.",
         "zh": "给每个数加上相同的量，大小顺序不变。超过 1 最少的是 4/15。"
        }
       },
       "B": {
        "text": {
         "en": "19/15 < 15/11 < 17/13",
         "zh": "19/15 < 15/11 < 17/13"
        },
        "hint": {
         "en": "The middle part is 4/13. Match it with the original fraction whose denominator is 13.",
         "zh": "中间的部分是 4/13。找出原题中分母是 13 的分数。"
        }
       },
       "C": {
        "text": {
         "en": "19/15 < 17/13 < 15/11",
         "zh": "19/15 < 17/13 < 15/11"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "19/15 < 17/13 < 15/11",
       "zh": "19/15 < 17/13 < 15/11"
      }
     }
    ]
   },
   {
    "id": "2012Q20",
    "name": {
     "en": "Gapguard",
     "zh": "差距守卫"
    },
    "title": {
     "en": "Compare the gaps below 1",
     "zh": "比较分数离 1 的差"
    },
    "stem": {
     "en": "What is the correct ordering of the three numbers 5/19, 7/21, and 9/23, in increasing order?",
     "zh": "把 5/19、7/21 和 9/23 从小到大排列，正确的顺序是什么？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How much larger is the denominator than the numerator in each fraction?",
       "zh": "每个分数的分母都比分子大多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "14 in all three fractions",
         "zh": "三个分数的差都是 14"
        }
       },
       "B": {
        "text": {
         "en": "2 in all three fractions",
         "zh": "三个分数的差都是 2"
        },
        "hint": {
         "en": "The numerators rise by 2 from one fraction to the next. Look within the first fraction and calculate 19 − 5.",
         "zh": "相邻两个分数的分子增加了 2。这一步要在同一个分数内计算，例如 19 − 5。"
        }
       },
       "C": {
        "text": {
         "en": "24, 28, and 32, respectively",
         "zh": "差依次是 24、28、32"
        },
        "hint": {
         "en": "Those are sums. To find how much larger the denominator is, subtract the numerator from it.",
         "zh": "这些是分子与分母的和。要找分母比分子大多少，应当用分母减分子。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Each numerator equals its denominator minus 14.",
       "zh": "每个分子都等于分母减去 14。"
      }
     },
     {
      "prompt": {
       "en": "How can you write 5/19 as 1 minus a fraction?",
       "zh": "怎样把 5/19 写成 1 减一个分数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1 − 5/19",
         "zh": "1 − 5/19"
        },
        "hint": {
         "en": "1 is 19/19. Taking away 5 nineteenths leaves 14 nineteenths. Find what you need to take away to leave 5 nineteenths.",
         "zh": "1 等于 19/19。减去十九分之五会剩下十九分之十四。想想应减去多少，才会剩下十九分之五。"
        }
       },
       "B": {
        "text": {
         "en": "1 − 14/5",
         "zh": "1 − 14/5"
        },
        "hint": {
         "en": "Start with 19/19 and keep the denominator at 19 when you subtract.",
         "zh": "从 19/19 开始，减去的分数也应该以 19 为分母。"
        }
       },
       "C": {
        "text": {
         "en": "1 − 14/19",
         "zh": "1 − 14/19"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The gaps below 1 are 14/19, 14/21, and 14/23, respectively.",
       "zh": "这三个分数到 1 的差分别是 14/19、14/21 和 14/23。"
      }
     },
     {
      "prompt": {
       "en": "What is the order of the gaps from greatest to least?",
       "zh": "这些差从大到小应该怎样排列？"
      },
      "options": {
       "A": {
        "text": {
         "en": "14/23 > 14/21 > 14/19",
         "zh": "14/23 > 14/21 > 14/19"
        },
        "hint": {
         "en": "When the same whole is divided into 23 parts instead of 19, each part is smaller. Both fractions take 14 of their parts.",
         "zh": "把同样大的整体分成 23 等份时，每份比分成 19 等份时小。这两个分数都取 14 份。"
        }
       },
       "B": {
        "text": {
         "en": "14/19 > 14/21 > 14/23",
         "zh": "14/19 > 14/21 > 14/23"
        }
       },
       "C": {
        "text": {
         "en": "14/21 > 14/19 > 14/23",
         "zh": "14/21 > 14/19 > 14/23"
        },
        "hint": {
         "en": "A nineteenth is larger than a twenty-first, so taking 14 nineteenths gives the larger gap.",
         "zh": "十九分之一比二十一分之一大，所以取 14 个十九分之一，得到的差更大。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Largest to smallest gap: 14/19 > 14/21 > 14/23.",
       "zh": "差从大到小排列：14/19 > 14/21 > 14/23。"
      }
     },
     {
      "prompt": {
       "en": "When each gap is subtracted from 1, how does the order change?",
       "zh": "用 1 分别减去这些差时，大小顺序会怎样变化？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It reverses. The largest gap gives the smallest original fraction.",
         "zh": "顺序反过来。减去的差最大，得到的原分数最小。"
        }
       },
       "B": {
        "text": {
         "en": "It stays the same. The largest gap gives the largest original fraction.",
         "zh": "顺序不变。减去的差最大，得到的原分数也最大。"
        },
        "hint": {
         "en": "Start with the same 1 each time. Taking away more leaves less.",
         "zh": "每次都是从 1 开始。减去的量越多，剩下的就越少。"
        }
       },
       "C": {
        "text": {
         "en": "All three results become equal because they start at 1.",
         "zh": "因为都从 1 开始，所以三个结果相等。"
        },
        "hint": {
         "en": "The starting value is the same, but the amounts you take away are different.",
         "zh": "起始值相同，但每次减去的量不同。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Increasing fraction order comes from decreasing gap order.",
       "zh": "按差从大到小排列，对应的原分数就从小到大排列。"
      }
     },
     {
      "prompt": {
       "en": "Which is the increasing order of the original fractions?",
       "zh": "原来的三个分数从小到大应该怎样排列？"
      },
      "options": {
       "A": {
        "text": {
         "en": "9/23 < 7/21 < 5/19",
         "zh": "9/23 < 7/21 < 5/19"
        },
        "hint": {
         "en": "9/23 has the smallest gap below 1. Taking away the least leaves the largest original fraction.",
         "zh": "9/23 到 1 的差最小。从 1 减去的量最少，剩下的原分数最大。"
        }
       },
       "B": {
        "text": {
         "en": "5/19 < 9/23 < 7/21",
         "zh": "5/19 < 9/23 < 7/21"
        },
        "hint": {
         "en": "Between 14/21 and 14/23, 14/21 is larger. Subtracting it from 1 leaves less.",
         "zh": "14/21 比 14/23 大。从 1 减去 14/21 后，剩下的量较小。"
        }
       },
       "C": {
        "text": {
         "en": "5/19 < 7/21 < 9/23",
         "zh": "5/19 < 7/21 < 9/23"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "5/19 < 7/21 < 9/23",
       "zh": "5/19 < 7/21 < 9/23"
      }
     }
    ]
   }
  ]
 },
 {
  "id": "4.1",
  "title": {
   "en": "Divisibility & Prime Factors",
   "zh": "整除与质因数"
  },
  "problems": [
   {
    "id": "2003Q2",
    "name": {
     "en": "Pebble",
     "zh": "石粒"
    },
    "title": {
     "en": "Look for the smallest prime factor",
     "zh": "从最小的质因数入手"
    },
    "stem": {
     "en": "Which of these numbers has the smallest prime factor? 55, 57, 58, 59, or 61.",
     "zh": "55、57、58、59、61 中，哪个数含有最小的质因数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which prime should you check first?",
       "zh": "应该先检查哪个质数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1",
         "zh": "1"
        },
        "hint": {
         "en": "A prime has exactly two positive divisors. Count the divisors of 1.",
         "zh": "质数恰好有两个正因数。数一数 1 有几个正因数。"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        }
       },
       "C": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "3 is prime. Check whether a smaller whole number also has exactly two positive divisors.",
         "zh": "3 是质数。看看比 3 小的整数中，是否也有恰好两个正因数的数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The smallest prime is 2.",
       "zh": "最小的质数是 2。"
      }
     },
     {
      "prompt": {
       "en": "Which test tells you that 2 is a factor?",
       "zh": "用什么方法能判断一个数有因数 2？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Its ones digit is even",
         "zh": "个位数字是偶数"
        }
       },
       "B": {
        "text": {
         "en": "Its digits add to an even number",
         "zh": "各位数字相加得到偶数"
        },
        "hint": {
         "en": "Try 11. Its digits add to 2, but 11 is odd. Look at the ones digit.",
         "zh": "试试 11。各位数字和是 2，但 11 是奇数。看看个位。"
        }
       },
       "C": {
        "text": {
         "en": "Its tens digit is even",
         "zh": "十位数字是偶数"
        },
        "hint": {
         "en": "Both 21 and 22 have tens digit 2. Only one is divisible by 2.",
         "zh": "21 和 22 的十位都是 2，但只有一个数能被 2 整除。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "An even ones digit gives the prime factor 2.",
       "zh": "个位是偶数的数一定有质因数 2。"
      }
     },
     {
      "prompt": {
       "en": "Which listed number has 2 as a factor?",
       "zh": "给出的数中，哪个数有因数 2？"
      },
      "options": {
       "A": {
        "text": {
         "en": "55",
         "zh": "55"
        },
        "hint": {
         "en": "55 ends in 5 and has prime factor 5. Look for an even number.",
         "zh": "55 的个位是 5，所以它有质因数 5。看看哪个数是偶数。"
        }
       },
       "B": {
        "text": {
         "en": "57",
         "zh": "57"
        },
        "hint": {
         "en": "57 has prime factor 3 because its digits sum to 12. The winning factor is even smaller.",
         "zh": "57 的各位数字和是 12，所以有质因数 3。题目要找比 3 更小的质因数。"
        }
       },
       "C": {
        "text": {
         "en": "58",
         "zh": "58"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "58 = 2 × 29",
       "zh": "58 = 2 × 29"
      }
     }
    ]
   },
   {
    "id": "2007Q3",
    "name": {
     "en": "Pip",
     "zh": "籽籽"
    },
    "title": {
     "en": "Add distinct prime factors",
     "zh": "不同的质因数各加一次"
    },
    "stem": {
     "en": "What is the sum of the two smallest prime factors of 250?",
     "zh": "250 的两个最小质因数之和是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which smallest prime divides 250?",
       "zh": "能整除 250 的最小质数是哪个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2",
         "zh": "2"
        }
       },
       "B": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "The digits of 250 add to 7, which is not a multiple of 3.",
         "zh": "250 的各位数字和是 7，不是 3 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "5 does divide 250. The last digit is even, so a smaller prime divides it too.",
         "zh": "5 确实能整除 250。它的个位是偶数，还有一个更小的质数可以整除它。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "250 = 2 × 125",
       "zh": "250 = 2 × 125"
      }
     },
     {
      "prompt": {
       "en": "Which product breaks 125 into primes?",
       "zh": "哪个算式把 125 完全分解成了质因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "5 × 25",
         "zh": "5 × 25"
        },
        "hint": {
         "en": "25 divides further into two factors of 5.",
         "zh": "25 还可以分解成两个 5。"
        }
       },
       "B": {
        "text": {
         "en": "5 × 5 × 5",
         "zh": "5 × 5 × 5"
        }
       },
       "C": {
        "text": {
         "en": "5 × 5",
         "zh": "5 × 5"
        },
        "hint": {
         "en": "Five times five is only 25. Include another factor.",
         "zh": "两个 5 相乘只有 25，还要再乘一个因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "250 = 2 × 5³",
       "zh": "250 = 2 × 5³"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of the two different primes?",
       "zh": "这两个不同的质因数之和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "10",
         "zh": "10"
        },
        "hint": {
         "en": "10 is the product of 2 and 5. The question asks for their sum.",
         "zh": "10 是 2 和 5 的乘积。这里要计算的是它们的和。"
        }
       },
       "B": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "The prime 5 appears more than once in the product, but it is only one distinct prime.",
         "zh": "分解式中有多个 5，但作为不同的质因数，5 只算一次。"
        }
       },
       "C": {
        "text": {
         "en": "7",
         "zh": "7"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "2 + 5 = 7",
       "zh": "2 + 5 = 7"
      }
     }
    ]
   },
   {
    "id": "2014Q8",
    "name": {
     "en": "Zip",
     "zh": "小链"
    },
    "title": {
     "en": "Use the divisibility test for 11",
     "zh": "用 11 的整除判定"
    },
    "stem": {
     "en": "Eleven middle school math club members each contributed the same whole-dollar amount to pay a guest speaker. The total was $1A2. What is the missing digit A?",
     "zh": "中学数学俱乐部的 11 名成员各付相同的整美元数，邀请一位嘉宾演讲。总金额为 1A2 美元。缺失的数字 A 是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What must be true of the total 1A2?",
       "zh": "总金额 1A2 一定满足什么条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It must be a multiple of 10",
         "zh": "一定是 10 的倍数"
        },
        "hint": {
         "en": "The group size is 11. Equal whole-dollar shares make the total a multiple of that size.",
         "zh": "有 11 名成员。每份都是相同的整数美元，所以总金额是人数的倍数。"
        }
       },
       "B": {
        "text": {
         "en": "It must equal 11",
         "zh": "一定等于 11"
        },
        "hint": {
         "en": "11 tells you the number of contributions; the total is 11 times one contribution.",
         "zh": "11 是付款人数。总金额等于每人支付的金额乘 11。"
        }
       },
       "C": {
        "text": {
         "en": "It must be a multiple of 11",
         "zh": "一定是 11 的倍数"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The total 1A2 is divisible by 11.",
       "zh": "总金额 1A2 能被 11 整除。"
      }
     },
     {
      "prompt": {
       "en": "Which digit expression should be a multiple of 11?",
       "zh": "用哪一个数字算式检验能否被 11 整除？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1 − A + 2",
         "zh": "1 − A + 2"
        }
       },
       "B": {
        "text": {
         "en": "1 + A + 2",
         "zh": "1 + A + 2"
        },
        "hint": {
         "en": "Adding all the digits is useful for divisibility by 3 or 9. For 11, alternate the signs.",
         "zh": "各位数字直接相加可用来判断 3 或 9 的整除。判断 11 时要让符号正负交替。"
        }
       },
       "C": {
        "text": {
         "en": "1 − A − 2",
         "zh": "1 − A − 2"
        },
        "hint": {
         "en": "The hundreds and ones positions have the same sign in an alternating sum.",
         "zh": "在交替和中，百位和个位的符号相同。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "3 − A must be a multiple of 11.",
       "zh": "3 − A 必须是 11 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "Which digit A makes 3 − A a multiple of 11?",
       "zh": "A 取哪个数字时，3 − A 是 11 的倍数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "Putting 0 in gives 3. The only multiple of 11 from −6 through 3 is 0.",
         "zh": "代入 0 会得到 3。从 −6 到 3，只有 0 是 11 的倍数。"
        }
       },
       "B": {
        "text": {
         "en": "3",
         "zh": "3"
        }
       },
       "C": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "Putting 4 in gives −1. Look for the digit that makes the expression zero.",
         "zh": "代入 4 会得到 −1。找出让这个算式等于零的数字。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "A = 3",
       "zh": "A = 3"
      }
     }
    ]
   },
   {
    "id": "2016Q9",
    "name": {
     "en": "Cluster",
     "zh": "积团"
    },
    "title": {
     "en": "Separate repeated and distinct prime factors",
     "zh": "区分重复的质因数与不同的质因数"
    },
    "stem": {
     "en": "What is the sum of the distinct prime integer divisors of 2016?",
     "zh": "2016 的所有不同质因数之和是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Keep dividing 2016 by 2 while the quotient is even. Which odd number remains?",
       "zh": "只要商是偶数，就继续把 2016 除以 2。最后剩下哪个奇数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "126",
         "zh": "126"
        },
        "hint": {
         "en": "126 is still even. Divide by 2 once more.",
         "zh": "126 还是偶数，可以再除以 2。"
        }
       },
       "B": {
        "text": {
         "en": "63",
         "zh": "63"
        }
       },
       "C": {
        "text": {
         "en": "21",
         "zh": "21"
        },
        "hint": {
         "en": "Getting from 63 to 21 uses division by 3. This step removes only factors of 2.",
         "zh": "从 63 到 21 要除以 3。这一步只去掉因数 2。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "2016 = 2⁵ × 63",
       "zh": "2016 = 2⁵ × 63"
      }
     },
     {
      "prompt": {
       "en": "Which primes divide 63?",
       "zh": "63 有哪些质因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "9 and 7",
         "zh": "9 和 7"
        },
        "hint": {
         "en": "9 divides 63 but is composite. Break 9 into primes.",
         "zh": "9 是 63 的因数，但 9 是合数。把 9 继续分解。"
        }
       },
       "B": {
        "text": {
         "en": "3 and 21",
         "zh": "3 和 21"
        },
        "hint": {
         "en": "21 divides into 3 × 7. Include each different prime.",
         "zh": "21 还可分解为 3 × 7。把不同的质数分别列出。"
        }
       },
       "C": {
        "text": {
         "en": "3 and 7",
         "zh": "3 和 7"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "2016 = 2⁵ × 3² × 7",
       "zh": "2016 = 2⁵ × 3² × 7"
      }
     },
     {
      "prompt": {
       "en": "Add each different prime factor once. What is the sum?",
       "zh": "每个不同的质因数各加一次。和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "12",
         "zh": "12"
        }
       },
       "B": {
        "text": {
         "en": "18",
         "zh": "18"
        },
        "hint": {
         "en": "18 uses 9 in place of 3. The prime itself is 3.",
         "zh": "18 把 3² 算成了 9。要加的是质数 3 本身。"
        }
       },
       "C": {
        "text": {
         "en": "23",
         "zh": "23"
        },
        "hint": {
         "en": "23 adds repeated copies of 2 and 3. Count each prime just once.",
         "zh": "23 把重复出现的 2 和 3 都加了进去。每种质数只加一次。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "2 + 3 + 7 = 12",
       "zh": "2 + 3 + 7 = 12"
      }
     }
    ]
   },
   {
    "id": "2018Q7",
    "name": {
     "en": "Orbit",
     "zh": "小环"
    },
    "title": {
     "en": "Find a missing digit before dividing",
     "zh": "先补齐数字，再求余数"
    },
    "stem": {
     "en": "The five-digit number 2018U is divisible by 9. What is its remainder when divided by 8?",
     "zh": "五位数 2018U 能被 9 整除。这个数除以 8 的余数是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What must be a multiple of 9?",
       "zh": "哪个量必须是 9 的倍数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "9 + U",
         "zh": "9 + U"
        },
        "hint": {
         "en": "Add every known digit: 2 + 0 + 1 + 8.",
         "zh": "把所有已知的数字相加：2 + 0 + 1 + 8。"
        }
       },
       "B": {
        "text": {
         "en": "11 + U",
         "zh": "11 + U"
        }
       },
       "C": {
        "text": {
         "en": "U",
         "zh": "U"
        },
        "hint": {
         "en": "To test divisibility by 9, include all five digits.",
         "zh": "判断 9 的整除时，要把五个位上的数字全部相加。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "11 + U is a multiple of 9.",
       "zh": "11 + U 是 9 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "The digit sum is between 11 and 20. What is U?",
       "zh": "各位数字和在 11 到 20 之间。U 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "7",
         "zh": "7"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "11 + 8 = 19. Check the nearby multiple of 9.",
         "zh": "11 + 8 = 19。找找相邻的 9 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "11 + 9 = 20. The digit sum itself must be divisible by 9.",
         "zh": "11 + 9 = 20。要能被 9 整除的是整个数字和。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The five-digit number is 20187.",
       "zh": "这个五位数是 20187。"
      }
     },
     {
      "prompt": {
       "en": "What is the remainder when 20187 is divided by 8?",
       "zh": "20187 除以 8 的余数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1",
         "zh": "1"
        },
        "hint": {
         "en": "The last three digits, 187, control the remainder because 1000 is a multiple of 8. Compare 187 to 8 × 23.",
         "zh": "因为 1000 是 8 的倍数，所以只需要看末三位 187。比较 187 和 8 × 23。"
        }
       },
       "B": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "192 is above 187. Subtract the largest multiple of 8 below 187 instead.",
         "zh": "192 比 187 大。求余数时，用 187 减去不超过它的最大 8 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "3",
         "zh": "3"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "20187 = 8 × 2523 + 3",
       "zh": "20187 = 8 × 2523 + 3"
      }
     }
    ]
   },
   {
    "id": "2000Q11",
    "name": {
     "en": "Ticker",
     "zh": "数轮"
    },
    "title": {
     "en": "Count divisibility by the ones digit",
     "zh": "按个位数字的整除条件分类计数"
    },
    "stem": {
     "en": "The number 64 is divisible by its ones digit, 4. How many whole numbers between 10 and 50 are divisible by their own ones digit?",
     "zh": "64 能被它的个位数字 4 整除。10 与 50 之间有多少个整数能被自己的个位数字整除？"
    },
    "steps": [
     {
      "prompt": {
       "en": "The tens digit is t and the nonzero ones digit is d. Which test replaces checking 10t + d?",
       "zh": "十位是 t，个位是非零数字 d。要判断 d 能否整除 10t + d，可以改为检查什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Check whether d divides 10t",
         "zh": "检查 d 能否整除 10t"
        }
       },
       "B": {
        "text": {
         "en": "Check whether d divides t",
         "zh": "检查 d 能否整除 t"
        },
        "hint": {
         "en": "The tens digit t contributes 10t to the number. Subtracting the ones digit leaves 10t.",
         "zh": "十位数字 t 在原数中表示 10t。减去个位数字后，还剩 10t。"
        }
       },
       "C": {
        "text": {
         "en": "Check whether d divides 10",
         "zh": "检查 d 能否整除 10"
        },
        "hint": {
         "en": "The tens digit can be 1, 2, 3, or 4. The multiple of ten depends on it.",
         "zh": "十位可以是 1、2、3、4。剩下的整十数取决于十位。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "For each t, count one-digit divisors of 10t.",
       "zh": "对每个 t，数出 10t 有几个一位数的正因数。"
      }
     },
     {
      "prompt": {
       "en": "How many valid ones digits are there in the teens and in the twenties, respectively?",
       "zh": "十几和二十几中，各有多少种符合要求的个位数字？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4 and 5",
         "zh": "4 个和 5 个"
        },
        "hint": {
         "en": "List only divisors from 1 through 9. The divisor 10 cannot be a digit.",
         "zh": "只列出 1 到 9 的因数。10 不能作为个位数字。"
        }
       },
       "B": {
        "text": {
         "en": "3 and 4",
         "zh": "3 个和 4 个"
        }
       },
       "C": {
        "text": {
         "en": "3 and 3",
         "zh": "3 个和 3 个"
        },
        "hint": {
         "en": "The number 20 has a one-digit divisor that does not divide 10. Try 4.",
         "zh": "20 有一个 10 没有的一位数因数。试试 4。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Teens contribute 3 numbers. Twenties contribute 4.",
       "zh": "十几贡献 3 个数，二十几贡献 4 个数。"
      }
     },
     {
      "prompt": {
       "en": "How many valid ones digits are there in the thirties and in the forties, respectively?",
       "zh": "三十几和四十几中，各有多少种符合要求的个位数字？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4 and 5",
         "zh": "4 个和 5 个"
        },
        "hint": {
         "en": "For 30, remember that 6 also divides 30 because 6 × 5 = 30.",
         "zh": "数 30 的因数时，别漏掉 6，因为 6 × 5 = 30。"
        }
       },
       "B": {
        "text": {
         "en": "5 and 4",
         "zh": "5 个和 4 个"
        },
        "hint": {
         "en": "For 40, include 8 because 8 × 5 = 40.",
         "zh": "数 40 的因数时，把 8 也算进去，因为 8 × 5 = 40。"
        }
       },
       "C": {
        "text": {
         "en": "5 and 5",
         "zh": "5 个和 5 个"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Thirties and forties each contribute 5 numbers.",
       "zh": "三十几和四十几各贡献 5 个数。"
      }
     },
     {
      "prompt": {
       "en": "What is the total across the four groups?",
       "zh": "把四组加起来，一共有多少个数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "17",
         "zh": "17"
        }
       },
       "B": {
        "text": {
         "en": "16",
         "zh": "16"
        },
        "hint": {
         "en": "Use both groups of 5. The four group sizes are 3, 4, 5, and 5.",
         "zh": "两组 5 都要加。四组的数量分别是 3、4、5、5。"
        }
       },
       "C": {
        "text": {
         "en": "18",
         "zh": "18"
        },
        "hint": {
         "en": "Check each group count. The teens contribute 3, and an ending digit of zero never qualifies.",
         "zh": "核对每组数量。十几只贡献 3 个，而且个位为 0 的数不符合条件。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "3 + 4 + 5 + 5 = 17",
       "zh": "3 + 4 + 5 + 5 = 17"
      }
     }
    ]
   },
   {
    "id": "2005Q18",
    "name": {
     "en": "Stride",
     "zh": "步步"
    },
    "title": {
     "en": "Count multiples between inclusive endpoints",
     "zh": "确定首尾倍数后计数"
    },
    "stem": {
     "en": "How many three-digit numbers are divisible by 13?",
     "zh": "有多少个三位数能被 13 整除？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is the smallest integer k for which 13k has three digits?",
       "zh": "使 13k 成为三位数的最小整数 k 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "7",
         "zh": "7"
        },
        "hint": {
         "en": "13 × 7 = 91, which still has two digits.",
         "zh": "13 × 7 = 91，还是两位数。"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        }
       },
       "C": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "Try decreasing the multiplier by 1. The product remains at least 100.",
         "zh": "把乘数减 1 试试。乘积仍不小于 100。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "13 × 8 = 104",
       "zh": "13 × 8 = 104"
      }
     },
     {
      "prompt": {
       "en": "What is the largest integer k for which 13k is at most 999?",
       "zh": "使 13k 不超过 999 的最大整数 k 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "75",
         "zh": "75"
        },
        "hint": {
         "en": "13 × 75 = 975. Adding another 13 still stays below 1000.",
         "zh": "13 × 75 = 975。再加一个 13，仍小于 1000。"
        }
       },
       "B": {
        "text": {
         "en": "77",
         "zh": "77"
        },
        "hint": {
         "en": "13 × 77 = 1001, which has four digits.",
         "zh": "13 × 77 = 1001，已经是四位数。"
        }
       },
       "C": {
        "text": {
         "en": "76",
         "zh": "76"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "13 × 76 = 988",
       "zh": "13 × 76 = 988"
      }
     },
     {
      "prompt": {
       "en": "How many integers are there from 8 through 76?",
       "zh": "从 8 到 76（包括两端）有多少个整数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "69",
         "zh": "69"
        }
       },
       "B": {
        "text": {
         "en": "68",
         "zh": "68"
        },
        "hint": {
         "en": "76 − 8 counts the gaps between multipliers. Include both endpoint multipliers in the count.",
         "zh": "76 − 8 数的是乘数之间的间隔。两个端点的乘数都要算进去。"
        }
       },
       "C": {
        "text": {
         "en": "76",
         "zh": "76"
        },
        "hint": {
         "en": "76 is the last multiplier. The valid multipliers start at 8, so remove 1 through 7.",
         "zh": "76 是最后一个乘数。符合条件的乘数从 8 开始，所以要去掉 1 到 7。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "76 − 8 + 1 = 69",
       "zh": "76 − 8 + 1 = 69"
      }
     }
    ]
   },
   {
    "id": "2008Q15",
    "name": {
     "en": "Swish",
     "zh": "空心球"
    },
    "title": {
     "en": "Use integer averages to pin down totals",
     "zh": "用整数平均数确定总分"
    },
    "stem": {
     "en": "Theresa scored 7, 4, 3, 6, 8, 3, 1, and 5 points in her first eight basketball games. In each of her next two games, she scored fewer than 10 points. Her average after nine games and her average after ten games were both whole numbers. What is the product of her scores in games 9 and 10?",
     "zh": "Theresa 前八场篮球比赛分别得了 7、4、3、6、8、3、1、5 分。接下来的两场，她每场得分都少于 10 分。前九场和前十场的平均得分都为整数。第九场与第十场得分的乘积是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is the sum of the first eight scores?",
       "zh": "前八场的总分是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "35",
         "zh": "35"
        },
        "hint": {
         "en": "Regroup 7 + 3, 4 + 6, and 8 + 1 to check the total systematically.",
         "zh": "把 7 与 3、4 与 6、8 与 1 分组，再把剩下的数加进去。"
        }
       },
       "B": {
        "text": {
         "en": "37",
         "zh": "37"
        }
       },
       "C": {
        "text": {
         "en": "40",
         "zh": "40"
        },
        "hint": {
         "en": "After pairing 7 + 3 and 4 + 6 into tens, add 8 + 3 + 1 + 5.",
         "zh": "先把 7 + 3 和 4 + 6 各凑成 10，再加 8 + 3 + 1 + 5。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Total after 8 games = 37.",
       "zh": "前八场总分为 37。"
      }
     },
     {
      "prompt": {
       "en": "Game 9 adds at most 9 points. To make the new total a multiple of 9, how many points did Theresa score?",
       "zh": "第九场最多增加 9 分。要让新的总分是 9 的倍数，Theresa 这一场得了多少分？"
      },
      "options": {
       "A": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "Adding 5 to 37 gives 42. Find a multiple of 9 from 37 through 46.",
         "zh": "37 加 5 得 42。要在 37 到 46 之间找一个 9 的倍数。"
        }
       },
       "B": {
        "text": {
         "en": "9",
         "zh": "9"
        },
        "hint": {
         "en": "Adding 9 keeps the remainder of 37 upon division by 9. Instead, move up to the next multiple.",
         "zh": "37 加 9 后，除以 9 的余数不变。应该找到下一个 9 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "8",
         "zh": "8"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Game 9 = 8 points. Total after 9 games = 45.",
       "zh": "第九场得 8 分。前九场总分为 45。"
      }
     },
     {
      "prompt": {
       "en": "Game 10 makes the total a multiple of 10. How many points did it add?",
       "zh": "第十场结束后，总分必须是 10 的倍数。这一场增加了多少分？"
      },
      "options": {
       "A": {
        "text": {
         "en": "5",
         "zh": "5"
        }
       },
       "B": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "A total of 45 is not divisible by 10. Find the next multiple of 10.",
         "zh": "45 不能被 10 整除。找下一个 10 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "10",
         "zh": "10"
        },
        "hint": {
         "en": "The game score is below 10, and the prior total is 45, not 40.",
         "zh": "单场得分小于 10，而且上一场结束后的总分是 45。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Game 10 = 5 points.",
       "zh": "第十场得 5 分。"
      }
     },
     {
      "prompt": {
       "en": "What is the product of the two game scores?",
       "zh": "第九场和第十场的得分相乘，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "13",
         "zh": "13"
        },
        "hint": {
         "en": "13 is the sum of 8 and 5. Calculate their product.",
         "zh": "13 是 8 与 5 的和。这里要算两者的乘积。"
        }
       },
       "B": {
        "text": {
         "en": "40",
         "zh": "40"
        }
       },
       "C": {
        "text": {
         "en": "50",
         "zh": "50"
        },
        "hint": {
         "en": "50 is the total score after ten games. This step uses only the last two individual scores.",
         "zh": "50 是前十场的总分。这一步只要用最后两场各自的得分。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "8 × 5 = 40",
       "zh": "8 × 5 = 40"
      }
     }
    ]
   },
   {
    "id": "2010Q14",
    "name": {
     "en": "Shard",
     "zh": "晶片"
    },
    "title": {
     "en": "Factor in stages and check the last factor",
     "zh": "逐步分解并检查最后的因数"
    },
    "stem": {
     "en": "What is the sum of the prime factors of 2010?",
     "zh": "2010 的所有质因数之和是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "2010 = 10 × 201. Which primes come from the factor 10?",
       "zh": "2010 = 10 × 201。因数 10 可以分解成哪两个质数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2 × 5",
         "zh": "2 × 5"
        }
       },
       "B": {
        "text": {
         "en": "2 × 10",
         "zh": "2 × 10"
        },
        "hint": {
         "en": "The product must be 10. Also, 10 itself can be factored further.",
         "zh": "乘积必须是 10。10 本身还可以继续分解。"
        }
       },
       "C": {
        "text": {
         "en": "1 × 10",
         "zh": "1 × 10"
        },
        "hint": {
         "en": "The factorization needs prime factors. 1 is not prime, and 10 is composite.",
         "zh": "这里要分解成质数。1 不是质数，10 是合数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "2010 = 2 × 5 × 201",
       "zh": "2010 = 2 × 5 × 201"
      }
     },
     {
      "prompt": {
       "en": "The digits of 201 add to 3. What remains after dividing 201 by 3?",
       "zh": "201 的各位数字和是 3。201 除以 3 得多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "63",
         "zh": "63"
        },
        "hint": {
         "en": "63 × 3 = 189. Raise the quotient enough to make 201.",
         "zh": "63 × 3 = 189。把商增大一些，使乘积等于 201。"
        }
       },
       "B": {
        "text": {
         "en": "67",
         "zh": "67"
        }
       },
       "C": {
        "text": {
         "en": "70",
         "zh": "70"
        },
        "hint": {
         "en": "70 × 3 = 210. Back up by three groups of 3.",
         "zh": "70 × 3 = 210，还要减去三个 3。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "2010 = 2 × 5 × 3 × 67",
       "zh": "2010 = 2 × 5 × 3 × 67"
      }
     },
     {
      "prompt": {
       "en": "Which primes are enough to check whether 67 is prime?",
       "zh": "要判断 67 是不是质数，试除哪些质数就够了？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Only 2 and 3",
         "zh": "只检查 2 和 3"
        },
        "hint": {
         "en": "Check every prime at most √67. Two more primes are below that cutoff.",
         "zh": "要检查所有不超过 √67 的质数。这个范围里还有两个质数。"
        }
       },
       "B": {
        "text": {
         "en": "Only 11 and 13",
         "zh": "只检查 11 和 13"
        },
        "hint": {
         "en": "If 67 were composite, at least one prime divisor would be at most √67, which is below 9.",
         "zh": "如果 67 是合数，它至少有一个质因数不大于 √67，而 √67 小于 9。"
        }
       },
       "C": {
        "text": {
         "en": "2, 3, 5, and 7",
         "zh": "2、3、5 和 7"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "67 is prime.",
       "zh": "67 是质数。"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of 2, 3, 5, and 67?",
       "zh": "2、3、5 与 67 的和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "77",
         "zh": "77"
        }
       },
       "B": {
        "text": {
         "en": "75",
         "zh": "75"
        },
        "hint": {
         "en": "75 includes 3, 5, and 67. Remember the factor 2 from 10.",
         "zh": "75 已经加上了 3、5、67。别漏掉 10 分解出的质数 2。"
        }
       },
       "C": {
        "text": {
         "en": "67",
         "zh": "67"
        },
        "hint": {
         "en": "67 is the largest prime factor. Add the three smaller prime factors too.",
         "zh": "67 只是最大的质因数，还要加上三个较小的质因数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "2 + 3 + 5 + 67 = 77",
       "zh": "2 + 3 + 5 + 67 = 77"
      }
     }
    ]
   },
   {
    "id": "2011Q17",
    "name": {
     "en": "Powercap",
     "zh": "幂帽"
    },
    "title": {
     "en": "Match exponents in a prime factorization",
     "zh": "根据质因数分解确定指数"
    },
    "stem": {
     "en": "Let w, x, y, and z be whole numbers. If 2ʷ × 3ˣ × 5ʸ × 7ᶻ = 588, what is 2w + 3x + 5y + 7z?",
     "zh": "设 w、x、y、z 为非负整数。若 2ʷ × 3ˣ × 5ʸ × 7ᶻ = 588，则 2w + 3x + 5y + 7z 等于多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How many factors of 2 can be removed from 588?",
       "zh": "588 可以连续除以 2 几次，直到商为奇数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1",
         "zh": "1"
        },
        "hint": {
         "en": "588 ÷ 2 = 294, which is still even.",
         "zh": "588 ÷ 2 = 294，294 仍是偶数。"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        }
       },
       "C": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "After dividing by 2 twice you get 147. Check its ones digit before trying again.",
         "zh": "连续除以 2 两次得到 147。再除一次之前先看看它的个位。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "588 = 2² × 147",
       "zh": "588 = 2² × 147"
      }
     },
     {
      "prompt": {
       "en": "Which product breaks 147 into primes?",
       "zh": "147 分解成质因数后得到什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3 × 7²",
         "zh": "3 × 7²"
        }
       },
       "B": {
        "text": {
         "en": "3² × 7",
         "zh": "3² × 7"
        },
        "hint": {
         "en": "147 ÷ 3 = 49. The repeated prime is the one whose square is 49.",
         "zh": "147 ÷ 3 = 49。找出平方等于 49 的质数。"
        }
       },
       "C": {
        "text": {
         "en": "3 × 7 × 5",
         "zh": "3 × 7 × 5"
        },
        "hint": {
         "en": "147 does not end in 0 or 5. Divide by 3 and factor the quotient 49.",
         "zh": "147 的个位既不是 0 也不是 5。先除以 3，再分解所得的 49。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "588 = 2² × 3 × 7²",
       "zh": "588 = 2² × 3 × 7²"
      }
     },
     {
      "prompt": {
       "en": "Which ordered list gives (w, x, y, z)?",
       "zh": "哪一组按顺序给出了 (w, x, y, z)？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(2, 1, 1, 2)",
         "zh": "(2, 1, 1, 2)"
        },
        "hint": {
         "en": "A positive exponent of 5 would make 588 divisible by 5. Check its ones digit.",
         "zh": "如果 5 的指数为正数，588 就能被 5 整除。检查它的个位。"
        }
       },
       "B": {
        "text": {
         "en": "(2, 2, 0, 1)",
         "zh": "(2, 2, 0, 1)"
        },
        "hint": {
         "en": "The factor 49 is 7². The factor 3 occurs once.",
         "zh": "因数 49 是 7²。因数 3 只出现一次。"
        }
       },
       "C": {
        "text": {
         "en": "(2, 1, 0, 2)",
         "zh": "(2, 1, 0, 2)"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "(w, x, y, z) = (2, 1, 0, 2)",
       "zh": "(w, x, y, z) = (2, 1, 0, 2)"
      }
     },
     {
      "prompt": {
       "en": "What is 2w + 3x + 5y + 7z?",
       "zh": "2w + 3x + 5y + 7z 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "21",
         "zh": "21"
        }
       },
       "B": {
        "text": {
         "en": "26",
         "zh": "26"
        },
        "hint": {
         "en": "The term 5y contributes 0 because y = 0.",
         "zh": "因为 y = 0，所以 5y 这一项等于 0。"
        }
       },
       "C": {
        "text": {
         "en": "56",
         "zh": "56"
        },
        "hint": {
         "en": "Add the four contributions. The terms 2w and 7z contribute 4 and 14 to a sum.",
         "zh": "把四项的结果相加。其中 2w 和 7z 分别给总和贡献 4 和 14。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "2w + 3x + 5y + 7z = 21",
       "zh": "2w + 3x + 5y + 7z = 21"
      }
     }
    ]
   },
   {
    "id": "2012Q18",
    "name": {
     "en": "Primeforge",
     "zh": "质数炉"
    },
    "title": {
     "en": "Build the smallest product with allowed primes",
     "zh": "用符合条件的质数构造最小乘积"
    },
    "stem": {
     "en": "Find the smallest positive integer that is neither prime nor a perfect square and has no prime factor below 50.",
     "zh": "求最小的正整数，要求它既不是质数，也不是完全平方数，并且没有小于 50 的质因数。"
    },
    "steps": [
     {
      "prompt": {
       "en": "What must be true about the prime factorization?",
       "zh": "这个数的质因数分解必须满足什么条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It can have no prime factors",
         "zh": "可以没有质因数"
        },
        "hint": {
         "en": "The only positive integer with no prime factors is 1, which is a perfect square.",
         "zh": "没有质因数的正整数只有 1，而 1 是完全平方数。"
        }
       },
       "B": {
        "text": {
         "en": "At least two prime factors, counted with repetition",
         "zh": "按重数计算，至少有两个质因数"
        }
       },
       "C": {
        "text": {
         "en": "Exactly one prime factor, counted with repetition",
         "zh": "按重数计算，恰有一个质因数"
        },
        "hint": {
         "en": "A number whose entire factorization has one prime factor is itself prime.",
         "zh": "如果分解只含一个质因数，这个数本身就是质数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The number is composite.",
       "zh": "这个数是合数。"
      }
     },
     {
      "prompt": {
       "en": "Which is the smallest allowed product of exactly two primes?",
       "zh": "恰好用两个质数相乘时，最小的合格乘积是哪一个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "53 × 59",
         "zh": "53 × 59"
        }
       },
       "B": {
        "text": {
         "en": "53 × 53",
         "zh": "53 × 53"
        },
        "hint": {
         "en": "This smallest pair has equal factors, so its product is a perfect square.",
         "zh": "这对最小的因数相同，乘积是完全平方数。"
        }
       },
       "C": {
        "text": {
         "en": "51 × 53",
         "zh": "51 × 53"
        },
        "hint": {
         "en": "Although 51 exceeds 50, it is 3 × 17 and introduces prohibited prime factors.",
         "zh": "虽然 51 大于 50，但 51＝3×17，会引入不允许的质因数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Smallest admissible pair: 53 × 59.",
       "zh": "最小的合格质数对是 53 和 59。"
      }
     },
     {
      "prompt": {
       "en": "Why can no product of three or more allowed prime factors be smaller?",
       "zh": "为什么三个或更多合格质因数的乘积不会更小？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Every product of three primes is a square",
         "zh": "任意三个质数的乘积都是平方数"
        },
        "hint": {
         "en": "Three identical primes give a cube with an odd exponent, so the square claim is false.",
         "zh": "三个相同质数相乘得到指数为奇数的立方，不是平方数。"
        }
       },
       "B": {
        "text": {
         "en": "Three-factor products must still use both 53 and 59",
         "zh": "三个因数的乘积也必须同时使用 53 和 59"
        },
        "hint": {
         "en": "They could repeat 53. Use the smallest permitted prime to make a lower bound.",
         "zh": "53 可以重复出现。用最小的合格质数建立下界。"
        }
       },
       "C": {
        "text": {
         "en": "Even 53³ exceeds 53 × 59",
         "zh": "即使是 53³，也大于 53 × 59"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Three or more factors give a larger product.",
       "zh": "使用三个或更多质因数会得到更大的乘积。"
      }
     },
     {
      "prompt": {
       "en": "What is the minimum, 53 × 59?",
       "zh": "最小值 53×59 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2809",
         "zh": "2809"
        },
        "hint": {
         "en": "That is 53², the excluded square. Compute 53 × (60 − 1).",
         "zh": "这是被排除的平方数 53²。试算 53×(60−1)。"
        }
       },
       "B": {
        "text": {
         "en": "3127",
         "zh": "3127"
        }
       },
       "C": {
        "text": {
         "en": "3180",
         "zh": "3180"
        },
        "hint": {
         "en": "That is 53 × 60. Subtract one group of 53.",
         "zh": "这是 53×60。还要减去一个 53。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Minimum: 3127.",
       "zh": "最小值是 3127。"
      }
     }
    ]
   },
   {
    "id": "2015Q14",
    "name": {
     "en": "Oddstack",
     "zh": "四奇叠"
    },
    "title": {
     "en": "Find the divisibility rule for four consecutive odds",
     "zh": "找出四个连续奇数之和的整除规律"
    },
    "stem": {
     "en": "Which of these integers cannot be expressed as the sum of four consecutive odd integers: 16, 40, 72, 100, or 200?",
     "zh": "在 16、40、72、100 和 200 中，哪个整数不能写成四个连续奇整数之和？"
    },
    "steps": [
     {
      "prompt": {
       "en": "If the first odd integer is 2k + 1, what is the last?",
       "zh": "若第一个奇整数是 2k＋1，最后一个是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2k + 4",
         "zh": "2k＋4"
        },
        "hint": {
         "en": "Consecutive odd integers are two apart. Each integer in the list must stay odd.",
         "zh": "相邻奇整数相差 2，列出的每个整数都必须是奇数。"
        }
       },
       "B": {
        "text": {
         "en": "2k + 9",
         "zh": "2k＋9"
        },
        "hint": {
         "en": "Four terms have three gaps, not four.",
         "zh": "四项之间只有三个间隔。"
        }
       },
       "C": {
        "text": {
         "en": "2k + 7",
         "zh": "2k＋7"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Four terms: 2k + 1, 2k + 3, 2k + 5, 2k + 7.",
       "zh": "四项为 2k＋1、2k＋3、2k＋5、2k＋7。"
      }
     },
     {
      "prompt": {
       "en": "What is the sum of these four terms?",
       "zh": "把这四项相加，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4k + 16",
         "zh": "4k＋16"
        },
        "hint": {
         "en": "There are four copies of 2k, not four copies of k.",
         "zh": "共有四项 2k，每项都是 2k。"
        }
       },
       "B": {
        "text": {
         "en": "8k + 16",
         "zh": "8k＋16"
        }
       },
       "C": {
        "text": {
         "en": "8k + 12",
         "zh": "8k＋12"
        },
        "hint": {
         "en": "Add all four constant terms: 1, 3, 5, and 7.",
         "zh": "别漏掉常数项，把 1、3、5、7 相加。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Exactly the multiples of 8 are possible.",
       "zh": "只有 8 的倍数符合条件，而且每个 8 的倍数都可以写成这种形式。"
      }
     },
     {
      "prompt": {
       "en": "Which listed number fails the condition?",
       "zh": "哪个原题选项不符合这个条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "100",
         "zh": "100"
        }
       },
       "B": {
        "text": {
         "en": "72",
         "zh": "72"
        },
        "hint": {
         "en": "Try 8 × 9. A multiple of 8 is possible.",
         "zh": "试算 8×9。是 8 的倍数就可以。"
        }
       },
       "C": {
        "text": {
         "en": "200",
         "zh": "200"
        },
        "hint": {
         "en": "Try 8 × 25. Ending in two zeros does not prevent divisibility by 8 here.",
         "zh": "试算 8×25。200 是 8 的整数倍。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Impossible sum: 100.",
       "zh": "不能写成这种和的是 100。"
      }
     }
    ]
   },
   {
    "id": "2016Q15",
    "name": {
     "en": "Powerclaw",
     "zh": "幂爪"
    },
    "title": {
     "en": "Factor the fourth powers, then count twos",
     "zh": "先分解四次方差，再数因数 2"
    },
    "stem": {
     "en": "What is the greatest power of 2 that divides 13⁴ − 11⁴?",
     "zh": "能整除 13⁴−11⁴ 的最大的 2 的幂是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which factorization follows from the difference of squares twice?",
       "zh": "两次使用平方差公式，得到哪个因式分解？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(13 − 11)(13 + 11)(13² + 11²)",
         "zh": "(13−11)(13＋11)(13²＋11²)"
        }
       },
       "B": {
        "text": {
         "en": "(13 − 11)⁴",
         "zh": "(13−11)⁴"
        },
        "hint": {
         "en": "Taking the fourth power after subtracting does not preserve the difference of fourth powers.",
         "zh": "先相减再取四次方，不等于两个数的四次方之差。"
        }
       },
       "C": {
        "text": {
         "en": "(13 − 11)(13 + 11)",
         "zh": "(13−11)(13＋11)"
        },
        "hint": {
         "en": "This gives the difference of the squares. There is still a factor from the first application of the formula.",
         "zh": "这只得到平方差。第一次套用公式时还有一个因式。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The factors are 2, 24, and 290.",
       "zh": "三个因数是 2、24 和 290。"
      }
     },
     {
      "prompt": {
       "en": "How many factors of 2 occur in 2 × 24 × 290?",
       "zh": "2×24×290 含有几个因数 2？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "A factor can contribute more than one 2. Divide 24 by 2 repeatedly.",
         "zh": "一个因数可能贡献不止一个 2。把 24 连续除以 2。"
        }
       },
       "B": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "24 contributes three twos and 290 contributes one. Remember the standalone factor 2.",
         "zh": "24 贡献三个 2，290 贡献一个 2。还有一个单独的因数 2。"
        }
       },
       "C": {
        "text": {
         "en": "5",
         "zh": "5"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The exact exponent of 2 is 5.",
       "zh": "质因数 2 的指数恰好为 5。"
      }
     },
     {
      "prompt": {
       "en": "What is the greatest power of 2 that divides the original expression?",
       "zh": "能整除原式的最大 2 的幂是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "16",
         "zh": "16"
        },
        "hint": {
         "en": "16 = 2⁴, so it does not use all five factors of 2.",
         "zh": "16＝2⁴，还没有用完五个因数 2。"
        }
       },
       "B": {
        "text": {
         "en": "32",
         "zh": "32"
        }
       },
       "C": {
        "text": {
         "en": "64",
         "zh": "64"
        },
        "hint": {
         "en": "64 needs six factors of 2. The odd part contributes none.",
         "zh": "64 需要六个因数 2，剩下的奇数部分没有因数 2。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Greatest power: 32.",
       "zh": "最大的 2 的幂是 32。"
      }
     }
    ]
   },
   {
    "id": "2017Q19",
    "name": {
     "en": "Factorion",
     "zh": "阶乘角"
    },
    "title": {
     "en": "Factor the sum before counting fives",
     "zh": "先提取公因数，再数因数 5"
    },
    "stem": {
     "en": "For any positive integer M, M! is the product of the integers from 1 through M. What is the largest integer n such that 5ⁿ divides 98! + 99! + 100!?",
     "zh": "对任意正整数 M，M! 表示从 1 到 M 的整数之积。使 5ⁿ 能整除 98!＋99!＋100! 的最大整数 n 是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "After factoring out 98!, what remains in parentheses?",
       "zh": "提取公因数 98! 后，括号内是什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "98 + 99 + 100",
         "zh": "98＋99＋100"
        },
        "hint": {
         "en": "Dividing 98! by itself gives 1. For each larger factorial, keep the factors after 98.",
         "zh": "98! 除以自身等于 1。对较大的阶乘，保留 98 后面的因数。"
        }
       },
       "B": {
        "text": {
         "en": "1 + 99 + 100",
         "zh": "1＋99＋100"
        },
        "hint": {
         "en": "To reach 100! from 98!, multiply by both 99 and 100.",
         "zh": "从 98! 到 100!，要乘 99 和 100。"
        }
       },
       "C": {
        "text": {
         "en": "1 + 99 + 99 × 100",
         "zh": "1＋99＋99×100"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The sum equals 98! × 10,000.",
       "zh": "原和等于 98!×10,000。"
      }
     },
     {
      "prompt": {
       "en": "How many factors of 5 occur in 98!?",
       "zh": "98! 含有几个因数 5？"
      },
      "options": {
       "A": {
        "text": {
         "en": "22",
         "zh": "22"
        }
       },
       "B": {
        "text": {
         "en": "19",
         "zh": "19"
        },
        "hint": {
         "en": "You counted one 5 per multiple of 5. Multiples of 25 each contribute a second 5.",
         "zh": "你给每个 5 的倍数数了一个 5。每个 25 的倍数还要多数一个 5。"
        }
       },
       "C": {
        "text": {
         "en": "25",
         "zh": "25"
        },
        "hint": {
         "en": "A third layer requires multiples of 125. None occur up to 98.",
         "zh": "第三层需要 125 的倍数，98 以内没有。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "98! contributes 22 factors of 5.",
       "zh": "98! 贡献 22 个因数 5。"
      }
     },
     {
      "prompt": {
       "en": "How many additional factors of 5 does 10,000 contribute?",
       "zh": "10,000 又贡献几个因数 5？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "10,000 = 100², and each 100 contains two factors of 5.",
         "zh": "10,000＝100²，每个 100 含有两个因数 5。"
        }
       },
       "B": {
        "text": {
         "en": "4",
         "zh": "4"
        }
       },
       "C": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "10,000 = (2 × 5)⁴. Count the fives, not the twos and fives combined.",
         "zh": "10,000＝(2×5)⁴。只数因数 5，不要把因数 2 一起数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "10,000 contributes 4 factors of 5.",
       "zh": "10,000 贡献 4 个因数 5。"
      }
     },
     {
      "prompt": {
       "en": "What is the largest possible n?",
       "zh": "n 的最大值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "22",
         "zh": "22"
        },
        "hint": {
         "en": "That only counts 98!. Include the factors of 5 in 10,000.",
         "zh": "这只数了 98!。还要计入 10,000 的因数 5。"
        }
       },
       "B": {
        "text": {
         "en": "27",
         "zh": "27"
        },
        "hint": {
         "en": "The two parts contribute exactly 22 and 4. There is no extra 5 in either remaining factor.",
         "zh": "两部分恰好分别贡献 22 和 4 个因数 5。剩余部分没有额外的因数 5。"
        }
       },
       "C": {
        "text": {
         "en": "26",
         "zh": "26"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Largest n: 26.",
       "zh": "n 的最大值是 26。"
      }
     }
    ]
   },
   {
    "id": "2020Q19",
    "name": {
     "en": "Flipfin",
     "zh": "交替鱼"
    },
    "title": {
     "en": "Combine divisibility by 3 and by 5",
     "zh": "结合 3 和 5 的整除条件"
    },
    "stem": {
     "en": "A flippy number alternates between two distinct digits. For example, 2020 and 37373 are flippy, but 3883 and 123123 are not. How many five-digit flippy numbers are divisible by 15?",
     "zh": "如果一个数的各位数字在两个不同的数字之间交替出现，就称它为交替数。例如 2020 和 37373 是交替数，3883 和 123123 不是。能被 15 整除的五位交替数有多少个？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Write the five-digit number as ababa. Which digit must a be?",
       "zh": "把这个五位数写成 ababa。a 必须是哪个数字？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "a is also the leading digit, and a five-digit number cannot start with 0.",
         "zh": "a 也是首位数字，而五位数不能以 0 开头。"
        }
       },
       "B": {
        "text": {
         "en": "5",
         "zh": "5"
        }
       },
       "C": {
        "text": {
         "en": "Either 0 or 5",
         "zh": "0 或 5 均可"
        },
        "hint": {
         "en": "These are the possible units digits of a multiple of 5. Here the units digit is also the first digit.",
         "zh": "一般来说，5 的倍数个位可以是 0 或 5。这里个位和首位相同。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Every candidate is 5b5b5.",
       "zh": "每个候选数的形式都是 5b5b5。"
      }
     },
     {
      "prompt": {
       "en": "The digit sum is 15 + 2b. Which condition does divisibility by 3 impose?",
       "zh": "数位和为 15＋2b。要能被 3 整除，b 需满足什么条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "b is odd",
         "zh": "b 是奇数"
        },
        "hint": {
         "en": "Divisibility by 3 depends on the digit sum modulo 3, not on parity.",
         "zh": "判断能否被 3 整除，要看数位和除以 3 的余数，与奇偶无关。"
        }
       },
       "B": {
        "text": {
         "en": "b must be a multiple of 5",
         "zh": "b 必须是 5 的倍数"
        },
        "hint": {
         "en": "The units digit already guarantees divisibility by 5. Now check divisibility by 3.",
         "zh": "个位的 5 已保证能被 5 整除。现在检查能否被 3 整除。"
        }
       },
       "C": {
        "text": {
         "en": "b is a multiple of 3",
         "zh": "b 是 3 的倍数"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "b can be 0, 3, 6, or 9.",
       "zh": "b 可以是 0、3、6、9。"
      }
     },
     {
      "prompt": {
       "en": "How many valid numbers does that give?",
       "zh": "这样共有多少个符合条件的数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4",
         "zh": "4"
        }
       },
       "B": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "The digit b can be 0 because it is not the leading digit.",
         "zh": "b 不是首位，所以可以为 0。"
        }
       },
       "C": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "There is just one leading digit, 5. Do not count a second starting pattern.",
         "zh": "首位只能是 5。不要另算第二种起始形式。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Valid numbers: 4.",
       "zh": "符合条件的数有 4 个。"
      }
     }
    ]
   },
   {
    "id": "2026Q16",
    "name": {
     "en": "Evencrest",
     "zh": "偶数冠"
    },
    "title": {
     "en": "Reduce divisibility by 4 to the units digit",
     "zh": "用个位判断这个数能否被 4 整除"
    },
    "stem": {
     "en": "Consider all positive four-digit integers whose digits are all even. What fraction of these integers are divisible by 4?",
     "zh": "考虑所有各位数字都是偶数的四位正整数。其中能被 4 整除的数占几分之几？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How many four-digit integers can be formed from even digits?",
       "zh": "仅用偶数字可以组成多少个四位数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4 × 5³",
         "zh": "4 × 5³"
        }
       },
       "B": {
        "text": {
         "en": "5⁴",
         "zh": "5⁴"
        },
        "hint": {
         "en": "The thousands digit cannot be 0. The other three positions can use it.",
         "zh": "千位不能为 0，其他三个数位可以为 0。"
        }
       },
       "C": {
        "text": {
         "en": "4⁴",
         "zh": "4⁴"
        },
        "hint": {
         "en": "Only the thousands digit excludes 0. Include 0 as an option for each later digit.",
         "zh": "只有千位排除 0，其他数位要把 0 算进去。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Total: 4 × 5³ numbers.",
       "zh": "总共有 4×5³ 个数。"
      }
     },
     {
      "prompt": {
       "en": "The tens digit is even. Which units digits make the last two digits divisible by 4?",
       "zh": "十位数字是偶数。哪些个位数字能让末两位组成的数被 4 整除？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2, 6",
         "zh": "2、6"
        },
        "hint": {
         "en": "These leave remainder 2 modulo 4. The tens contribution is already a multiple of 4.",
         "zh": "这两个数字除以 4 都余 2，而十位的贡献已经是 4 的倍数。"
        }
       },
       "B": {
        "text": {
         "en": "0, 4, 8",
         "zh": "0、4、8"
        }
       },
       "C": {
        "text": {
         "en": "0, 2, 4, 6, 8",
         "zh": "0、2、4、6、8"
        },
        "hint": {
         "en": "Evenness alone only ensures divisibility by 2. For example, 22 is not divisible by 4.",
         "zh": "偶数只保证能被 2 整除。例如 22 不能被 4 整除。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The allowed units digits are 0, 4, and 8.",
       "zh": "符合条件的个位数字为 0、4 和 8。"
      }
     },
     {
      "prompt": {
       "en": "What fraction of all the numbers meet the divisibility condition?",
       "zh": "能被 4 整除的数占全部数的几分之几？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2/5",
         "zh": "2/5"
        },
        "hint": {
         "en": "Two of the units digits fail the condition. The question asks for the ones that work.",
         "zh": "有两个个位数字不合格。题目问的是合格的比例。"
        }
       },
       "B": {
        "text": {
         "en": "3/4",
         "zh": "3/4"
        },
        "hint": {
         "en": "The leading digit has four possibilities, but the fraction depends on the five units possibilities, including 0.",
         "zh": "千位有四种选择，但比例由个位的五种选择决定，其中包括 0。"
        }
       },
       "C": {
        "text": {
         "en": "3/5",
         "zh": "3/5"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Fraction divisible by 4: 3/5.",
       "zh": "能被 4 整除的比例是 3/5。"
      }
     }
    ]
   },
   {
    "id": "2006Q25",
    "name": {
     "en": "Cardshell",
     "zh": "卡牌壳"
    },
    "title": {
     "en": "Use parity and the only even prime",
     "zh": "用奇偶性和唯一的偶质数推理"
    },
    "stem": {
     "en": "Barry wrote six distinct numbers on three cards, one number on each side. The visible faces show 44, 59, and 38. Each card has the same sum of its two numbers, and the three hidden numbers are primes. What is the average of the hidden primes?",
     "zh": "Barry 在三张卡片的正反两面各写一个数，六个数互不相同。可见的三个数是 44、59、38。每张卡片两面数字之和都相等，藏在背面的三个数都是质数。这三个质数的平均值是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "If the common sum were even, why would the cards showing 44 and 38 be impossible?",
       "zh": "如果每张卡片两面的和是偶数，显示 44 和 38 的两张卡片会有什么矛盾？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Their backs would need to be odd",
         "zh": "它们的背面必须是奇数"
        },
        "hint": {
         "en": "An even front plus an odd back gives an odd total.",
         "zh": "偶数正面加奇数背面，和是奇数。"
        }
       },
       "B": {
        "text": {
         "en": "Both hidden primes would have to be 2",
         "zh": "两个背面质数都只能是 2"
        }
       },
       "C": {
        "text": {
         "en": "Both visible numbers would have to be prime",
         "zh": "两个可见的数都必须是质数"
        },
        "hint": {
         "en": "Only hidden numbers must be prime. What parity must the hidden numbers have if the sums are even?",
         "zh": "只有背面的数字必须是质数。若和为偶数，背面数字的奇偶性是什么？"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The common sum is odd.",
       "zh": "每张卡片两面的和是奇数。"
      }
     },
     {
      "prompt": {
       "en": "The front showing 59 is odd. What is its two-sided sum?",
       "zh": "59 是奇数。这张卡片两面的和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "61",
         "zh": "61"
        }
       },
       "B": {
        "text": {
         "en": "60",
         "zh": "60"
        },
        "hint": {
         "en": "That would use 1 on the back. One is not prime, and the sum must be odd.",
         "zh": "这样背面是 1，而 1 不是质数，且和必须是奇数。"
        }
       },
       "C": {
        "text": {
         "en": "62",
         "zh": "62"
        },
        "hint": {
         "en": "Adding the odd prime 3 to the odd front makes an even total.",
         "zh": "奇数质数 3 加上奇数 59，得到偶数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Common sum: 61. One hidden prime: 2.",
       "zh": "共同的和是 61，其中一个背面质数是 2。"
      }
     },
     {
      "prompt": {
       "en": "What are the hidden numbers behind 44 and 38, respectively?",
       "zh": "44 和 38 背后的质数分别是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "23, 17",
         "zh": "23、17"
        },
        "hint": {
         "en": "Use 61 − 44 for the first back and 61 − 38 for the second.",
         "zh": "第一个要算 61−44，第二个要算 61−38。"
        }
       },
       "B": {
        "text": {
         "en": "15, 21",
         "zh": "15、21"
        },
        "hint": {
         "en": "Those pairs would add to 59. Use the common sum 61, and remember both backs are prime.",
         "zh": "这样配对的和是 59。共同的和是 61，而且背面必须是质数。"
        }
       },
       "C": {
        "text": {
         "en": "17, 23",
         "zh": "17、23"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Hidden primes: 2, 17, 23.",
       "zh": "三个背面质数为 2、17、23。"
      }
     },
     {
      "prompt": {
       "en": "What is the average of the three hidden primes?",
       "zh": "这三个背面质数的平均值是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "14",
         "zh": "14"
        }
       },
       "B": {
        "text": {
         "en": "20",
         "zh": "20"
        },
        "hint": {
         "en": "That averages 17 and 23 only. Include 2 and divide by three.",
         "zh": "这只平均了 17 和 23。要计入 2，并除以 3。"
        }
       },
       "C": {
        "text": {
         "en": "42",
         "zh": "42"
        },
        "hint": {
         "en": "That is the sum. Divide it by the number of hidden primes.",
         "zh": "这是总和。还要除以背面质数的个数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Average: 14.",
       "zh": "平均值是 14。"
      }
     }
    ]
   },
   {
    "id": "2008Q22",
    "name": {
     "en": "Rangeback",
     "zh": "区间兽"
    },
    "title": {
     "en": "Intersect the bounds and count multiples",
     "zh": "取范围的交集，再数倍数"
    },
    "stem": {
     "en": "For how many positive integers n are both n/3 and 3n three-digit whole numbers?",
     "zh": "有多少个正整数 n，使 n/3 和 3n 都是三位整数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which interval meets both three-digit size requirements?",
       "zh": "哪个范围同时满足两个数的大小都在三位数之内？"
      },
      "options": {
       "A": {
        "text": {
         "en": "300 ≤ n ≤ 333",
         "zh": "300 ≤ n ≤ 333"
        }
       },
       "B": {
        "text": {
         "en": "34 ≤ n ≤ 333",
         "zh": "34 ≤ n ≤ 333"
        },
        "hint": {
         "en": "This range only keeps 3n between 100 and 999. Also require n/3 to be at least 100.",
         "zh": "这个范围只保证 3n 在 100 到 999 之间。还要保证 n/3 至少为 100。"
        }
       },
       "C": {
        "text": {
         "en": "300 ≤ n ≤ 2997",
         "zh": "300 ≤ n ≤ 2997"
        },
        "hint": {
         "en": "This range only keeps n/3 between 100 and 999. Apply the upper limit for 3n as well.",
         "zh": "这个范围只保证 n/3 在 100 到 999 之间。还要使用 3n 的上限。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Size bounds: 300 ≤ n ≤ 333.",
       "zh": "取值范围是 300≤n≤333。"
      }
     },
     {
      "prompt": {
       "en": "Which numbers in this interval also make both results integers?",
       "zh": "这个范围里的哪些 n 还能保证两个运算结果都是整数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Every integer from 300 to 333",
         "zh": "300 到 333 的每个整数"
        },
        "hint": {
         "en": "For example, 301 is in range but its quotient by 3 is not an integer.",
         "zh": "例如 301 在这个范围内，但除以 3 后不是整数。"
        }
       },
       "B": {
        "text": {
         "en": "Only multiples of 9",
         "zh": "只有 9 的倍数"
        },
        "hint": {
         "en": "The quotient divides by 3 once. It does not need to be another multiple of 3.",
         "zh": "这里只需除以 3 一次，所得商不用再是 3 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "Multiples of 3 from 300 to 333",
         "zh": "300 到 333 之间的 3 的倍数"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Count 300, 303, …, 333.",
       "zh": "要数的是 300、303、……、333。"
      }
     },
     {
      "prompt": {
       "en": "How many values are in the list, including both endpoints?",
       "zh": "包括首尾两项，这个数列共有多少项？"
      },
      "options": {
       "A": {
        "text": {
         "en": "11",
         "zh": "11"
        },
        "hint": {
         "en": "The quotient (333 − 300)/3 counts gaps, not terms. Include the first term.",
         "zh": "(333−300)/3 数的是间隔，不是项数。还要加上第一项。"
        }
       },
       "B": {
        "text": {
         "en": "12",
         "zh": "12"
        }
       },
       "C": {
        "text": {
         "en": "34",
         "zh": "34"
        },
        "hint": {
         "en": "That counts all integers in the interval, including those not divisible by 3.",
         "zh": "这个数法把不能被 3 整除的整数也算进去了。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Valid n: 12 values.",
       "zh": "符合条件的 n 有 12 个。"
      }
     }
    ]
   },
   {
    "id": "2014Q21",
    "name": {
     "en": "Digitveil",
     "zh": "数位面甲"
    },
    "title": {
     "en": "Subtract digit sums to eliminate the unknowns",
     "zh": "数位和相减，消去共同的未知数"
    },
    "stem": {
     "en": "Both seven-digit numbers 74A52B1 and 326AB4C are multiples of 3, where A, B, and C stand for digits. Which of 1, 2, 3, 5, and 8 could be C?",
     "zh": "七位数 74A52B1 和 326AB4C 都是 3 的倍数，其中 A、B、C 表示数字。C 可能是 1、2、3、5、8 中哪一个？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What are the two digit sums, in the same order as the problem?",
       "zh": "按原题的顺序，这两个数的数位和分别是什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "18 + A + B and 15 + A + B + C",
         "zh": "18＋A＋B 和 15＋A＋B＋C"
        },
        "hint": {
         "en": "The first constant sum must include the final digit 1.",
         "zh": "第一个数的已知数位还要包括末位的 1。"
        }
       },
       "B": {
        "text": {
         "en": "19 + A + B and 11 + A + B + C",
         "zh": "19＋A＋B 和 11＋A＋B＋C"
        },
        "hint": {
         "en": "The second constant sum includes the digit 4 just before C.",
         "zh": "第二个数的已知数位中还有 C 前面的 4。"
        }
       },
       "C": {
        "text": {
         "en": "19 + A + B and 15 + A + B + C",
         "zh": "19＋A＋B 和 15＋A＋B＋C"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Both 19 + A + B and 15 + A + B + C are multiples of 3.",
       "zh": "19＋A＋B 和 15＋A＋B＋C 都是 3 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "Subtract the first digit sum from the second. Which expression must be a multiple of 3?",
       "zh": "用第二个数位和减去第一个数位和。哪个式子一定是 3 的倍数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "C − 4",
         "zh": "C−4"
        }
       },
       "B": {
        "text": {
         "en": "C + 4",
         "zh": "C＋4"
        },
        "hint": {
         "en": "Keep the subtraction order: the constant part is 15 − 19.",
         "zh": "注意相减的顺序，常数部分是 15−19。"
        }
       },
       "C": {
        "text": {
         "en": "C",
         "zh": "C"
        },
        "hint": {
         "en": "A and B cancel, but the constant parts 15 and 19 are different.",
         "zh": "A 和 B 抵消了，但两个常数 15 和 19 不同。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "C leaves remainder 1 when divided by 3.",
       "zh": "C 除以 3 余 1。"
      }
     },
     {
      "prompt": {
       "en": "Which offered value of C has the required remainder?",
       "zh": "原题选项中，C 取哪个值才有正确的余数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "3 leaves remainder 0, whereas 4 leaves remainder 1.",
         "zh": "3 除以 3 余 0，而 4 除以 3 余 1。"
        }
       },
       "B": {
        "text": {
         "en": "1",
         "zh": "1"
        }
       },
       "C": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "8 − 4 = 4 is not a multiple of 3.",
         "zh": "8−4＝4，不是 3 的倍数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Possible listed value: C = 1.",
       "zh": "原题选项中，C 可以是 1。"
      }
     }
    ]
   },
   {
    "id": "2026Q24",
    "name": {
     "en": "Sevenfold",
     "zh": "七重幂"
    },
    "title": {
     "en": "Count repeated contributions across factorials",
     "zh": "统计因数在各个阶乘中的重复贡献"
    },
    "stem": {
     "en": "The factorial n! is the product of the first n positive integers. The superfactorial of n is 1! × 2! × … × n!, so the superfactorial of 3 is 12. How many factors of 7 appear in the prime factorization of the superfactorial of 51?",
     "zh": "n 的阶乘 n! 是前 n 个正整数的乘积。n 的超阶乘定义为 1!×2!×……×n!，例如 3 的超阶乘是 12。51 的超阶乘分解质因数后，含有几个因数 7？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Fix a multiple m of 7. When the factorials are written as products of consecutive integers, which include the integer m?",
       "zh": "固定一个 7 的倍数 m。把各个阶乘写成连续整数的乘积，哪些阶乘的乘数中会出现 m？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Only m!",
         "zh": "只有 m!"
        },
        "hint": {
         "en": "Once a factorial includes m, every larger factorial also includes m.",
         "zh": "一个阶乘含有 m 后，每个更大的阶乘也含有 m。"
        }
       },
       "B": {
        "text": {
         "en": "1! through m!",
         "zh": "从 1! 到 m!"
        },
        "hint": {
         "en": "A factorial smaller than m! stops before reaching the factor m.",
         "zh": "比 m! 小的阶乘在取到 m 前就结束了。"
        }
       },
       "C": {
        "text": {
         "en": "m! through 51!",
         "zh": "从 m! 到 51!"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "m occurs in 52 − m factorials.",
       "zh": "m 出现在 52−m 个阶乘里。"
      }
     },
     {
      "prompt": {
       "en": "Counting one factor of 7 for each multiple in each factorial, what are the contributions from 7 and 49?",
       "zh": "每次出现一个 7 的倍数，先只数一个因数 7。数字 7 和 49 各贡献多少个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "45 and 3",
         "zh": "45 和 3"
        }
       },
       "B": {
        "text": {
         "en": "44 and 2",
         "zh": "44 和 2"
        },
        "hint": {
         "en": "Include the first factorial containing each multiple and also include 51!.",
         "zh": "要包含首次出现该倍数的阶乘，也要包含最后的 51!。"
        }
       },
       "C": {
        "text": {
         "en": "7 and 49",
         "zh": "7 和 49"
        },
        "hint": {
         "en": "Count how many factorials contain the number, not the value of the number itself.",
         "zh": "要数的是这个数出现于多少个阶乘里，而不是其本身的数值。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "First-layer counts: 45, 38, 31, 24, 17, 10, 3.",
       "zh": "第一层计数为 45、38、31、24、17、10、3。"
      }
     },
     {
      "prompt": {
       "en": "What is the total of the seven first-layer contributions?",
       "zh": "第一层的七项贡献加起来是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "147",
         "zh": "147"
        },
        "hint": {
         "en": "The first and last counts are 45 and 3. Their average is 24, not 21.",
         "zh": "首项 45、末项 3，平均数是 24。"
        }
       },
       "B": {
        "text": {
         "en": "168",
         "zh": "168"
        }
       },
       "C": {
        "text": {
         "en": "336",
         "zh": "336"
        },
        "hint": {
         "en": "Pairing the endpoints gives 48 for two terms. Multiply the average, not the pair sum, by 7.",
         "zh": "首尾配对时，两项之和为 48。乘以 7 的应是单项平均数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "First-layer total: 168.",
       "zh": "第一层总数是 168。"
      }
     },
     {
      "prompt": {
       "en": "How many factors of 7 were missed in that first layer?",
       "zh": "第一层计算还漏掉几个因数 7？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        }
       },
       "B": {
        "text": {
         "en": "1",
         "zh": "1"
        },
        "hint": {
         "en": "49 contributes one extra 7 each time it appears. It appears in more than one factorial.",
         "zh": "49 每出现一次就多贡献一个 7。它不只出现在一个阶乘中。"
        }
       },
       "C": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "One of the two factors of 7 in 49 was already counted each time. Add only the second one.",
         "zh": "49 的两个因数 7 中，每次已经数了一个。只需补数另一个。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Add three extra factors of 7.",
       "zh": "还要加 3 个额外的因数 7。"
      }
     },
     {
      "prompt": {
       "en": "What is the total exponent of 7?",
       "zh": "质因数 7 的总指数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "168",
         "zh": "168"
        },
        "hint": {
         "en": "This is the first-layer count. Add the extra contributions from 49.",
         "zh": "这是第一层总数。还要补上 49 的额外贡献。"
        }
       },
       "B": {
        "text": {
         "en": "174",
         "zh": "174"
        },
        "hint": {
         "en": "Only one factor was missed each time 49 appeared, so add 3, not 6.",
         "zh": "49 每出现一次只漏了一个因数 7，所以额外加 3。"
        }
       },
       "C": {
        "text": {
         "en": "171",
         "zh": "171"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Total factors of 7: 171.",
       "zh": "共有 171 个因数 7。"
      }
     }
    ]
   }
  ]
 },
 {
  "id": "4.2",
  "title": {
   "en": "Common Factors & Multiples",
   "zh": "公因数与公倍数"
  },
  "problems": [
   {
    "id": "2013Q10",
    "name": {
     "en": "Factor Forge",
     "zh": "因数熔炉"
    },
    "title": {
     "en": "Compare the LCM and GCF",
     "zh": "比较最小公倍数和最大公因数"
    },
    "stem": {
     "en": "What is the ratio of the least common multiple of 180 and 594 to the greatest common factor of 180 and 594?",
     "zh": "180 和 594 的最小公倍数与它们的最大公因数之比是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which rule gives both values from the prime factorizations?",
       "zh": "根据质因数分解，怎样同时求出这两个数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Use smaller exponents for the GCF and larger exponents for the LCM",
         "zh": "最大公因数取较小指数，最小公倍数取较大指数"
        }
       },
       "B": {
        "text": {
         "en": "Use larger exponents for the GCF",
         "zh": "最大公因数取较大指数"
        },
        "hint": {
         "en": "A common factor must divide both numbers. What if one number has fewer copies of a prime?",
         "zh": "公因数必须能整除两个数。若其中一个数含有某个质因数的次数较少，怎么办？"
        }
       },
       "C": {
        "text": {
         "en": "Use only primes shared by both numbers for the LCM",
         "zh": "最小公倍数只取共有的质因数"
        },
        "hint": {
         "en": "A common multiple has to contain every prime needed to divide it by either original number.",
         "zh": "公倍数必须能被两个原数分别整除，因此两边所需的质因数都要考虑。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "180 = 2²×3²×5; 594 = 2×3³×11.",
       "zh": "180 = 2²×3²×5，594 = 2×3³×11。"
      }
     },
     {
      "prompt": {
       "en": "What is the greatest common factor?",
       "zh": "最大公因数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "36",
         "zh": "36"
        },
        "hint": {
         "en": "36 needs two copies of 2. How many copies of 2 does 594 have?",
         "zh": "36 含有两个 2，而 594 含有几个 2？"
        }
       },
       "B": {
        "text": {
         "en": "18",
         "zh": "18"
        }
       },
       "C": {
        "text": {
         "en": "54",
         "zh": "54"
        },
        "hint": {
         "en": "54 contains 3³, but check the exponent of 3 in 180.",
         "zh": "54 含有 3³，请检查 180 中 3 的指数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "GCF = 18.",
       "zh": "最大公因数是 18。"
      }
     },
     {
      "prompt": {
       "en": "What is the least common multiple?",
       "zh": "最小公倍数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1,980",
         "zh": "1,980"
        },
        "hint": {
         "en": "This contains 3². To be divisible by 594, use 3³.",
         "zh": "这个数只含有 3²。要能被 594 整除，需要 3³。"
        }
       },
       "B": {
        "text": {
         "en": "2,970",
         "zh": "2,970"
        },
        "hint": {
         "en": "This contains one factor of 2. A multiple of 180 needs 2².",
         "zh": "这个数只含有一个 2，而 180 的倍数必须含有 2²。"
        }
       },
       "C": {
        "text": {
         "en": "5,940",
         "zh": "5,940"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "LCM = 5,940.",
       "zh": "最小公倍数是 5,940。"
      }
     },
     {
      "prompt": {
       "en": "Divide the LCM by the GCF. What is the ratio?",
       "zh": "用最小公倍数除以最大公因数，结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "330",
         "zh": "330"
        }
       },
       "B": {
        "text": {
         "en": "165",
         "zh": "165"
        },
        "hint": {
         "en": "Check the divisor. Using 36 in place of the GCF halves the quotient.",
         "zh": "检查除数。用 36 代替最大公因数，会把商缩小一半。"
        }
       },
       "C": {
        "text": {
         "en": "660",
         "zh": "660"
        },
        "hint": {
         "en": "Dividing by 9 uses only the power of 3 from the GCF. Include its factor of 2.",
         "zh": "除以 9 只算了最大公因数中的 3²，还要把 2 算进去。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "5,940 ÷ 18 = 330.",
       "zh": "5,940 ÷ 18 = 330。"
      }
     }
    ]
   },
   {
    "id": "2003Q19",
    "name": {
     "en": "Three Locks",
     "zh": "三重锁"
    },
    "title": {
     "en": "Count multiples in an interval",
     "zh": "数出区间内的公倍数"
    },
    "stem": {
     "en": "How many integers between 1000 and 2000 have all three of the numbers 15, 20, and 25 as factors?",
     "zh": "1000 与 2000 之间，有多少个整数同时以 15、20、25 为因数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which numbers meet all three divisibility requirements?",
       "zh": "怎样找到同时满足三项整除条件的数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Multiples of the GCF of 15, 20, and 25",
         "zh": "15、20、25 的最大公因数的倍数"
        },
        "hint": {
         "en": "Being divisible by their GCF is weaker than being divisible by all three original numbers.",
         "zh": "能被最大公因数整除的条件更宽松，并不能保证同时被三个原数整除。"
        }
       },
       "B": {
        "text": {
         "en": "Multiples of the LCM of 15, 20, and 25",
         "zh": "15、20、25 的最小公倍数的倍数"
        }
       },
       "C": {
        "text": {
         "en": "Multiples of 25 alone",
         "zh": "只数 25 的倍数"
        },
        "hint": {
         "en": "A multiple of 25 need not have the factors needed for 15 and 20.",
         "zh": "25 的倍数不一定含有 15 和 20 所需要的所有质因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "15 = 3×5; 20 = 2²×5; 25 = 5².",
       "zh": "15 = 3×5，20 = 2²×5，25 = 5²。"
      }
     },
     {
      "prompt": {
       "en": "What is their least common multiple?",
       "zh": "这三个数的最小公倍数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "60",
         "zh": "60"
        },
        "hint": {
         "en": "60 works for 15 and 20. Check whether it includes 5² for 25.",
         "zh": "60 能被 15 和 20 整除。再检查能被 25 整除所需的 5²。"
        }
       },
       "B": {
        "text": {
         "en": "150",
         "zh": "150"
        },
        "hint": {
         "en": "150 contains one factor of 2. A multiple of 20 needs 2².",
         "zh": "150 只有一个因数 2，而 20 的倍数必须含有 2²。"
        }
       },
       "C": {
        "text": {
         "en": "300",
         "zh": "300"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Count multiples of 300.",
       "zh": "只需数 300 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "How many multiples of 300 lie between 1000 and 2000?",
       "zh": "1000 与 2000 之间有多少个 300 的倍数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "Starting at 1,200, keep adding 300 until the next multiple exceeds 2,000.",
         "zh": "从 1,200 开始，每次加 300，直到下一个倍数超过 2,000。"
        }
       },
       "C": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "Check the neighbors: 900 and 2,100 are already beyond the two bounds.",
         "zh": "检查两端相邻的倍数：900 和 2,100 分别在区间两侧。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Exactly 3 integers qualify.",
       "zh": "共有 3 个整数符合条件。"
      }
     }
    ]
   },
   {
    "id": "2008Q20",
    "name": {
     "en": "Inkling",
     "zh": "墨点"
    },
    "title": {
     "en": "Use the same number of passes",
     "zh": "用相同的通过人数找最小班级人数"
    },
    "stem": {
     "en": "The students in Mr. Neatkin’s class took a penmanship test. Two-thirds of the boys and three-fourths of the girls passed, and an equal number of boys and girls passed. What is the minimum possible number of students in the class?",
     "zh": "Neatkin 老师的班级进行了书写测试。男生中有 2/3 通过，女生中有 3/4 通过，通过的男生人数与女生人数相等。这个班至少有多少名学生？"
    },
    "steps": [
     {
      "prompt": {
       "en": "If k boys and k girls passed, how large are the two groups?",
       "zh": "若有 k 名男生和 k 名女生通过，男生和女生各有多少人？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2k/3 boys and 3k/4 girls",
         "zh": "男生 2k/3 人，女生 3k/4 人"
        },
        "hint": {
         "en": "The number who passed is already k. Divide k by the pass fraction to recover the whole group.",
         "zh": "k 已经是通过人数。用 k 除以通过比例，才能求出该组总人数。"
        }
       },
       "B": {
        "text": {
         "en": "k boys and k girls",
         "zh": "男生和女生各 k 人"
        },
        "hint": {
         "en": "Equal pass counts do not imply equal group sizes when the pass fractions differ.",
         "zh": "两组通过的比例不同，因此通过人数相等不能推出两组总人数相等。"
        }
       },
       "C": {
        "text": {
         "en": "3k/2 boys and 4k/3 girls",
         "zh": "男生 3k/2 人，女生 4k/3 人"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Boys: 3k/2. Girls: 4k/3.",
       "zh": "男生有 3k/2 人，女生有 4k/3 人。"
      }
     },
     {
      "prompt": {
       "en": "What is the smallest positive k that makes both group sizes integers?",
       "zh": "让两组总人数都是整数的最小正整数 k 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "6",
         "zh": "6"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "2 makes 3k/2 an integer. Does it also make 4k/3 an integer?",
         "zh": "2 能让 3k/2 成为整数。4k/3 也是整数吗？"
        }
       },
       "C": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "12 works, but look for the least common multiple of 2 and 3.",
         "zh": "12 符合条件，但还要找到 2 和 3 的最小公倍数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "At the minimum, 6 boys and 6 girls pass.",
       "zh": "最小情况有 6 名男生和 6 名女生通过。"
      }
     },
     {
      "prompt": {
       "en": "What is the minimum total number of students?",
       "zh": "班级最少有多少名学生？"
      },
      "options": {
       "A": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "12 counts the students who passed. The class also has students who did not pass.",
         "zh": "12 是通过的人数。班级还包括没有通过的学生。"
        }
       },
       "B": {
        "text": {
         "en": "17",
         "zh": "17"
        }
       },
       "C": {
        "text": {
         "en": "24",
         "zh": "24"
        },
        "hint": {
         "en": "Compute 3×6/2 and 4×6/3 separately before adding them.",
         "zh": "先分别算出 3×6/2 和 4×6/3，再把两组人数相加。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "9 + 8 = 17 students.",
       "zh": "9 + 8 = 17 名学生。"
      }
     }
    ]
   },
   {
    "id": "2009Q11",
    "name": {
     "en": "Pencil Cart",
     "zh": "铅笔车"
    },
    "title": {
     "en": "Use common divisors to recover a price",
     "zh": "用公因数反推单价"
    },
    "stem": {
     "en": "A school bookstore sells pencils for a whole number of cents each. Some seventh graders each bought one pencil and paid $1.43 in all. Some of the 30 sixth graders each bought one pencil and paid $1.95 in all. How many more sixth graders bought a pencil than seventh graders?",
     "zh": "学校书店的铅笔单价为整数美分。一些七年级学生每人买了一支，共付 1.43 美元。30 名六年级学生中也有一些人每人买了一支，共付 1.95 美元。买铅笔的六年级学生比七年级学生多多少人？"
    },
    "steps": [
     {
      "prompt": {
       "en": "How must the price in cents relate to 143 and 195?",
       "zh": "以美分计的单价必须与 143 和 195 有什么关系？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It must be a multiple of both totals",
         "zh": "必须是两个总价的公倍数"
        },
        "hint": {
         "en": "A total is the price times the number of buyers. Decide which quantity is the divisor.",
         "zh": "总价等于单价乘购买人数。想想哪个量应当是因数。"
        }
       },
       "B": {
        "text": {
         "en": "It must divide both totals",
         "zh": "必须能整除两个总价"
        }
       },
       "C": {
        "text": {
         "en": "It only needs to divide 195",
         "zh": "只需要整除 195"
        },
        "hint": {
         "en": "Both grades paid the same price per pencil and bought whole numbers of pencils.",
         "zh": "两年级买的铅笔单价相同，购买的支数也都是整数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "143 = 11×13 and 195 = 3×5×13.",
       "zh": "143 = 11×13，195 = 3×5×13。"
      }
     },
     {
      "prompt": {
       "en": "Which common divisor gives a possible price?",
       "zh": "哪个公因数可以作为铅笔单价？"
      },
      "options": {
       "A": {
        "text": {
         "en": "13¢",
         "zh": "13 美分"
        }
       },
       "B": {
        "text": {
         "en": "1¢",
         "zh": "1 美分"
        },
        "hint": {
         "en": "A one-cent price would mean 195 sixth graders bought pencils. There are only 30.",
         "zh": "单价若为 1 美分，就会有 195 名六年级学生买铅笔，但六年级只有 30 人。"
        }
       },
       "C": {
        "text": {
         "en": "11¢",
         "zh": "11 美分"
        },
        "hint": {
         "en": "11 divides 143. Check that it must also divide 195.",
         "zh": "11 能整除 143，但还必须能整除 195。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Each pencil costs 13¢.",
       "zh": "每支铅笔 13 美分。"
      }
     },
     {
      "prompt": {
       "en": "How many more sixth graders bought a pencil?",
       "zh": "买铅笔的六年级学生多多少人？"
      },
      "options": {
       "A": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "15 is the number of sixth-grade buyers. Subtract the number of seventh-grade buyers.",
         "zh": "15 是六年级的购买人数，还需要减去七年级的购买人数。"
        }
       },
       "B": {
        "text": {
         "en": "52",
         "zh": "52"
        },
        "hint": {
         "en": "52 is the difference in cents. How many 13-cent pencils does that buy?",
         "zh": "52 是相差的美分数，这笔钱能买几支单价 13 美分的铅笔？"
        }
       },
       "C": {
        "text": {
         "en": "4",
         "zh": "4"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "15 − 11 = 4 students.",
       "zh": "15 − 11 = 4 人。"
      }
     }
    ]
   },
   {
    "id": "2012Q13",
    "name": {
     "en": "Penny Goblin",
     "zh": "零钱怪"
    },
    "title": {
     "en": "Turn a difference in cost into a difference in quantity",
     "zh": "把总价差换算成数量差"
    },
    "stem": {
     "en": "Jamar bought some pencils costing more than a penny each at the school bookstore and paid $1.43. Sharona bought some of the same pencils and paid $1.87. How many more pencils did Sharona buy than Jamar?",
     "zh": "Jamar 在学校书店买了一些每支超过 1 美分的铅笔，共付 1.43 美元。Sharona 买了同样的铅笔，共付 1.87 美元。Sharona 比 Jamar 多买了几支？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which numbers must the shared price in cents divide?",
       "zh": "以美分计的单价必须能整除哪些数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Both 143 and 187",
         "zh": "单价必须同时整除 143 和 187"
        }
       },
       "B": {
        "text": {
         "en": "187 only",
         "zh": "只需要整除 187"
        },
        "hint": {
         "en": "Jamar’s 143 cents also paid for a whole number of identical pencils.",
         "zh": "Jamar 的 143 美分也正好买了整数支同样的铅笔。"
        }
       },
       "C": {
        "text": {
         "en": "Neither total; only their sum matters",
         "zh": "不必整除任何一笔，只看总和"
        },
        "hint": {
         "en": "Each person paid separately for a whole number of pencils, so check the two totals separately.",
         "zh": "两个人各自买了整数支铅笔，所以两笔总价都要分别满足整除条件。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "143 = 11×13; 187 = 11×17.",
       "zh": "143 = 11×13，187 = 11×17。"
      }
     },
     {
      "prompt": {
       "en": "Which common factor can be the price?",
       "zh": "哪个公因数可以作为单价？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1¢",
         "zh": "1 美分"
        },
        "hint": {
         "en": "The problem says each pencil costs more than a penny.",
         "zh": "题目说明每支铅笔超过 1 美分。"
        }
       },
       "B": {
        "text": {
         "en": "13¢",
         "zh": "13 美分"
        },
        "hint": {
         "en": "13 divides 143, but it must also divide 187.",
         "zh": "13 能整除 143，但还必须能整除 187。"
        }
       },
       "C": {
        "text": {
         "en": "11¢",
         "zh": "11 美分"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The extra cost is 187 − 143 = 44¢.",
       "zh": "多花了 187 − 143 = 44 美分。"
      }
     },
     {
      "prompt": {
       "en": "At 11 cents each, how many extra pencils does 44 cents buy?",
       "zh": "每支 11 美分，多花的 44 美分可以买几支？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "Three pencils would cost only 33 cents. Check how many groups of 11 fit in 44.",
         "zh": "3 支只需 33 美分。算一算 44 里有几个 11。"
        }
       },
       "B": {
        "text": {
         "en": "4",
         "zh": "4"
        }
       },
       "C": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "Five pencils would cost 55 cents, more than the extra amount.",
         "zh": "5 支需要 55 美分，超过了多花的 44 美分。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "44 ÷ 11 = 4 pencils.",
       "zh": "44 ÷ 11 = 4 支。"
      }
     }
    ]
   },
   {
    "id": "2013Q16",
    "name": {
     "en": "Ratio Crew",
     "zh": "比率小队"
    },
    "title": {
     "en": "Align two ratios at their shared group",
     "zh": "对齐两个比中共有的一组"
    },
    "stem": {
     "en": "Students from Fibonacci Middle School are taking part in a community service project. The ratio of eighth graders to sixth graders is 5:3, and the ratio of eighth graders to seventh graders is 8:5. What is the smallest possible total number of students taking part?",
     "zh": "Fibonacci 中学的学生参加社区服务。八年级与六年级人数之比为 5:3，八年级与七年级人数之比为 8:5。参加活动的最少有多少人？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which two numbers must divide the eighth-grade count?",
       "zh": "八年级人数必须同时是哪两个数的倍数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3 and 5",
         "zh": "3 和 5"
        },
        "hint": {
         "en": "The 3 in 5:3 counts sixth-grade shares. Use the eighth-grade term in each ratio.",
         "zh": "5:3 中的 3 对应六年级。要从两个比中分别取八年级对应的项。"
        }
       },
       "B": {
        "text": {
         "en": "3 and 8",
         "zh": "3 和 8"
        },
        "hint": {
         "en": "The first ratio gives eighth grade 5 shares, not 3 shares.",
         "zh": "第一个比中，八年级对应的是 5 份。"
        }
       },
       "C": {
        "text": {
         "en": "5 and 8",
         "zh": "5 和 8"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Use the LCM of 5 and 8.",
       "zh": "求 5 和 8 的最小公倍数。"
      }
     },
     {
      "prompt": {
       "en": "What is the smallest possible number of eighth graders?",
       "zh": "八年级参加活动的最少有多少人？"
      },
      "options": {
       "A": {
        "text": {
         "en": "40",
         "zh": "40"
        }
       },
       "B": {
        "text": {
         "en": "20",
         "zh": "20"
        },
        "hint": {
         "en": "20 is divisible by 5, but it is not divisible by 8.",
         "zh": "20 能被 5 整除，但不能被 8 整除。"
        }
       },
       "C": {
        "text": {
         "en": "80",
         "zh": "80"
        },
        "hint": {
         "en": "80 meets both conditions, but check for a smaller common multiple.",
         "zh": "80 能同时满足两个条件，但还有更小的公倍数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "With 40 eighth graders there are 40×3/5 = 24 sixth graders and 40×5/8 = 25 seventh graders.",
       "zh": "八年级有 40 人时，六年级有 40×3/5 = 24 人，七年级有 40×5/8 = 25 人。"
      }
     },
     {
      "prompt": {
       "en": "What is the smallest possible total number of students?",
       "zh": "三组学生合计最少有多少人？"
      },
      "options": {
       "A": {
        "text": {
         "en": "49",
         "zh": "49"
        },
        "hint": {
         "en": "49 includes sixth and seventh graders. Include the common eighth-grade group once.",
         "zh": "49 只包括六年级和七年级，还要加上八年级一次。"
        }
       },
       "B": {
        "text": {
         "en": "89",
         "zh": "89"
        }
       },
       "C": {
        "text": {
         "en": "129",
         "zh": "129"
        },
        "hint": {
         "en": "The same 40 eighth graders appear in both ratios. Count them once.",
         "zh": "两个比中的 40 名八年级学生是同一组，只数一次。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The minimum is 89 students.",
       "zh": "最少有 89 名学生。"
      }
     }
    ]
   },
   {
    "id": "2016Q20",
    "name": {
     "en": "Twin Gears",
     "zh": "双齿轮"
    },
    "title": {
     "en": "Find the required prime powers and attain the bound",
     "zh": "找出必需的质数幂并验证最小值"
    },
    "stem": {
     "en": "The least common multiple of a and b is 12, and the least common multiple of b and c is 15. What is the least possible value of the least common multiple of a and c?",
     "zh": "a 和 b 的最小公倍数是 12，b 和 c 的最小公倍数是 15。a 和 c 的最小公倍数最小可能是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What are all possible values of b?",
       "zh": "b 的所有可能值是什么？"
      },
      "options": {
       "A": {
        "text": {
         "en": "3 only",
         "zh": "只有 3"
        },
        "hint": {
         "en": "b must divide both 12 and 15. Remember that 1 divides every positive integer.",
         "zh": "b 必须同时整除 12 和 15。别忘了 1 可以整除任何正整数。"
        }
       },
       "B": {
        "text": {
         "en": "1 or 3",
         "zh": "1 或 3"
        }
       },
       "C": {
        "text": {
         "en": "1, 3, or 5",
         "zh": "1、3 或 5"
        },
        "hint": {
         "en": "Although 5 divides 15, check whether it also divides 12.",
         "zh": "5 能整除 15，但还要检查它是否能整除 12。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "b contributes neither 2² nor 5.",
       "zh": "b 既不能提供 2²，也不能提供 5。"
      }
     },
     {
      "prompt": {
       "en": "Which factors must come from a and c?",
       "zh": "哪些因数必须分别由 a 和 c 提供？"
      },
      "options": {
       "A": {
        "text": {
         "en": "4 must divide a and 5 must divide c",
         "zh": "4 必须整除 a，5 必须整除 c"
        }
       },
       "B": {
        "text": {
         "en": "2 must divide a and 3 must divide c",
         "zh": "2 必须整除 a，3 必须整除 c"
        },
        "hint": {
         "en": "12 needs 2², and 15 needs a factor of 5. Neither is available in b.",
         "zh": "12 需要 2²，而 15 需要 5。b 不能提供这两个因数。"
        }
       },
       "C": {
        "text": {
         "en": "5 must divide a and 4 must divide c",
         "zh": "5 必须整除 a，4 必须整除 c"
        },
        "hint": {
         "en": "Match each prime power to its LCM: 4 divides 12 and 5 divides 15.",
         "zh": "把质数幂和相应的最小公倍数对应起来：4 整除 12，5 整除 15。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Test whether a = 4, b = 3, c = 5 attains 20.",
       "zh": "检验 a = 4、b = 3、c = 5 能否取到 20。"
      }
     },
     {
      "prompt": {
       "en": "After checking the proposed values, what is the minimum LCM of a and c?",
       "zh": "验证上面的取值后，a 和 c 的最小公倍数最小可以是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "60",
         "zh": "60"
        },
        "hint": {
         "en": "A factor of 3 is needed in each given LCM, but b can supply it both times.",
         "zh": "两个已知最小公倍数都需要因数 3，而 b 可以同时提供。"
        }
       },
       "B": {
        "text": {
         "en": "30",
         "zh": "30"
        },
        "hint": {
         "en": "30 is not divisible by 4, which must divide a.",
         "zh": "30 不能被 4 整除，但 4 必须整除 a。"
        }
       },
       "C": {
        "text": {
         "en": "20",
         "zh": "20"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The minimum is 20.",
       "zh": "最小可能值为 20。"
      }
     }
    ]
   }
  ]
 },
 {
  "id": "4.3",
  "title": {
   "en": "Factor Pairing & Perfect Powers",
   "zh": "因数配对与完全幂"
  },
  "problems": [
   {
    "id": "2001Q2",
    "name": {
     "en": "Duo",
     "zh": "配对兽"
    },
    "title": {
     "en": "Match a product and a sum",
     "zh": "用积列因数对，再检查和"
    },
    "stem": {
     "en": "I’m thinking of two whole numbers. Their product is 24 and their sum is 11. What is the larger number?",
     "zh": "我想了两个非负整数。它们的积是 24，和是 11。较大的数是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which search uses both clues?",
       "zh": "哪种找法能用上两个条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Find factor pairs of 11",
         "zh": "列出 11 的因数对"
        },
        "hint": {
         "en": "Eleven is the required sum. Which number is the product?",
         "zh": "11 是两数的和。哪个数才是积？"
        }
       },
       "B": {
        "text": {
         "en": "List factor pairs of 24 and check their sums",
         "zh": "列出 24 的因数对，再检查每对的和"
        }
       },
       "C": {
        "text": {
         "en": "Find a pair whose difference is 11",
         "zh": "找一对相差 11 的数"
        },
        "hint": {
         "en": "The clue gives a sum. Compare a + b with 11.",
         "zh": "题目给的是和。应该把 a + b 与 11 比较。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Factor pairs: (1,24), (2,12), (3,8), (4,6).",
       "zh": "因数对：(1,24)、(2,12)、(3,8)、(4,6)。"
      }
     },
     {
      "prompt": {
       "en": "Which factor pair adds to 11?",
       "zh": "哪一对因数相加得 11？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(2,12)",
         "zh": "(2,12)"
        },
        "hint": {
         "en": "Check the sum: 2 + 12 = 14.",
         "zh": "检查和：2 + 12 = 14。"
        }
       },
       "B": {
        "text": {
         "en": "(4,6)",
         "zh": "(4,6)"
        },
        "hint": {
         "en": "Check the sum: 4 + 6 = 10.",
         "zh": "检查和：4 + 6 = 10。"
        }
       },
       "C": {
        "text": {
         "en": "(3,8)",
         "zh": "(3,8)"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The two numbers are 3 and 8.",
       "zh": "两个数是 3 和 8。"
      }
     },
     {
      "prompt": {
       "en": "Which of the two numbers is larger?",
       "zh": "两个数中较大的是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "8",
         "zh": "8"
        }
       },
       "B": {
        "text": {
         "en": "3",
         "zh": "3"
        },
        "hint": {
         "en": "Three is in the right pair, but it is the smaller number.",
         "zh": "3 是正确数对中的一个，但它是较小的数。"
        }
       },
       "C": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "With 12, the other number would be 2. Their sum is 14.",
         "zh": "如果一个数是 12，另一个就是 2。两数和为 14。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "In the pair (3,8), the larger number is 8.",
       "zh": "因数对 (3,8) 中较大的数是 8。"
      }
     }
    ]
   },
   {
    "id": "2006Q10",
    "name": {
     "en": "Plotter",
     "zh": "坐标兽"
    },
    "title": {
     "en": "Plot ordered factor pairs",
     "zh": "把有序因数对画成点"
    },
    "stem": {
     "en": "Jorge’s teacher asks him to plot all the ordered pairs (w,l) of positive integers in which w is the width and l is the length of a rectangle with area 12. What should his graph look like?",
     "zh": "老师让 Jorge 画出所有符合条件的正整数有序数对 (w,l)：w 是长方形的宽，l 是长，面积为 12。他应该画出哪幅图？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which equation must every plotted pair satisfy?",
       "zh": "每个要画出的数对必须满足哪个等式？"
      },
      "options": {
       "A": {
        "text": {
         "en": "w + l = 12",
         "zh": "w + l = 12"
        },
        "hint": {
         "en": "The area of a rectangle is the product of its dimensions.",
         "zh": "长方形面积是长与宽的乘积。"
        }
       },
       "B": {
        "text": {
         "en": "2(w + l) = 12",
         "zh": "2(w + l) = 12"
        },
        "hint": {
         "en": "That formula measures perimeter. The number 12 is an area.",
         "zh": "这是周长公式。题目中的 12 是面积。"
        }
       },
       "C": {
        "text": {
         "en": "w × l = 12",
         "zh": "w × l = 12"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Area: w × l = 12.",
       "zh": "面积：w × l = 12。"
      }
     },
     {
      "prompt": {
       "en": "Which list contains all possible widths?",
       "zh": "哪一列包含所有可能的宽？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1, 2, 3, 4, 6, 12",
         "zh": "1, 2, 3, 4, 6, 12"
        }
       },
       "B": {
        "text": {
         "en": "1, 2, 3",
         "zh": "1, 2, 3"
        },
        "hint": {
         "en": "(1,12) and (12,1) plot as two distinct points. Include both orders.",
         "zh": "(1,12) 与 (12,1) 是两个不同的点。要考虑两个顺序。"
        }
       },
       "C": {
        "text": {
         "en": "1, 2, 3, 4, 5, 6",
         "zh": "1, 2, 3, 4, 5, 6"
        },
        "hint": {
         "en": "Test w = 5. Is the corresponding length 12/5 an integer?",
         "zh": "试试 w = 5。对应的长 12/5 是整数吗？"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "(1,12), (2,6), (3,4), (4,3), (6,2), (12,1)",
       "zh": "(1,12)、(2,6)、(3,4)、(4,3)、(6,2)、(12,1)"
      }
     },
     {
      "prompt": {
       "en": "What happens to l as w increases?",
       "zh": "w 增大时，l 怎样变化？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It increases",
         "zh": "不断增大"
        },
        "hint": {
         "en": "Compare l = 12 at w = 1 with l = 6 at w = 2.",
         "zh": "比较 w = 1 时的 l = 12 和 w = 2 时的 l = 6。"
        }
       },
       "B": {
        "text": {
         "en": "It decreases, but the points do not form a straight line",
         "zh": "逐渐减小，但这些点不在一条直线上"
        }
       },
       "C": {
        "text": {
         "en": "It decreases along a straight line",
         "zh": "沿一条直线下降"
        },
        "hint": {
         "en": "For equal width increases from 1 to 2 and 2 to 3, the length drops by different amounts.",
         "zh": "宽从 1 增至 2、再从 2 增至 3 时，增量相同，但长的减少量不同。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The points descend and are not collinear.",
       "zh": "点从左上往右下分布，且不共线。"
      }
     },
     {
      "prompt": {
       "en": "Which of the original graphs matches these points?",
       "zh": "原题中的哪幅图符合这些点的分布？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Graph B",
         "zh": "图 B"
        },
        "hint": {
         "en": "Graph B rises. Increasing the width must decrease the length to keep the same area.",
         "zh": "图 B 的点向右上方排列。面积不变时，增大宽需要减小长。"
        }
       },
       "B": {
        "text": {
         "en": "Graph C",
         "zh": "图 C"
        },
        "hint": {
         "en": "Graph C descends on one straight line. The points (1,12), (2,6), and (3,4) have unequal slopes between neighbors.",
         "zh": "图 C 的点排成一条直线。(1,12)、(2,6)、(3,4) 相邻两点连线的斜率却不同。"
        }
       },
       "C": {
        "text": {
         "en": "Graph A",
         "zh": "图 A"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Graph A has the six decreasing, noncollinear points with the required widths and lengths.",
       "zh": "图 A 中的六个点随宽增大而下降，并且不共线，符合题意。"
      }
     }
    ],
    "figure": {
     "source": "questions/2006Q10.webp",
     "description": {
      "en": "Five plots of length versus width. A falls steeply and then flattens. B rises along a line. C falls along a line. D is horizontal. E is vertical.",
      "zh": "五幅以宽为横轴、长为纵轴的图。A 的点先陡降、后趋平；B 的点沿直线上升；C 的点沿直线下降；D 的点排成水平线；E 的点排成竖直线。"
     }
    }
   },
   {
    "id": "2007Q10",
    "name": {
     "en": "Boxi",
     "zh": "方框兽"
    },
    "title": {
     "en": "Apply a factor-sum rule twice",
     "zh": "从内到外求两次因数和"
    },
    "stem": {
     "en": "For each positive integer n, a box around n means the sum of its positive factors. For example, a box around 6 means 1 + 2 + 3 + 6 = 12. What is the value of 11 inside two nested boxes?",
     "zh": "对每个正整数 n，在 n 外面画一个方框，表示 n 的所有正因数之和。例如，6 外面加一层方框等于 1 + 2 + 3 + 6 = 12。11 外面套两层方框，结果是多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is the value of the inner box around 11?",
       "zh": "内层方框里的 11 经运算后等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "12",
         "zh": "12"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "Two is the count of the factors 1 and 11. The rule asks for their sum.",
         "zh": "2 是因数 1 和 11 的个数。题目要求把它们相加。"
        }
       },
       "C": {
        "text": {
         "en": "11",
         "zh": "11"
        },
        "hint": {
         "en": "A prime number still has 1 as a positive factor in addition to itself.",
         "zh": "质数除了它本身以外，还有正因数 1。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The inner box gives 12.",
       "zh": "内层方框的值是 12。"
      }
     },
     {
      "prompt": {
       "en": "Which positive factors go into the sum for the outer box?",
       "zh": "外层方框要求把哪些正因数相加？"
      },
      "options": {
       "A": {
        "text": {
         "en": "1, 11",
         "zh": "1、11"
        },
        "hint": {
         "en": "That was the inner box. The outer box now uses 12 as its input.",
         "zh": "这是内层的运算。外层方框的输入已经是 12。"
        }
       },
       "B": {
        "text": {
         "en": "1, 2, 3, 12",
         "zh": "1、2、3、12"
        },
        "hint": {
         "en": "Complete both sides of the pairs 2 × 6 and 3 × 4.",
         "zh": "补全 2 × 6 和 3 × 4 两对因数。"
        }
       },
       "C": {
        "text": {
         "en": "1, 2, 3, 4, 6, 12",
         "zh": "1、2、3、4、6、12"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Outer sum: 1 + 2 + 3 + 4 + 6 + 12.",
       "zh": "外层的和：1 + 2 + 3 + 4 + 6 + 12。"
      }
     },
     {
      "prompt": {
       "en": "What is the value of the two nested boxes?",
       "zh": "两层方框的最终结果是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "13",
         "zh": "13"
        },
        "hint": {
         "en": "Thirteen only adds the pair (1,12). Include the other two pairs.",
         "zh": "13 只加了 (1,12) 这对。还有两对要加上。"
        }
       },
       "B": {
        "text": {
         "en": "28",
         "zh": "28"
        }
       },
       "C": {
        "text": {
         "en": "24",
         "zh": "24"
        },
        "hint": {
         "en": "Check your sum by grouping: (1 + 12) + (2 + 6) + (3 + 4).",
         "zh": "把和分组后重算：(1 + 12) + (2 + 6) + (3 + 4)。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The three pairs contribute 13, 8, and 7, for a total of 28.",
       "zh": "三对因数的和分别为 13、8、7，总和为 28。"
      }
     }
    ]
   },
   {
    "id": "2016Q7",
    "name": {
     "en": "Square",
     "zh": "平方兽"
    },
    "title": {
     "en": "Check the parity of prime exponents",
     "zh": "用质因数指数的奇偶性判断完全平方数"
    },
    "stem": {
     "en": "Which of these numbers is not a perfect square: 1^{2016}, 2^{2017}, 3^{2018}, 4^{2019}, or 5^{2020}?",
     "zh": "在 1^{2016}、2^{2017}、3^{2018}、4^{2019}、5^{2020} 中，哪个不是完全平方数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What must be true in the prime factorization of a perfect square?",
       "zh": "完全平方数的质因数分解必须满足什么条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "The number must be even",
         "zh": "这个数必须是偶数"
        },
        "hint": {
         "en": "Try 3² = 9. The relevant parity is in the exponents.",
         "zh": "看看 3² = 9。相关的是指数的奇偶性。"
        }
       },
       "B": {
        "text": {
         "en": "At least one prime exponent is even",
         "zh": "至少有一个质因数的指数是偶数"
        },
        "hint": {
         "en": "In 12 = 2² × 3, the factor 3 is unpaired even though the 2s form a pair.",
         "zh": "在 12 = 2² × 3 中，两个 2 能配对，但还有一个 3 无法配对。"
        }
       },
       "C": {
        "text": {
         "en": "Every prime exponent is even",
         "zh": "每个质因数的指数都是偶数"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "A square has even prime exponents.",
       "zh": "平方数的质因数指数全为偶数。"
      }
     },
     {
      "prompt": {
       "en": "How can you write 4^{2019} as a power of 2?",
       "zh": "怎样把 4^{2019} 写成 2 的幂？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2^{2019}",
         "zh": "2^{2019}"
        },
        "hint": {
         "en": "Every factor of 4 contains two factors of 2.",
         "zh": "每个因数 4 都提供两个因数 2。"
        }
       },
       "B": {
        "text": {
         "en": "2^{4038}",
         "zh": "2^{4038}"
        }
       },
       "C": {
        "text": {
         "en": "2^{2021}",
         "zh": "2^{2021}"
        },
        "hint": {
         "en": "When raising a power to a power, multiply the exponents.",
         "zh": "幂的乘方应把指数相乘。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "4^{2019} = 2^{4038} is a square.",
       "zh": "4^{2019} = 2^{4038} 是一个平方数。"
      }
     },
     {
      "prompt": {
       "en": "Which number is not a perfect square?",
       "zh": "哪个数不是完全平方数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2^{2017}",
         "zh": "2^{2017}"
        }
       },
       "B": {
        "text": {
         "en": "3^{2018}",
         "zh": "3^{2018}"
        },
        "hint": {
         "en": "The exponent 2018 is even, so the factors of 3 pair up.",
         "zh": "2018 是偶数，每个因数 3 都能配到另一个 3。"
        }
       },
       "C": {
        "text": {
         "en": "4^{2019}",
         "zh": "4^{2019}"
        },
        "hint": {
         "en": "The base 4 is itself a square. Rewrite it as a power of 2 before checking parity.",
         "zh": "底数 4 本身就是平方数。先把它写成 2 的幂，再检查指数奇偶。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The powers 3^{2018} and 5^{2020} have even prime exponents. So does 4^{2019}, and 1^{2016} = 1. Only 2^{2017} has an odd prime exponent.",
       "zh": "3^{2018} 和 5^{2020} 的质因数指数为偶数，4^{2019} 也是，且 1^{2016} = 1。只有 2^{2017} 的质因数指数为奇数。"
      }
     }
    ]
   },
   {
    "id": "2024Q4",
    "name": {
     "en": "Skip",
     "zh": "跳格兽"
    },
    "title": {
     "en": "Find the square in a short interval",
     "zh": "在小范围内找平方数"
    },
    "stem": {
     "en": "When Yunji added all the integers from 1 to 9, she mistakenly left out a number. Her incorrect sum turned out to be a square number. Which number did Yunji leave out?",
     "zh": "Yunji 把 1 到 9 的整数相加时漏掉了一个数，算出的和恰好是平方数。她漏掉了哪个数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is the sum before leaving out a number?",
       "zh": "不漏数时，1 到 9 的和是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "45",
         "zh": "45"
        }
       },
       "B": {
        "text": {
         "en": "40",
         "zh": "40"
        },
        "hint": {
         "en": "Four pairs add to 10 each. The middle number 5 is still left to add.",
         "zh": "四对数各加成 10。还要加上中间的 5。"
        }
       },
       "C": {
        "text": {
         "en": "50",
         "zh": "50"
        },
        "hint": {
         "en": "Pair the outside numbers inward. After four pairs, only 5 remains.",
         "zh": "从两头向中间配对。得到四对之后，只剩下一个 5。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Full sum: 45.",
       "zh": "完整的和是 45。"
      }
     },
     {
      "prompt": {
       "en": "What range contains the incomplete sum?",
       "zh": "漏掉一个数后的和落在哪个范围？"
      },
      "options": {
       "A": {
        "text": {
         "en": "35 through 44",
         "zh": "35 到 44"
        },
        "hint": {
         "en": "The largest allowed subtraction is 9, so the smallest incomplete sum is 45 − 9.",
         "zh": "最多只能减去 9，因此最小的和是 45 − 9。"
        }
       },
       "B": {
        "text": {
         "en": "36 through 44",
         "zh": "36 到 44"
        }
       },
       "C": {
        "text": {
         "en": "36 through 45",
         "zh": "36 到 45"
        },
        "hint": {
         "en": "At least 1 must be left out. The incomplete sum cannot still equal 45.",
         "zh": "至少漏掉 1，所以剩下的和不可能仍是 45。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The incomplete sum is between 36 and 44, inclusive.",
       "zh": "漏掉一个数后的和在 36 到 44 之间，包括端点。"
      }
     },
     {
      "prompt": {
       "en": "Which perfect square is in that range?",
       "zh": "这个范围内的完全平方数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "25",
         "zh": "25"
        },
        "hint": {
         "en": "25 = 5², but the smallest possible incomplete sum is 36.",
         "zh": "25 = 5²，但是漏数后的和最小是 36。"
        }
       },
       "B": {
        "text": {
         "en": "49",
         "zh": "49"
        },
        "hint": {
         "en": "49 = 7², which is even larger than the full sum of 45.",
         "zh": "49 = 7²，比没漏数时的和 45 还大。"
        }
       },
       "C": {
        "text": {
         "en": "36",
         "zh": "36"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Incomplete sum: 36.",
       "zh": "漏数后的和是 36。"
      }
     },
     {
      "prompt": {
       "en": "What number was left out?",
       "zh": "漏掉的数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "Leaving out 8 gives 37. Compare that with the square 36.",
         "zh": "漏掉 8 会得到 37。题目中的平方数是 36。"
        }
       },
       "B": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "Six is the square root of 36. To find what was left out, compare the two sums.",
         "zh": "6 是 36 的平方根。要找漏掉的数，应比较前后的两个和。"
        }
       },
       "C": {
        "text": {
         "en": "9",
         "zh": "9"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The omitted number is 45 − 36 = 9.",
       "zh": "漏掉的数是 45 − 36 = 9。"
      }
     }
    ]
   },
   {
    "id": "2009Q17",
    "name": {
     "en": "Parity",
     "zh": "指数兽"
    },
    "title": {
     "en": "Complete prime exponents",
     "zh": "补齐质因数的指数"
    },
    "stem": {
     "en": "Let x be the smallest positive integer for which 360 × x is a perfect square, and y the smallest positive integer for which 360 × y is a perfect cube. What is x + y?",
     "zh": "使 360 × x 成为完全平方数的最小正整数是 x，使 360 × y 成为完全立方数的最小正整数是 y。x + y 等于多少？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which is the prime factorization of 360?",
       "zh": "360 的质因数分解是哪一个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2³ × 3 × 5",
         "zh": "2³ × 3 × 5"
        },
        "hint": {
         "en": "The 9 in 360 = 36 × 10 gives two factors of 3.",
         "zh": "360 = 36 × 10，其中的 9 提供两个因数 3。"
        }
       },
       "B": {
        "text": {
         "en": "2³ × 3² × 5",
         "zh": "2³ × 3² × 5"
        }
       },
       "C": {
        "text": {
         "en": "2² × 3² × 5",
         "zh": "2² × 3² × 5"
        },
        "hint": {
         "en": "36 gives two factors of 2, and 10 contributes one more.",
         "zh": "36 提供两个因数 2，10 还提供一个。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "360 = 2³ × 3² × 5.",
       "zh": "360 = 2³ × 3² × 5。"
      }
     },
     {
      "prompt": {
       "en": "Which is the smallest multiplier x that makes a square?",
       "zh": "使乘积成为平方数的最小乘数 x 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "10",
         "zh": "10"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "That makes the exponent of 2 even but leaves the exponent of 5 odd.",
         "zh": "这样只把 2 的指数变为偶数，5 的指数仍为奇数。"
        }
       },
       "C": {
        "text": {
         "en": "30",
         "zh": "30"
        },
        "hint": {
         "en": "The exponent of 3 is 2 already. Multiplying by another 3 would make it odd.",
         "zh": "3 的指数已经是 2。再乘一个 3 会把指数变成奇数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Square multiplier: x = 10.",
       "zh": "平方数所需乘数：x = 10。"
      }
     },
     {
      "prompt": {
       "en": "Which is the smallest multiplier y that makes a cube?",
       "zh": "使乘积成为立方数的最小乘数 y 是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "15",
         "zh": "15"
        },
        "hint": {
         "en": "One extra 5 would bring its exponent to 2. For a cube, raise that exponent to 3.",
         "zh": "再乘一个 5 只能把 5 的指数变成 2。立方数需要把它补到 3。"
        }
       },
       "B": {
        "text": {
         "en": "150",
         "zh": "150"
        },
        "hint": {
         "en": "The exponent of 2 is already a multiple of 3. Multiplying by another 2 would spoil it.",
         "zh": "2 的指数已经是 3 的倍数。再乘一个 2 会破坏这个条件。"
        }
       },
       "C": {
        "text": {
         "en": "75",
         "zh": "75"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Cube multiplier: y = 75.",
       "zh": "立方数所需乘数：y = 75。"
      }
     },
     {
      "prompt": {
       "en": "What is x + y?",
       "zh": "x + y 等于多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "80",
         "zh": "80"
        },
        "hint": {
         "en": "Add the square multiplier 10 to the cube multiplier 75.",
         "zh": "把平方数所需乘数 10 与立方数所需乘数 75 相加。"
        }
       },
       "B": {
        "text": {
         "en": "85",
         "zh": "85"
        }
       },
       "C": {
        "text": {
         "en": "165",
         "zh": "165"
        },
        "hint": {
         "en": "Sum only the smallest multipliers, 10 and 75.",
         "zh": "只把两个最小乘数 10 和 75 相加。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "The required sum is 10 + 75 = 85.",
       "zh": "所求的和是 10 + 75 = 85。"
      }
     }
    ]
   },
   {
    "id": "2018Q18",
    "name": {
     "en": "Branches",
     "zh": "分枝兽"
    },
    "title": {
     "en": "Count divisors by exponent choices",
     "zh": "用指数选择数计算因数个数"
    },
    "stem": {
     "en": "How many positive factors does 23,232 have?",
     "zh": "23,232 有多少个正因数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "Which is the complete prime factorization of 23,232?",
       "zh": "23,232 的完整质因数分解是哪一个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "2⁵ × 3 × 11²",
         "zh": "2⁵ × 3 × 11²"
        },
        "hint": {
         "en": "After dividing by 11² = 121, the quotient is 192 = 64 × 3.",
         "zh": "除以 11² = 121 后，商是 192 = 64 × 3。"
        }
       },
       "B": {
        "text": {
         "en": "2⁶ × 3 × 11",
         "zh": "2⁶ × 3 × 11"
        },
        "hint": {
         "en": "Dividing once by 11 gives 2112, which is still a multiple of 11.",
         "zh": "除以 11 一次得到 2112，它仍是 11 的倍数。"
        }
       },
       "C": {
        "text": {
         "en": "2⁶ × 3 × 11²",
         "zh": "2⁶ × 3 × 11²"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "23,232 = 2⁶ × 3 × 11².",
       "zh": "23,232 = 2⁶ × 3 × 11²。"
      }
     },
     {
      "prompt": {
       "en": "How many exponent choices are there for 2, 3, and 11, respectively?",
       "zh": "2、3、11 的指数分别有多少种选法？"
      },
      "options": {
       "A": {
        "text": {
         "en": "7, 2, 3",
         "zh": "7、2、3"
        }
       },
       "B": {
        "text": {
         "en": "6, 1, 2",
         "zh": "6、1、2"
        },
        "hint": {
         "en": "Zero is a choice for each exponent. It means that the corresponding prime is absent.",
         "zh": "每个指数都可以取 0，表示不选这个质因数。"
        }
       },
       "C": {
        "text": {
         "en": "7, 1, 3",
         "zh": "7、1、3"
        },
        "hint": {
         "en": "The prime 3 may be included once or left out, so it has two choices.",
         "zh": "质因数 3 可以选一次，也可以不选，因此有两种选法。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Choice counts: 7, 2, and 3.",
       "zh": "选法数：7、2、3。"
      }
     },
     {
      "prompt": {
       "en": "How many positive factors does 23,232 have?",
       "zh": "23,232 一共有多少个正因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "Each choice for 2 can be combined with every choice for 3 and 11. Multiply the counts.",
         "zh": "每种 2 的指数都能与 3 和 11 的每种指数组合。应把选法数相乘。"
        }
       },
       "B": {
        "text": {
         "en": "36",
         "zh": "36"
        },
        "hint": {
         "en": "The exponent of 2 can be 0 through 6, which gives seven choices.",
         "zh": "2 的指数从 0 到 6，一共有七种选法。"
        }
       },
       "C": {
        "text": {
         "en": "42",
         "zh": "42"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Every exponent triple gives a distinct divisor. The count is 7 × 2 × 3 = 42.",
       "zh": "每组指数对应一个不同的因数，所以共有 7 × 2 × 3 = 42 个。"
      }
     }
    ]
   },
   {
    "id": "2020Q17",
    "name": {
     "en": "Sieve",
     "zh": "筛选兽"
    },
    "title": {
     "en": "Exclude the divisors with few factors",
     "zh": "排除因数个数较少的数"
    },
    "stem": {
     "en": "How many factors of 2020 have more than 3 factors? For example, 12 has 6 factors: 1, 2, 3, 4, 6, and 12.",
     "zh": "2020 的正因数中，有多少个数本身有超过 3 个正因数？例如，12 有 6 个正因数：1、2、3、4、6、12。"
    },
    "steps": [
     {
      "prompt": {
       "en": "First, how many positive factors does 2020 have altogether?",
       "zh": "先求 2020 一共有多少个正因数。"
      },
      "options": {
       "A": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "In 2020 = 2² × 5 × 101, each of 5 and 101 may be included or omitted.",
         "zh": "2020 = 2² × 5 × 101，其中 5 和 101 都可以选或不选。"
        }
       },
       "B": {
        "text": {
         "en": "12",
         "zh": "12"
        }
       },
       "C": {
        "text": {
         "en": "16",
         "zh": "16"
        },
        "hint": {
         "en": "The exponent of 2 can be 0, 1, or 2. That gives three choices, not four.",
         "zh": "2 的指数可以取 0、1、2，一共有三种选法。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "There are 12 positive factors in all.",
       "zh": "共有 12 个正因数。"
      }
     },
     {
      "prompt": {
       "en": "Which numbers have at most three positive factors?",
       "zh": "哪些数的正因数个数不超过三个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "Only primes",
         "zh": "只有质数"
        },
        "hint": {
         "en": "Include 1, which has one factor, and think about p² with factors 1, p, p².",
         "zh": "还要包括只有一个因数的 1，再想想只有 1、p、p² 三个因数的 p²。"
        }
       },
       "B": {
        "text": {
         "en": "1, primes, and products of two different primes",
         "zh": "1、质数和两个不同质数的积"
        },
        "hint": {
         "en": "If p and q differ, pq has four factors: 1, p, q, pq.",
         "zh": "如果 p 和 q 是不同质数，那么 pq 有 1、p、q、pq 四个因数。"
        }
       },
       "C": {
        "text": {
         "en": "1, primes, and squares of primes",
         "zh": "1、质数和质数的平方"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Exclude 1, all primes, and prime squares.",
       "zh": "排除 1、质数和质数的平方。"
      }
     },
     {
      "prompt": {
       "en": "How many divisors of 2020 should be excluded?",
       "zh": "2020 的正因数中应排除多少个？"
      },
      "options": {
       "A": {
        "text": {
         "en": "5",
         "zh": "5"
        }
       },
       "B": {
        "text": {
         "en": "4",
         "zh": "4"
        },
        "hint": {
         "en": "Include the prime square 2² = 4 as well as 1 and the three primes.",
         "zh": "除了 1 和三个质数，还要排除质数的平方 2² = 4。"
        }
       },
       "C": {
        "text": {
         "en": "7",
         "zh": "7"
        },
        "hint": {
         "en": "Neither 5² nor 101² divides 2020. Their exponents in 2020 are only 1.",
         "zh": "5² 和 101² 都不能整除 2020，因为它们的质数指数在 2020 中都只有 1。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Exclude 1, 2, 5, 101, and 4.",
       "zh": "排除 1、2、5、101、4。"
      }
     },
     {
      "prompt": {
       "en": "How many factors of 2020 have more than three factors?",
       "zh": "2020 有多少个因数本身有超过三个因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "5",
         "zh": "5"
        },
        "hint": {
         "en": "Five is the count you remove. Subtract it from the total of 12.",
         "zh": "5 是被排除的个数，要从总数 12 中减去。"
        }
       },
       "B": {
        "text": {
         "en": "7",
         "zh": "7"
        }
       },
       "C": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "Do not forget to remove 1, which has only one positive factor.",
         "zh": "别忘了排除 1。1 只有一个正因数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "After excluding the five cases, 12 − 5 = 7 factors remain.",
       "zh": "排除五种情况后，还剩 12 − 5 = 7 个因数。"
      }
     }
    ]
   },
   {
    "id": "2015Q22",
    "name": {
     "en": "File",
     "zh": "排队兽"
    },
    "title": {
     "en": "Count equal-row arrangements",
     "zh": "用因数个数计算等长排法"
    },
    "stem": {
     "en": "On June 1, a group of students stands in rows of 15. On June 2, the same group forms one long row. On June 3, there is one student in each row. On June 4, there are 6 students per row. They use a different number of students per row each day through June 12. On June 13, they cannot find a new arrangement. What is the smallest possible number of students?",
     "zh": "6 月 1 日，一群学生按每排 15 人站队。6 月 2 日，他们站成一长排。6 月 3 日，每排只有 1 人。6 月 4 日，每排 6 人。到 6 月 12 日为止，每天的每排人数都不同。6 月 13 日，他们找不到新的排法。最少可能有多少名学生？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What does one possible number of students per row represent?",
       "zh": "一种可行的每排人数对应总人数的什么数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "A positive divisor; there are exactly 12 divisors",
         "zh": "一个正因数，总人数恰有 12 个正因数"
        }
       },
       "B": {
        "text": {
         "en": "A positive divisor; there are exactly 13 divisors",
         "zh": "一个正因数，总人数恰有 13 个正因数"
        },
        "hint": {
         "en": "They can find arrangements through June 12. June 13 contributes no new divisor.",
         "zh": "到 6 月 12 日为止都能找到新排法。6 月 13 日没有新的因数。"
        }
       },
       "C": {
        "text": {
         "en": "A multiple of the total",
         "zh": "总人数的倍数"
        },
        "hint": {
         "en": "The total equals students per row multiplied by the number of rows.",
         "zh": "总人数等于每排人数乘以排数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "The total has exactly 12 positive divisors.",
       "zh": "总人数恰有 12 个正因数。"
      }
     },
     {
      "prompt": {
       "en": "What is the least common multiple of 15 and 6?",
       "zh": "15 和 6 的最小公倍数是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "21",
         "zh": "21"
        },
        "hint": {
         "en": "Adding 6 and 15 does not ensure that both numbers divide the total.",
         "zh": "把 6 和 15 相加，并不能确保它们都能整除总人数。"
        }
       },
       "B": {
        "text": {
         "en": "90",
         "zh": "90"
        },
        "hint": {
         "en": "Multiplying 6 by 15 counts their shared factor 3 twice. Use the least common multiple.",
         "zh": "6 与 15 相乘，把共有因数 3 算了两次。应找最小公倍数。"
        }
       },
       "C": {
        "text": {
         "en": "30",
         "zh": "30"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Check multiples of 30 in increasing order.",
       "zh": "从小到大检查 30 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "How many positive divisors does the first candidate, 30, have?",
       "zh": "第一个候选数 30 有多少个正因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "For each of three primes, choose whether to include it. Multiply the three choice counts.",
         "zh": "三个质因数各有选或不选两种可能，应把三种选法数相乘。"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        }
       },
       "C": {
        "text": {
         "en": "12",
         "zh": "12"
        },
        "hint": {
         "en": "In 30 = 2 × 3 × 5, each prime has exponent 1. Each divisor uses exponent 0 or 1.",
         "zh": "30 = 2 × 3 × 5，每个质因数的指数都是 1。因数中每个指数只能取 0 或 1。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "30 has only 8 divisors. Check 60 next.",
       "zh": "30 只有 8 个因数，接着检查 60。"
      }
     },
     {
      "prompt": {
       "en": "Which is the smallest possible group size?",
       "zh": "人数最少可能是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "60",
         "zh": "60"
        }
       },
       "B": {
        "text": {
         "en": "90",
         "zh": "90"
        },
        "hint": {
         "en": "Ninety has 12 divisors, but check 60 = 2² × 3 × 5 before choosing it.",
         "zh": "90 有 12 个因数，但在选它之前要检查更小的 60 = 2² × 3 × 5。"
        }
       },
       "C": {
        "text": {
         "en": "30",
         "zh": "30"
        },
        "hint": {
         "en": "Thirty meets the multiple condition but has only eight divisors.",
         "zh": "30 符合公倍数条件，但只有八个因数。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "60 = 2² × 3 × 5 has 3 × 2 × 2 = 12 divisors. The only smaller positive multiple, 30, fails, so 60 is the minimum.",
       "zh": "60 = 2² × 3 × 5，有 3 × 2 × 2 = 12 个因数。唯一更小的正倍数 30 不符合条件，所以最少有 60 人。"
      }
     }
    ]
   },
   {
    "id": "2018Q25",
    "name": {
     "en": "Cubix",
     "zh": "立方兽"
    },
    "title": {
     "en": "Count integer cube roots",
     "zh": "数出范围内的整数立方根"
    },
    "stem": {
     "en": "How many perfect cubes lie between 2⁸ + 1 and 2¹⁸ + 1, inclusive?",
     "zh": "从 2⁸ + 1 到 2¹⁸ + 1（包括端点），有多少个完全立方数？"
    },
    "steps": [
     {
      "prompt": {
       "en": "What is the smallest integer cube root that qualifies?",
       "zh": "符合条件的最小整数立方根是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "6",
         "zh": "6"
        },
        "hint": {
         "en": "6³ = 216, which is below the lower endpoint 2⁸ + 1 = 257.",
         "zh": "6³ = 216，小于下限 2⁸ + 1 = 257。"
        }
       },
       "B": {
        "text": {
         "en": "8",
         "zh": "8"
        },
        "hint": {
         "en": "Check 7³ before starting at 8. It equals 343.",
         "zh": "从 8 开始前，先检查 7³，它等于 343。"
        }
       },
       "C": {
        "text": {
         "en": "7",
         "zh": "7"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Smallest root: 7.",
       "zh": "最小立方根：7。"
      }
     },
     {
      "prompt": {
       "en": "What is the largest integer cube root that qualifies?",
       "zh": "符合条件的最大整数立方根是多少？"
      },
      "options": {
       "A": {
        "text": {
         "en": "63",
         "zh": "63"
        },
        "hint": {
         "en": "2¹⁸ = (2⁶)³ already lies within the interval, one below the upper endpoint.",
         "zh": "2¹⁸ = (2⁶)³ 已经在范围内，恰好比上限小 1。"
        }
       },
       "B": {
        "text": {
         "en": "64",
         "zh": "64"
        }
       },
       "C": {
        "text": {
         "en": "65",
         "zh": "65"
        },
        "hint": {
         "en": "The upper endpoint is 64³ + 1. The next cube is more than 1 above 64³.",
         "zh": "上限是 64³ + 1。下一个立方数比 64³ 大得不止 1。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Roots range from 7 through 64.",
       "zh": "立方根可取 7 到 64。"
      }
     },
     {
      "prompt": {
       "en": "How many integer roots are there from 7 through 64, including both?",
       "zh": "从 7 到 64（包括两端）共有多少个整数立方根？"
      },
      "options": {
       "A": {
        "text": {
         "en": "58",
         "zh": "58"
        }
       },
       "B": {
        "text": {
         "en": "57",
         "zh": "57"
        },
        "hint": {
         "en": "64 − 7 counts the gaps between roots. Add one to count both ends.",
         "zh": "64 − 7 数的是相邻整数之间的间隔。两端都计入时还要加 1。"
        }
       },
       "C": {
        "text": {
         "en": "64",
         "zh": "64"
        },
        "hint": {
         "en": "The roots 1 through 6 lie below the allowed range.",
         "zh": "立方根 1 到 6 都在允许范围之外。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "There is one cube for each integer root in the range. The count is 64 − 7 + 1 = 58.",
       "zh": "范围内的每个整数立方根对应一个立方数，因此共有 64 − 7 + 1 = 58 个。"
      }
     }
    ]
   },
   {
    "id": "2025Q23",
    "name": {
     "en": "Twinline",
     "zh": "双生兽"
    },
    "title": {
     "en": "Factor a square minus one",
     "zh": "用平方差分解质数乘积"
    },
    "stem": {
     "en": "How many four-digit numbers have all three properties? (I) The tens and ones digits are both 9. (II) The number is 1 less than a perfect square. (III) The number is the product of exactly two prime numbers.",
     "zh": "有多少个四位数同时满足以下三个条件？（I）十位和个位都是 9。（II）它比某个完全平方数小 1。（III）它恰好是两个质数的乘积。"
    },
    "steps": [
     {
      "prompt": {
       "en": "If N + 1 = k², what must be true of k?",
       "zh": "如果 N + 1 = k²，k 必须满足什么条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "It must end in 9",
         "zh": "个位一定是 9"
        },
        "hint": {
         "en": "It is N that ends in 99. Adding one makes k² end in 00.",
         "zh": "末两位是 99 的是 N。加 1 后，k² 的末两位变成 00。"
        }
       },
       "B": {
        "text": {
         "en": "It must be a multiple of 10",
         "zh": "必须是 10 的倍数"
        }
       },
       "C": {
        "text": {
         "en": "It only needs to be even",
         "zh": "只需要是偶数"
        },
        "hint": {
         "en": "The square has factors 2 and 5. Both must also divide its root.",
         "zh": "平方数含因数 2 和 5，平方根也必须同时被 2 和 5 整除。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "k is a multiple of 10.",
       "zh": "k 是 10 的倍数。"
      }
     },
     {
      "prompt": {
       "en": "Which values of k make k² − 1 a four-digit number?",
       "zh": "哪些 k 的值会使 k² − 1 是四位数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "30, 40, …, 100",
         "zh": "30、40、…、100"
        },
        "hint": {
         "en": "Check k = 30. Its square minus one is only 899.",
         "zh": "检查 k = 30，平方减 1 只有 899。"
        }
       },
       "B": {
        "text": {
         "en": "40, 50, …, 90",
         "zh": "40、50、…、90"
        },
        "hint": {
         "en": "At k = 100, the square minus one is 9999, still four digits.",
         "zh": "当 k = 100 时，平方减 1 是 9999，仍是四位数。"
        }
       },
       "C": {
        "text": {
         "en": "40, 50, …, 100",
         "zh": "40、50、…、100"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "Possible roots: 40, 50, 60, 70, 80, 90, 100.",
       "zh": "候选平方根：40、50、60、70、80、90、100。"
      }
     },
     {
      "prompt": {
       "en": "Which factorization identifies the two candidates that both must be prime?",
       "zh": "哪种分解能得到两个都必须是质数的因数？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(k − 1)(k + 1)",
         "zh": "(k − 1)(k + 1)"
        }
       },
       "B": {
        "text": {
         "en": "(k − 1)²",
         "zh": "(k − 1)²"
        },
        "hint": {
         "en": "Expand: (k − 1)² has a −2k term. Use the difference of squares k² − 1².",
         "zh": "展开后会多出 −2k。应使用平方差 k² − 1²。"
        }
       },
       "C": {
        "text": {
         "en": "k(k − 1)",
         "zh": "k(k − 1)"
        },
        "hint": {
         "en": "That product is k² − k, so it subtracts k rather than 1.",
         "zh": "这个积是 k² − k，减掉的是 k。"
        }
       }
      },
      "correct": "A",
      "takeaway": {
       "en": "Both k − 1 and k + 1 must be prime.",
       "zh": "k − 1 和 k + 1 都必须是质数。"
      }
     },
     {
      "prompt": {
       "en": "Which is the complete list of qualifying prime pairs?",
       "zh": "所有满足条件的质数对是哪一组？"
      },
      "options": {
       "A": {
        "text": {
         "en": "(49,51), (59,61)",
         "zh": "(49,51)、(59,61)"
        },
        "hint": {
         "en": "49 = 7² and 51 = 3 × 17, so the first pair cannot qualify.",
         "zh": "49 = 7²，51 = 3 × 17，第一对不符合条件。"
        }
       },
       "B": {
        "text": {
         "en": "(59,61) only",
         "zh": "只有 (59,61)"
        }
       },
       "C": {
        "text": {
         "en": "(59,61), (89,91)",
         "zh": "(59,61)、(89,91)"
        },
        "hint": {
         "en": "Check 91 = 7 × 13. It is not prime.",
         "zh": "91 = 7 × 13，它不是质数。"
        }
       }
      },
      "correct": "B",
      "takeaway": {
       "en": "Only k = 60 works, giving N = 3599.",
       "zh": "只有 k = 60 符合条件，得到 N = 3599。"
      }
     },
     {
      "prompt": {
       "en": "How many four-digit numbers have all three properties?",
       "zh": "有多少个四位数同时满足三个条件？"
      },
      "options": {
       "A": {
        "text": {
         "en": "0",
         "zh": "0"
        },
        "hint": {
         "en": "Check 3599: it ends in 99, its successor is 60², and 3599 = 59 × 61.",
         "zh": "检查 3599：末两位为 99，下一数是 60²，且 3599 = 59 × 61。"
        }
       },
       "B": {
        "text": {
         "en": "2",
         "zh": "2"
        },
        "hint": {
         "en": "59 and 61 give one product, regardless of their order.",
         "zh": "59 与 61 不论按哪个顺序相乘，都只得到同一个数。"
        }
       },
       "C": {
        "text": {
         "en": "1",
         "zh": "1"
        }
       }
      },
      "correct": "C",
      "takeaway": {
       "en": "The only qualifying number is 59 × 61 = 3599, so the count is 1.",
       "zh": "唯一符合条件的数是 59 × 61 = 3599，所以共有 1 个。"
      }
     }
    ]
   }
  ]
 }
];
