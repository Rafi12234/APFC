// Educational region references mapped against the pinned Écorché structure catalog.
// A hotspot identifies an anatomical area, not a confirmed source of pain.
export const regions = [
  {
    "id": "neck",
    "name": [
      "Neck",
      "ঘাড়"
    ],
    "focus": "midline",
    "anchor": "Fourth cervical vertebra",
    "height": 0.4,
    "angle": 0.55,
    "points": [
      [
        [
          "Cervical spine",
          "ঘাড়ের মেরুদণ্ড"
        ],
        "Fourth cervical vertebra",
        "skeleton",
        [
          "Explore the vertebral area where neck stiffness or discomfort may be felt.",
          "ঘাড়ের জড়তা বা অস্বস্তির স্থান হিসেবে মেরুদণ্ডের অংশটি দেখুন।"
        ]
      ],
      [
        [
          "Upper trapezius",
          "উপরের ট্রাপিজিয়াস"
        ],
        "Descending part of {side} trapezius",
        "surface",
        [
          "The upper trapezius connects the neck and shoulder region.",
          "উপরের ট্রাপিজিয়াস ঘাড় ও কাঁধের অংশকে যুক্ত করে।"
        ]
      ],
      [
        [
          "Sternocleidomastoid",
          "স্টার্নোক্লেইডোমাস্টয়েড"
        ],
        "{Side} sternocleidomastoid",
        "surface",
        [
          "A muscle along the side of the neck that assists head movement.",
          "ঘাড়ের পাশে মাথা নাড়াতে সহায়ক পেশি।"
        ]
      ],
      [
        [
          "Levator scapulae",
          "লেভেটর স্ক্যাপুলি"
        ],
        "{Side} levator scapulae",
        "deep",
        [
          "A muscle between the upper neck and shoulder blade.",
          "ঘাড়ের ওপরের অংশ ও কাঁধের হাড়ের মধ্যবর্তী পেশি।"
        ]
      ]
    ]
  },
  {
    "id": "shoulder",
    "name": [
      "Shoulder",
      "কাঁধ"
    ],
    "anchor": "{Side} humerus",
    "anchorFrac": [
      0.5,
      0.93,
      0.5
    ],
    "height": 0.49,
    "angle": 0.7,
    "points": [
      [
        [
          "Deltoid",
          "ডেলটয়েড"
        ],
        "Acromial part of {side} deltoid",
        "surface",
        [
          "The outer shoulder muscle helps raise the arm.",
          "কাঁধের বাইরের পেশি হাত তুলতে সহায়তা করে।"
        ]
      ],
      [
        [
          "Rotator cuff · supraspinatus",
          "রোটেটর কাফ · সুপ্রাস্পিনাটাস"
        ],
        "{Side} supraspinatus",
        "deep",
        [
          "One of the rotator cuff muscles near the top of the shoulder joint.",
          "কাঁধের জয়েন্টের ওপরের রোটেটর কাফের একটি পেশি।"
        ]
      ],
      [
        [
          "Shoulder blade",
          "কাঁধের হাড়"
        ],
        "{Side} scapula",
        "skeleton",
        [
          "The scapula supports shoulder movement.",
          "স্ক্যাপুলা কাঁধের চলাচলে সহায়তা করে।"
        ]
      ],
      [
        [
          "Collarbone",
          "কলারবোন"
        ],
        "{Side} clavicle",
        "skeleton",
        [
          "The clavicle connects the shoulder girdle to the trunk.",
          "ক্ল্যাভিকল কাঁধের বলয়কে ধড়ের সঙ্গে যুক্ত করে।"
        ]
      ]
    ]
  },
  {
    "id": "elbow",
    "name": [
      "Elbow",
      "কনুই"
    ],
    "anchor": "{Side} humerus",
    "anchorFrac": [
      0.5,
      0.06,
      0.5
    ],
    "height": 0.37,
    "angle": 0.83,
    "points": [
      [
        [
          "Lower humerus",
          "হিউমেরাসের নিচের অংশ"
        ],
        "{Side} humerus",
        "skeleton",
        [
          "The lower upper-arm bone forms part of the elbow joint.",
          "বাহুর হাড়ের নিচের অংশ কনুই জয়েন্টের অংশ।"
        ],
        [
          0.5,
          0.06,
          0.5
        ]
      ],
      [
        [
          "Upper ulna",
          "আলনার ওপরের অংশ"
        ],
        "{Side} ulna",
        "skeleton",
        [
          "The upper ulna is part of the elbow hinge.",
          "আলনার ওপরের অংশ কনুইয়ের হিঞ্জের অংশ।"
        ],
        [
          0.5,
          0.95,
          0.5
        ]
      ],
      [
        [
          "Forearm flexor region",
          "ফোরআর্ম ফ্লেক্সর অংশ"
        ],
        "Humeral head of {side} flexor carpi ulnaris",
        "surface",
        [
          "A forearm muscle near the inner elbow; the highlighted structure is not a diagnosis.",
          "কনুইয়ের ভেতরের দিকের ফোরআর্ম পেশি; এটি রোগ নির্ণয় নয়।"
        ],
        [
          0.5,
          0.8,
          0.5
        ]
      ],
      [
        [
          "Triceps region",
          "ট্রাইসেপস অংশ"
        ],
        "Long head of {side} triceps brachii",
        "surface",
        [
          "The triceps helps straighten the elbow.",
          "ট্রাইসেপস কনুই সোজা করতে সহায়তা করে।"
        ],
        [
          0.5,
          0.12,
          0.5
        ]
      ]
    ]
  },
  {
    "id": "wrist",
    "name": [
      "Wrist & hand",
      "কবজি ও হাত"
    ],
    "anchor": "{Side} radius",
    "anchorFrac": [
      0.5,
      0.04,
      0.5
    ],
    "height": 0.31,
    "angle": 0.35,
    "points": [
      [
        [
          "Distal radius",
          "রেডিয়াসের নিচের অংশ"
        ],
        "{Side} radius",
        "skeleton",
        [
          "The radius contributes to the wrist joint.",
          "রেডিয়াস কবজির জয়েন্টের অংশ।"
        ],
        [
          0.5,
          0.04,
          0.5
        ]
      ],
      [
        [
          "Distal ulna",
          "আলনার নিচের অংশ"
        ],
        "{Side} ulna",
        "skeleton",
        [
          "The ulna lies on the little-finger side of the forearm.",
          "আলনা ফোরআর্মের কনিষ্ঠ আঙুলের দিকে থাকে।"
        ],
        [
          0.5,
          0.04,
          0.5
        ]
      ],
      [
        [
          "Thumb metacarpal",
          "বুড়ো আঙুলের মেটাকার্পাল"
        ],
        "{Side} first metacarpal bone",
        "skeleton",
        [
          "A bone at the base of the thumb.",
          "বুড়ো আঙুলের গোড়ার হাড়।"
        ]
      ],
      [
        [
          "Wrist extensor region",
          "কবজির এক্সটেনসর অংশ"
        ],
        "{Side} extensor carpi ulnaris",
        "surface",
        [
          "A forearm muscle involved in wrist movement.",
          "কবজির চলাচলে যুক্ত ফোরআর্ম পেশি।"
        ],
        [
          0.5,
          0.15,
          0.5
        ]
      ]
    ]
  },
  {
    "id": "back",
    "name": [
      "Lower back",
      "কোমর"
    ],
    "focus": "midline",
    "anchor": "Third lumbar vertebra",
    "height": 0.56,
    "angle": 2.8,
    "points": [
      [
        [
          "Lumbar spine",
          "কোমরের মেরুদণ্ড"
        ],
        "Third lumbar vertebra",
        "skeleton",
        [
          "The lumbar vertebrae form the lower spinal column.",
          "কোমরের কশেরুকা মেরুদণ্ডের নিচের অংশ গঠন করে।"
        ]
      ],
      [
        [
          "Lumbar disc region",
          "লাম্বার ডিস্ক অংশ"
        ],
        "Intervertebral disk of fourth lumbar vertebra",
        "skeleton",
        [
          "The model shows a disc between lumbar vertebrae.",
          "মডেলে কোমরের কশেরুকার মধ্যবর্তী ডিস্ক দেখানো হয়েছে।"
        ]
      ],
      [
        [
          "Quadratus lumborum",
          "কোয়াড্রাটাস লাম্বোরাম"
        ],
        "{Side} quadratus lumborum",
        "deep",
        [
          "A deep muscle on either side of the lower spine.",
          "কোমরের মেরুদণ্ডের দুই পাশের গভীর পেশি।"
        ]
      ],
      [
        [
          "Lumbar multifidus",
          "লাম্বার মাল্টিফিডাস"
        ],
        "{Side} multifidus lumborum",
        "deep",
        [
          "A deep muscle close to the lumbar vertebrae.",
          "কোমরের কশেরুকার কাছের গভীর পেশি।"
        ]
      ]
    ]
  },
  {
    "id": "hip",
    "name": [
      "Hip",
      "নিতম্ব"
    ],
    "anchor": "{Side} femur",
    "anchorFrac": [
      0.5,
      0.95,
      0.5
    ],
    "height": 0.49,
    "angle": 2.1,
    "points": [
      [
        [
          "Hip joint region",
          "নিতম্বের জয়েন্ট"
        ],
        "{Side} femur",
        "skeleton",
        [
          "The upper femur forms part of the hip joint.",
          "ফিমারের ওপরের অংশ নিতম্বের জয়েন্টের অংশ।"
        ],
        [
          0.5,
          0.95,
          0.5
        ]
      ],
      [
        [
          "Gluteus medius",
          "গ্লুটিয়াস মিডিয়াস"
        ],
        "{Side} gluteus medius",
        "surface",
        [
          "A hip muscle that helps stabilize the pelvis during movement.",
          "চলাচলে পেলভিস স্থিতিশীল রাখতে সহায়ক পেশি।"
        ]
      ],
      [
        [
          "Psoas major",
          "সোয়াস মেজর"
        ],
        "{Side} psoas major",
        "deep",
        [
          "A deep muscle linking the lower spine and upper femur.",
          "কোমরের মেরুদণ্ড ও ফিমারের ওপরের অংশকে যুক্ত করা গভীর পেশি।"
        ]
      ],
      [
        [
          "Iliotibial tract",
          "ইলিওটিবিয়াল ট্র্যাক্ট"
        ],
        "{Side} iliotibial tract",
        "surface",
        [
          "A fibrous structure along the outer thigh.",
          "উরুর বাইরের দিকে আঁশযুক্ত গঠন।"
        ],
        [
          0.5,
          0.8,
          0.5
        ]
      ]
    ]
  },
  {
    "id": "knee",
    "name": [
      "Knee",
      "হাঁটু"
    ],
    "anchor": "{Side} patella",
    "height": 0.42,
    "angle": 0.35,
    "points": [
      [
        [
          "Kneecap",
          "হাঁটুর ক্যাপ"
        ],
        "{Side} patella",
        "skeleton",
        [
          "The patella sits at the front of the knee.",
          "প্যাটেলা হাঁটুর সামনে থাকে।"
        ]
      ],
      [
        [
          "Lower femur",
          "ফিমারের নিচের অংশ"
        ],
        "{Side} femur",
        "skeleton",
        [
          "The lower femur contributes to the knee joint.",
          "ফিমারের নিচের অংশ হাঁটু জয়েন্টের অংশ।"
        ],
        [
          0.5,
          0.035,
          0.5
        ]
      ],
      [
        [
          "Upper tibia",
          "টিবিয়ার ওপরের অংশ"
        ],
        "{Side} tibia",
        "skeleton",
        [
          "The upper tibia meets the femur at the knee.",
          "টিবিয়ার ওপরের অংশ হাঁটুতে ফিমারের সঙ্গে মেলে।"
        ],
        [
          0.5,
          0.96,
          0.5
        ]
      ],
      [
        [
          "Quadriceps region",
          "কোয়াড্রিসেপস অংশ"
        ],
        "{Side} rectus femoris",
        "surface",
        [
          "One of the quadriceps muscles, involved in knee extension.",
          "হাঁটু সোজা করতে সহায়ক কোয়াড্রিসেপস পেশির একটি।"
        ],
        [
          0.5,
          0.12,
          0.5
        ]
      ],
      [
        [
          "Hamstring region",
          "হ্যামস্ট্রিং অংশ"
        ],
        "Long head of {side} biceps femoris",
        "surface",
        [
          "A muscle at the back of the thigh involved in knee flexion.",
          "হাঁটু ভাঁজ করতে সহায়ক উরুর পেছনের পেশি।"
        ],
        [
          0.5,
          0.15,
          0.5
        ]
      ]
    ]
  },
  {
    "id": "ankle",
    "name": [
      "Ankle & foot",
      "গোড়ালি ও পা"
    ],
    "anchor": "{Side} talus",
    "height": 0.34,
    "angle": 1.15,
    "points": [
      [
        [
          "Ankle bone · talus",
          "গোড়ালির হাড় · ট্যালাস"
        ],
        "{Side} talus",
        "skeleton",
        [
          "The talus is part of the ankle joint.",
          "ট্যালাস গোড়ালির জয়েন্টের অংশ।"
        ]
      ],
      [
        [
          "Heel bone",
          "গোড়ালির হিলের হাড়"
        ],
        "{Side} calcaneus",
        "skeleton",
        [
          "The calcaneus forms the heel.",
          "ক্যালকেনিয়াস হিল গঠন করে।"
        ]
      ],
      [
        [
          "Achilles tendon region",
          "অ্যাকিলিস টেন্ডন অংশ"
        ],
        "{Side} calcaneal tendon",
        "surface",
        [
          "The Achilles tendon connects calf muscles to the heel.",
          "অ্যাকিলিস টেন্ডন পিণ্ডলির পেশিকে হিলের সঙ্গে যুক্ত করে।"
        ]
      ],
      [
        [
          "Calf · soleus",
          "পিণ্ডলি · সোলিয়াস"
        ],
        "{Side} soleus",
        "surface",
        [
          "The soleus is a calf muscle involved in ankle movement.",
          "সোলিয়াস গোড়ালির চলাচলে যুক্ত পিণ্ডলির পেশি।"
        ],
        [
          0.5,
          0.18,
          0.5
        ]
      ]
    ]
  }
]
export const meshName = (pattern, side) => pattern.replaceAll('{side}', side).replaceAll('{Side}', side[0].toUpperCase()+side.slice(1))
export const textFor = (pair,lang) => pair[lang==='bn'?1:0]
