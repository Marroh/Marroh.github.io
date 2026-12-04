// Edit this file to maintain the selected publication list. Source URLs are canonical public records.
window.PUBLICATIONS = [
{
  "year": "2027",
  "key": "trace",
  "name": "TRACE",
  "tag": "IN-CONTEXT SELF-GUIDANCE",
  "title": "One More Step Makes a Difference: Trajectory Shaping via In-Context Self-Guidance for LLM Reinforcement Learning",
  "authors": [
    "Dongmin Li",
    "Hao Ma",
    "Weihao Zhang",
    "Jinyuan Feng",
    "Jingjing Huang",
    "Zhiqiang Pu",
    "Tenghai Qiu",
    "Feimo Li",
    "Xiwen Ma"
  ],
  "venue": "AAAI · 2027",
  "paper": "https://openreview.net/forum?id=KRXYogUe9t",
  "abstract": "When every attempt at a task fails, an agent gets little feedback about which actions to take. During reinforcement learning, TRACE lets the agent draft a possible action and use it as a hint before choosing what to execute. This extra step helps the agent learn navigation and tool use. At test time it chooses actions directly.",
  "bib": "@inproceedings{li2027trace,\n  title={One More Step Makes a Difference: Trajectory Shaping via In-Context Self-Guidance for {LLM} Reinforcement Learning},\n  author={Dongmin Li and Hao Ma and Weihao Zhang and Jinyuan Feng and Jingjing Huang and Zhiqiang Pu and Tenghai Qiu and Feimo Li and Xiwen Ma},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},\n  year={2027},\n  url={https://openreview.net/forum?id=KRXYogUe9t}\n}"
},
{
  "year": "2026",
  "key": "coordination",
  "name": "Coordination Connectivity",
  "tag": "COOPERATIVE MARL",
  "title": "Coordination Connectivity: Shared Initialization Shapes the Joint-Policy Landscape in MARL",
  "authors": [
    "Yixiang Fan",
    "Zhiqiang Pu",
    "Hao Ma",
    "Dongmin Li",
    "Weihao Zhang",
    "Yinxing Dai",
    "Shijie Zheng",
    "Jingjing Huang"
  ],
  "venue": "NeurIPS 2026 \u00b7 Oral",
  "paper": "https://neurips.cc/virtual/2026/loc/sydney/poster/154512",
  "abstract": "Can two successful policy teams be combined without losing their ability to coordinate? On three StarCraft Multi-Agent Challenge maps, teams that started from the same MAPPO checkpoint maintained high returns when their policy weights were interpolated. Teams trained independently with HAPPO showed larger performance drops.",
  "bib": "@inproceedings{fan2026coordination,\n  title={Coordination Connectivity: Shared Initialization Shapes the Joint-Policy Landscape in MARL},\n  author={Yixiang Fan and Zhiqiang Pu and Hao Ma and Dongmin Li and Weihao Zhang and Yinxing Dai and Shijie Zheng and Jingjing Huang},\n  booktitle={Advances in Neural Information Processing Systems},\n  year={2026},\n  url={https://neurips.cc/virtual/2026/loc/sydney/poster/154512}\n}"
},
{
  "key": "amat",
  "name": "AMAT",
  "tag": "AGENT TOPOLOGY",
  "year": "2026",
  "title": "AMAT: Automated Multi-Agent Topology Design via Reinforcement Learning",
  "authors": [
    "Shijie Zheng",
    "Zhiqiang Pu",
    "Hao Ma",
    "Tianyi Hu",
    "Xiaolin Ai",
    "Yi Pan"
  ],
  "venue": "COLM · 2026",
  "paper": "https://proceedings.colm.cc/paper_files/paper/2026/hash/0fb98d483fa580e0354bcdd3a003a3f3-Abstract-Conference.html",
  "abstract": "AMAT uses tree search and a learned policy to choose how agents connect. It can reuse topology preferences across tasks instead of searching for a new design each time.",
  "bib": "@inproceedings{amat2026,\n  title={AMAT: Automated Multi-Agent Topology Design via Reinforcement Learning},\n  author={Shijie Zheng and Zhiqiang Pu and Hao Ma and Tianyi Hu and Xiaolin Ai and Yi Pan},\n  booktitle={Third Conference on Language Modeling},\n  year={2026},\n  url={https://proceedings.colm.cc/paper_files/paper/2026/hash/0fb98d483fa580e0354bcdd3a003a3f3-Abstract-Conference.html}\n}"
},
 {year:'2026',key:'refiner',name:'Online Refiner',tag:'DYNAMIC CONSTRAINTS',title:'Enhancing Reinforcement Learning Fine-Tuning with an Online Refiner',authors:['Hao Ma','Zhiqiang Pu','Yang Liu','Xiaolin Ai'],venue:'arXiv preprint · 2026',paper:'https://arxiv.org/abs/2603.18088',abstract:'Dynamic constraints adapt to the quality of a model’s outputs during reinforcement learning fine-tuning. A reference model acts as an online refiner, minimally correcting degenerate outputs; a supervised loss then guides the policy toward the refined responses. Experiments cover dialogue and code generation.',bib:'@misc{ma2026enhancing,\n  title={Enhancing Reinforcement Learning Fine-Tuning with an Online Refiner},\n  author={Hao Ma and Zhiqiang Pu and Yang Liu and Xiaolin Ai},\n  year={2026},\n  eprint={2603.18088},\n  archivePrefix={arXiv},\n  url={https://arxiv.org/abs/2603.18088}\n}'},
{
  "year": "2025",
  "key": "taceleven",
  "name": "TacEleven",
  "title": "TacEleven: generative tactic discovery for football open play",
  "authors": [
    "Siyao Zhao",
    "Hao Ma",
    "Zhiqiang Pu",
    "Jingjing Huang",
    "Yi Pan",
    "Shijie Wang",
    "Zhi Ming"
  ],
  "venue": "arXiv preprint · 2025",
  "contribution": "Siyao Zhao and Hao Ma contributed equally. Hao Ma led the project.",
  "paper": "https://arxiv.org/abs/2511.13326",
  "project": "https://casia-taceleven.github.io/TacEleven/",
  "abstract": "Developed with experts from AJ Auxerre, TacEleven generates alternative attacking sequences from the same passage of play. A tactical critic evaluates how well each sequence fits a coach’s instruction.",
  "bib": "@misc{zhao2025taceleven,\n  title={TacEleven: generative tactic discovery for football open play},\n  author={Siyao Zhao and Hao Ma and Zhiqiang Pu and Jingjing Huang and Yi Pan and Shijie Wang and Zhi Ming},\n  year={2025},\n  eprint={2511.13326},\n  archivePrefix={arXiv}\n}"
},
 {year:'2025',key:'vgepf',name:'V-GEPF',tag:'VISION × POLICY ALIGNMENT',title:'Vision-Based Generic Potential Function for Policy Alignment in Multi-Agent Reinforcement Learning',authors:['Hao Ma','Shijie Wang','Zhiqiang Pu','Siyao Zhao','Xiaolin Ai'],venue:'AAAI · 2025',paper:'https://ojs.aaai.org/index.php/AAAI/article/view/34123',code:'https://github.com/Marroh/V-GEPF-official-code',abstract:'V-GEPF uses a vision-language model as a generic potential function for reward shaping. A higher-level module selects skills using instructions, video replays, and training records. The approach preserves the optimal policy and is evaluated in Google Research Football.',bib:'@inproceedings{ma2025vision,\n  title={Vision-Based Generic Potential Function for Policy Alignment in Multi-Agent Reinforcement Learning},\n  author={Ma, Hao and Wang, Shijie and Pu, Zhiqiang and Zhao, Siyao and Ai, Xiaolin},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},\n  year={2025},\n  url={https://ojs.aaai.org/index.php/AAAI/article/view/34123}\n}'},
{
  "key": "ctd",
  "name": "CTD",
  "tag": "TRAJECTORY PREDICTION",
  "year": "2025",
  "title": "Stochastic Trajectory Prediction Under Unstructured Constraints",
  "authors": [
    "Hao Ma",
    "Zhiqiang Pu",
    "Shijie Wang",
    "Boyin Liu",
    "Huimu Wang",
    "Yanyan Liang",
    "Jianqiang Yi"
  ],
  "venue": "ICRA · 2025",
  "paper": "https://doi.org/10.1109/ICRA55743.2025.11127647",
  "abstract": "A scoring model estimates how well a trajectory satisfies a constraint. A diffusion model uses that score to generate plausible paths under constraints that are difficult to express mathematically.",
  "bib": "@inproceedings{ctd2025,\n  title={Stochastic Trajectory Prediction Under Unstructured Constraints},\n  author={Hao Ma and Zhiqiang Pu and Shijie Wang and Boyin Liu and Huimu Wang and Yanyan Liang and Jianqiang Yi},\n  booktitle={IEEE International Conference on Robotics and Automation},\n  year={2025},\n  url={https://doi.org/10.1109/ICRA55743.2025.11127647}\n}"
},
 {year:'2024',key:'cory',name:'CORY',tag:'COOPERATE & COEVOLVE',title:'Coevolving with the Other You: Fine-Tuning LLM with Sequential Cooperative Multi-Agent Reinforcement Learning',authors:['Hao Ma','Tianyi Hu','Zhiqiang Pu','Boyin Liu','Xiaolin Ai','Yanyan Liang','Min Chen'],venue:'NeurIPS · 2024',paper:'https://arxiv.org/abs/2410.06101',code:'https://github.com/Harry67Hu/CORY',abstract:'CORY duplicates a language model into a pioneer and an observer. The observer learns using both the query and the pioneer’s response, while periodic role exchanges enable cooperation and coevolution. Experiments on IMDB and GSM8K study policy quality, training robustness, and resistance to distribution collapse.',bib:'@inproceedings{ma2024coevolving,\n  title={Coevolving with the Other You: Fine-Tuning LLM with Sequential Cooperative Multi-Agent Reinforcement Learning},\n  author={Hao Ma and Tianyi Hu and Zhiqiang Pu and Boyin Liu and Xiaolin Ai and Yanyan Liang and Min Chen},\n  booktitle={Advances in Neural Information Processing Systems},\n  year={2024},\n  url={https://arxiv.org/abs/2410.06101}\n}'},
];
