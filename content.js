// 本地私有草稿：没有部署或公开。修改此文件后刷新页面即可。
// src / poster 留空时显示占位；填写 assets/ 下的相对路径即可接入素材。
// control.singleSkillDemos：单技能；control.multiSkillDemo：17 技能；
// interaction.pipeline：交互流程图；
// interaction.rallyDemo：对打视频。resources 保留四个入口。
window.RALLYTT_CONTENT = {
  "title": "RallyTT: A Motion-Capture Dataset with Benchmarks for Multi-Skill Control and Interaction Modeling in Humanoid Table Tennis",
  "venue": "AAAI 2027 Main Conference",
  "authors": [
    {
      "name": "Qilin Wang",
      "url": ""
    },
    {
      "name": "Ziteng Feng",
      "url": ""
    },
    {
      "name": "Yuming Chen",
      "url": ""
    },
    {
      "name": "Yinghao Huang",
      "url": "",
      "corresponding": true
    }
  ],
  "affiliation": "Great Bay University",
  "resources": [
    {
      "id": "paper",
      "label": "Paper",
      "url": "files/paper.pdf"
    },
    {
      "id": "supplementary",
      "label": "Supplementary",
      "url": "files/supplementary.pdf"
    },
    {
      "id": "dataset",
      "label": "Request Dataset",
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSc3noQVh5O1IuYhV6vc1c5E-sm-NdiEwvniFUzV5I18N1ZbMQ/viewform"
    },
    {
      "id": "code",
      "label": "Code",
      "url": ""
    }
  ],
  "overview": {
    "src": "assets/overview.mp4",
    "poster": "assets/overview-poster.jpg",
    "caption": "RallyTT: full-body table-tennis motion capture, multi-skill humanoid control, and opponent-conditioned interaction modeling."
  },
  "abstract": [
    "Table tennis is a challenging testbed for embodied intelligence, requiring precise racket control, rapid responses to fast ball dynamics, diverse stroke execution, and opponent-aware decision-making. These capabilities require high-quality motion capture data. However, existing datasets mainly target visual perception or partial-body sensing and lack the high-frequency full-body kinematics needed for physics-based humanoid control.",
    "To address this limitation, we introduce RallyTT, a full-body table-tennis motion capture dataset, containing 1,513 sequences and over 2 million frames collected at 240 Hz from eight skilled players using Xsens IMU suits. Its single-player subset covers 17 fine-grained stroke skills, while its paired-interaction subset captures realistic rallies, including counter-drive, counter-smash and rallies. All participants consented to the public release of their motion data.",
    "We establish two benchmark tasks based on RallyTT. The multi-skill control benchmark trains a skill-conditioned humanoid controller to execute stable ball returns across all 17 skills. For the interaction benchmark, we train a cross-attention CVAE on paired rally motions to predict a player's body motion conditioned on the opponent's motion history.",
    "Experiments show that RallyTT can effectively increase return counts in both single-skill and multi-skill control. For example, Forehand Slice improves by 58% on the single-skill benchmark, while adaptive multi-skill performance improves by 91%. Results on the interaction benchmark further show that paired rally data supports effective opponent-conditioned response prediction. Together, these findings establish RallyTT as a valuable resource for physically grounded sports control and interaction-aware embodied intelligence."
  ],
  "stats": [
    {
      "value": "17",
      "label": "Stroke skills"
    },
    {
      "value": "240 Hz",
      "label": "Capture rate"
    },
    {
      "value": "8",
      "label": "Players"
    },
    {
      "value": "1,513",
      "label": "Motion streams"
    }
  ],
  "distribution": {
    "intro": "Explore all 21 categories in the motion library. The chart reports raw motion-stream counts by category.",
    "total": 1513,
    "groups": [
      {"title":"Forehand strokes · 230 streams","categories":[
        {"id":0,"name":"Forehand drop shot","count":27},{"id":1,"name":"Forehand long push","count":24},{"id":2,"name":"Forehand flick","count":26},{"id":3,"name":"Forehand block","count":30},{"id":4,"name":"Forehand drive","count":27},{"id":5,"name":"Forehand counter-hit","count":24},{"id":6,"name":"Forehand quick pull","count":24},{"id":7,"name":"Forehand slice","count":24},{"id":8,"name":"Forehand loop","count":24}
      ]},
      {"title":"Backhand strokes · 194 streams","categories":[
        {"id":9,"name":"Backhand drop shot","count":23},{"id":10,"name":"Backhand long push","count":24},{"id":11,"name":"Backhand banana flick","count":25},{"id":12,"name":"Backhand block","count":24},{"id":13,"name":"Backhand drive","count":26},{"id":14,"name":"Backhand rip","count":24},{"id":15,"name":"Backhand slice","count":24},{"id":16,"name":"Backhand loop","count":24}
      ]},
      {"title":"Paired interactions · 1,089 player streams","categories":[
        {"id":17,"name":"Counter-drive","count":35},{"id":18,"name":"Counter-smash","count":20},{"id":19,"name":"Rally with ball","count":1012},{"id":20,"name":"Rally without ball","count":22}
      ]}
    ]
  },
  "bibtex": "@inproceedings{wang2027rallytt,\n  title     = {RallyTT: A Motion-Capture Dataset with Benchmarks for\n               Multi-Skill Control and Interaction Modeling in\n               Humanoid Table Tennis},\n  author    = {Wang, Qilin and Feng, Ziteng and Chen, Yuming\n               and Huang, Yinghao},\n  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},\n  year      = {2027}\n}",
  "collection": {
    "intro": "Full-body inertial capture of isolated strokes and two-player rallies.",
    "equipment": {
      "src": "assets/capture-equipment.png",
      "alt": "Front and back views of an Xsens motion-capture suit with 17 body-worn IMUs.",
      "caption": "Placement of the 17 body-worn inertial sensors."
    },
    "equipmentTitle": "Wearable Motion Capture",
    "equipmentParagraphs": [
      "We use Xsens MVN suits with 17 body-worn IMUs to record full-body motion at 240 Hz. The sensors capture the trunk, head, arms, hands, legs, and feet.",
      "Each recording session begins with suit calibration and sensor checks. The capture setup records rapid strokes and footwork without requiring a clear camera view of every body segment."
    ],
    "protocol": {
      "src": "assets/collection-protocol.png",
      "alt": "Collection protocol showing verbally cued isolated strokes, inter-trial pauses, warm-up rallies, competitive play, and coach quality checks.",
      "caption": "Collection protocols for isolated stroke demonstrations and competitive two-player rallies."
    },
    "protocolTitle": "Collection Process",
    "protocolParagraphs": [
      "For isolated demonstrations, a coordinator names the target stroke, the player executes the motion, and a short pause separates trials. The dataset covers 17 stroke categories, with three to five repetitions per category in a recording batch.",
      "For paired recordings, players complete warm-up rallies and then play with their natural techniques. A coach and operator review the takes; recordings with obvious capture artifacts or abnormal execution are repeated."
    ]
  },
  "control": {
    "intro": "Learning skill-conditioned, physics-based table-tennis control from RallyTT demonstrations.",
    "pipeline": {
      "src": "assets/control-pipeline.png",
      "alt": "Three-stage control pipeline: skill executors, skill-specific commanders, and a composer that blends selected and universal executor actions.",
      "caption": "The three-stage control pipeline: skill executor pretraining, skill-specific command learning, and multi-skill composition."
    },
    "singleSkillDemos": [
      {
        "title": "Single-Skill Control",
        "description": "Skill-conditioned ball returns using one specified stroke.",
        "src": "",
        "poster": "",
        "placeholder": "Single-skill demo"
      },
      {
        "title": "More Single-Skill Demonstrations",
        "description": "Additional control examples across individual stroke categories.",
        "src": "",
        "poster": "",
        "placeholder": "Additional single-skill demo"
      }
    ],
    "multiSkillDemo": {
      "title": "17-Skill Control",
      "description": "Excerpt from the project overview video (04:08–04:51), showing adaptive multi-skill control across the stroke repertoire.",
      "src": "assets/demos/multi-skill-demo.mp4",
      "poster": "assets/demos/multi-skill-poster.jpg",
      "placeholder": "17-skill control video"
    },
    "retargetGallery": {
      "title": "Explore RallyTT Motion Demos",
      "description": "Select one of 17 stroke skills or four paired interactions to play its looping motion preview.",
      "skills": [
      {"id":0,"name":"Forehand drop shot","side":"Forehand","frames":[217,262,295]},
      {"id":1,"name":"Forehand long push","side":"Forehand","frames":[251,333,417]},
      {"id":2,"name":"Forehand flick","side":"Forehand","frames":[274,298,322]},
      {"id":3,"name":"Forehand block","side":"Forehand","frames":[563,587,611]},
      {"id":4,"name":"Forehand drive","side":"Forehand","frames":[490,514,538]},
      {"id":5,"name":"Forehand counter-hit","side":"Forehand","frames":[40,64,88]},
      {"id":6,"name":"Forehand quick pull","side":"Forehand","frames":[167,191,215]},
      {"id":7,"name":"Forehand slice","side":"Forehand","frames":[162,186,210]},
      {"id":8,"name":"Forehand loop","side":"Forehand","frames":[202,226,250]},
      {"id":9,"name":"Backhand drop shot","side":"Backhand","frames":[125,149,173]},
      {"id":10,"name":"Backhand long push","side":"Backhand","frames":[143,167,191]},
      {"id":11,"name":"Backhand banana flick","side":"Backhand","frames":[232,256,280]},
      {"id":12,"name":"Backhand block","side":"Backhand","frames":[95,119,143]},
      {"id":13,"name":"Backhand drive","side":"Backhand","frames":[150,174,198]},
      {"id":14,"name":"Backhand rip","side":"Backhand","frames":[177,201,225]},
      {"id":15,"name":"Backhand slice","side":"Backhand","frames":[213,237,261]},
      {"id":16,"name":"Backhand loop","side":"Backhand","frames":[234,258,282]},
      {"id":17,"name":"Counter-drive","side":"Paired interaction","kind":"paired"},
      {"id":18,"name":"Counter-smash","side":"Paired interaction","kind":"paired"},
      {"id":19,"name":"Rally with ball","side":"Paired interaction","kind":"paired"},
      {"id":20,"name":"Rally without ball","side":"Paired interaction","kind":"paired"}
      ]
    }
  },
  "interaction": {
    "intro": "Predicting a player’s short-term response from the motion histories of both players.",
    "description": "The interaction benchmark uses a cross-attention conditional variational autoencoder. Self-motion history provides the queries, while the opponent’s history provides the keys and values. The model predicts the responding player’s future motion after a short delay.",
    "pipeline": {
      "src": "",
      "alt": "Opponent-conditioned interaction-model pipeline.",
      "placeholder": "Interaction Modeling Pipeline",
      "caption": "A space reserved for the interaction-model pipeline figure."
    },
    "rallyDemo": {
      "title": "Two-Player Rally Demonstration",
      "description": "Recorded two-player interaction modeling demonstration.",
      "src": "assets/demos/interaction-demo.mp4",
      "poster": "assets/demos/interaction-poster.jpg",
      "placeholder": "Two-player rally video"
    }
  }
};
