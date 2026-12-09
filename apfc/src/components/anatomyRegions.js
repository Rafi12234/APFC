// Anatomical areas mapped to names in the pinned Z-Anatomy GLB node catalogs.
// Educational locations only, not a diagnosis.
export const regions = [
  {
    "id": "neck",
    "name": [
      "Neck",
      "ঘাড়"
    ],
    "focus": "midline",
    "anchor": "Vertebra C4",
    "height": 0.4,
    "angle": 0.55,
    "points": [
      [
        [
          "Cervical spine",
          "ঘাড়ের মেরুদণ্ড"
        ],
        "Vertebra C4",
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
        "Descending part of trapezius muscle.{s}",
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
        "Sternocleidomastoid muscle.{s}",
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
        "Levator scapulae.{s}",
        "surface",
        [
          "A muscle between the upper neck and shoulder blade.",
          "ঘাড়ের ওপরের অংশ ও কাঁধের হাড়ের মধ্যবর্তী পেশি।"
        ]
      ],
      [
        [
          "Cervical disc C4–C5",
          "ঘাড়ের ডিস্ক C4–C5"
        ],
        "Intervertebral disc C4-C5",
        "skeleton",
        [
          "A cushioning structure between two cervical vertebrae.",
          "ঘাড়ের দুই কশেরুকার মধ্যবর্তী গঠন।"
        ]
      ],
      [
        [
          "Brachial plexus roots",
          "ব্র্যাকিয়াল প্লেক্সাসের মূল"
        ],
        "Roots of brachial plexus.{s}",
        "nerves",
        [
          "Nerve roots in the neck contribute to the nerve supply of the upper limb.",
          "ঘাড়ের স্নায়ুমূল বাহুর স্নায়ু সরবরাহে অংশ নেয়।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "shoulder",
    "name": [
      "Shoulder",
      "কাঁধ"
    ],
    "anchor": "Humerus.{s}",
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
        "Acromial part of deltoid muscle.{s}",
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
        "Supraspinatus muscle.{s}",
        "surface",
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
        "Scapula.{s}",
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
        "Clavicle.{s}",
        "skeleton",
        [
          "The clavicle connects the shoulder girdle to the trunk.",
          "ক্ল্যাভিকল কাঁধের বলয়কে ধড়ের সঙ্গে যুক্ত করে।"
        ]
      ],
      [
        [
          "Glenohumeral ligament",
          "গ্লেনোহিউমেরাল লিগামেন্ট"
        ],
        "Superior glenohumeral ligament.{s}",
        "skeleton",
        [
          "A ligament helping stabilize the shoulder joint.",
          "কাঁধের জয়েন্ট স্থিতিশীল রাখতে সহায়ক লিগামেন্ট।"
        ]
      ],
      [
        [
          "Axillary nerve",
          "অ্যাক্সিলারি স্নায়ু"
        ],
        "Axillary nerve.{s}",
        "nerves",
        [
          "A nerve passing around the shoulder and supplying the deltoid region.",
          "কাঁধের কাছে ডেলটয়েড অঞ্চলে স্নায়ু সরবরাহ করে।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "elbow",
    "name": [
      "Elbow",
      "কনুই"
    ],
    "anchor": "Humerus.{s}",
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
        "Humerus.{s}",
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
        "Ulna.{s}",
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
        "Humeral head of flexor carpi ulnaris.{s}",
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
        "Long head of triceps brachii.{s}",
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
      ],
      [
        [
          "Ulnar collateral ligament",
          "আলনার কোল্যাটারাল লিগামেন্ট"
        ],
        "Ulnar collateral ligament.{s}",
        "skeleton",
        [
          "A ligament supporting the inner side of the elbow.",
          "কনুইয়ের ভেতরের দিক স্থিতিশীল রাখে।"
        ]
      ],
      [
        [
          "Ulnar nerve",
          "আলনার স্নায়ু"
        ],
        "Ulnar nerve.{s}",
        "nerves",
        [
          "The ulnar nerve passes close to the inner elbow.",
          "আলনার স্নায়ু কনুইয়ের ভেতরের দিকের কাছে যায়।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "wrist",
    "name": [
      "Wrist & hand",
      "কবজি ও হাত"
    ],
    "anchor": "Radius.{s}",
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
        "Radius.{s}",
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
        "Ulna.{s}",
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
        "First metacarpal bone.{s}",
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
        "Ulnar head of extensor carpi ulnaris.{s}",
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
      ],
      [
        [
          "Palmar radio-ulnar ligament",
          "পালমার রেডিও-আলনার লিগামেন্ট"
        ],
        "Palmar radio-ulnar ligament.{s}",
        "skeleton",
        [
          "Supports the distal joint between radius and ulna.",
          "রেডিয়াস ও আলনার নিচের জয়েন্টকে সহায়তা করে।"
        ]
      ],
      [
        [
          "Median nerve",
          "মিডিয়ান স্নায়ু"
        ],
        "Median nerve.{s}",
        "nerves",
        [
          "A nerve passing through the wrist toward the hand.",
          "কবজি দিয়ে হাতের দিকে যাওয়া স্নায়ু।"
        ],
        null,
        true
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
    "anchor": "Vertebra L3",
    "height": 0.56,
    "angle": 2.8,
    "points": [
      [
        [
          "Lumbar spine",
          "কোমরের মেরুদণ্ড"
        ],
        "Vertebra L3",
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
        "Intervertebral disc L4-L5",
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
        "Quadratus lumborum muscle.{s}",
        "surface",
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
        "Multifidus lumborum muscle.{s}",
        "surface",
        [
          "A deep muscle close to the lumbar vertebrae.",
          "কোমরের কশেরুকার কাছের গভীর পেশি।"
        ]
      ],
      [
        [
          "Iliolumbar ligament",
          "ইলিওলাম্বার লিগামেন্ট"
        ],
        "Iliolumbar ligament.{s}",
        "skeleton",
        [
          "A ligament linking the lower lumbar region and pelvis.",
          "কোমরের নিচের অংশ ও পেলভিসকে যুক্ত করে।"
        ]
      ],
      [
        [
          "Spinal nerve posterior root",
          "স্পাইনাল স্নায়ুর পশ্চাৎমূল"
        ],
        "Posterior root of spinal nerve.{s}",
        "nerves",
        [
          "A sensory nerve root reference; the exact spinal level is not specified by this mesh.",
          "সংবেদী স্নায়ুমূলের নমুনা; এই মেশে নির্দিষ্ট স্তর উল্লেখ নেই।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "hip",
    "name": [
      "Hip",
      "নিতম্ব"
    ],
    "anchor": "Femur.{s}",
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
        "Femur.{s}",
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
        "Gluteus medius muscle.{s}",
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
        "Psoas major.{s}",
        "surface",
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
        "Iliotibial tract.{s}",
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
      ],
      [
        [
          "Ligament of femoral head",
          "ফিমারের মাথার লিগামেন্ট"
        ],
        "Ligament of head of femur.{s}",
        "skeleton",
        [
          "A ligament inside the hip joint.",
          "নিতম্বের জয়েন্টের ভেতরের লিগামেন্ট।"
        ]
      ],
      [
        [
          "Sciatic nerve",
          "সায়াটিক স্নায়ু"
        ],
        "Sciatic nerve.{s}",
        "nerves",
        [
          "A large nerve passing through the buttock toward the leg.",
          "নিতম্ব দিয়ে পায়ের দিকে যাওয়া বড় স্নায়ু।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "knee",
    "name": [
      "Knee",
      "হাঁটু"
    ],
    "anchor": "Patella.{s}",
    "height": 0.42,
    "angle": 0.35,
    "points": [
      [
        [
          "Kneecap",
          "হাঁটুর ক্যাপ"
        ],
        "Patella.{s}",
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
        "Femur.{s}",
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
        "Tibia.{s}",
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
        "Rectus femoris muscle.{s}",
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
        "Long head of biceps femoris.{s}",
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
      ],
      [
        [
          "Anterior cruciate ligament (ACL)",
          "অ্যান্টেরিয়র ক্রুশিয়েট লিগামেন্ট"
        ],
        "Anterior cruciate ligament.{s}",
        "skeleton",
        [
          "An internal knee ligament contributing to joint stability.",
          "হাঁটুর ভেতরের স্থিতিশীলতায় সহায়ক লিগামেন্ট।"
        ]
      ],
      [
        [
          "Posterior cruciate ligament (PCL)",
          "পোস্টেরিয়র ক্রুশিয়েট লিগামেন্ট"
        ],
        "Posterior cruciate ligament.{s}",
        "skeleton",
        [
          "An internal ligament helping control tibial movement relative to the femur.",
          "ফিমারের তুলনায় টিবিয়ার চলাচল নিয়ন্ত্রণে সহায়ক লিগামেন্ট।"
        ]
      ],
      [
        [
          "Medial meniscus",
          "মিডিয়াল মেনিস্কাস"
        ],
        "Medial meniscus.{s}",
        "skeleton",
        [
          "A fibrocartilage structure on the inner side of the knee.",
          "হাঁটুর ভেতরের দিকে ফাইব্রোকার্টিলেজ।"
        ]
      ],
      [
        [
          "Lateral meniscus",
          "ল্যাটারাল মেনিস্কাস"
        ],
        "Lateral meniscus.{s}",
        "skeleton",
        [
          "A fibrocartilage structure on the outer side of the knee.",
          "হাঁটুর বাইরের দিকে ফাইব্রোকার্টিলেজ।"
        ]
      ],
      [
        [
          "Common fibular nerve",
          "কমন ফিবুলার স্নায়ু"
        ],
        "Common fibular nerve.{s}",
        "nerves",
        [
          "A nerve passing near the outer knee.",
          "হাঁটুর বাইরের দিকের কাছে যাওয়া স্নায়ু।"
        ],
        null,
        true
      ]
    ]
  },
  {
    "id": "ankle",
    "name": [
      "Ankle & foot",
      "গোড়ালি ও পা"
    ],
    "anchor": "Talus.{s}",
    "height": 0.34,
    "angle": 1.15,
    "points": [
      [
        [
          "Ankle bone · talus",
          "গোড়ালির হাড় · ট্যালাস"
        ],
        "Talus.{s}",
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
        "Calcaneus.{s}",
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
        "Calcaneal tendon.{s}",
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
        "Soleus muscle.{s}",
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
      ],
      [
        [
          "Anterior talofibular ligament (ATFL)",
          "অ্যান্টেরিয়র ট্যালোফিবুলার লিগামেন্ট"
        ],
        "Anterior talofibular ligament.{s}",
        "skeleton",
        [
          "A ligament at the outer ankle.",
          "গোড়ালির বাইরের দিকের লিগামেন্ট।"
        ]
      ],
      [
        [
          "Tibial nerve",
          "টিবিয়াল স্নায়ু"
        ],
        "Tibial nerve.{s}",
        "nerves",
        [
          "A nerve travelling behind the inner ankle toward the foot.",
          "গোড়ালির ভেতরের পেছন দিয়ে পায়ের দিকে যাওয়া স্নায়ু।"
        ],
        null,
        true
      ]
    ]
  }
]
export const meshName = (pattern, side) => pattern.replaceAll('{s}', side==='left'?'l':'r')
export const textFor = (pair,lang) => pair[lang==='bn'?1:0]
