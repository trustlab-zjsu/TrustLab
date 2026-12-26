import { compareNewsDates } from './news-dates';

export type ResearchAreaId = 'llm-safety'|'agent-trust'|'contract-security';
export type Project = {id:string; name:string; title:string; en:string; area:string; researchAreas:ResearchAreaId[]; status:string; kind:'conference'|'journal'|'preprint'|'manuscript'; summary:string; problem:string; method:string[]; tags:string[]; authors?:string; paper?:string; code?:string};
export const projects:Project[] = [
 {
  id:'recast',name:'RECAST',title:'Forecasting Safety Risks Across Multi-turn Conversations',
  en:'Forecasting Trajectory-Level Safety Risks in Black-Box Multi-Turn Interactions',
  authors:'Shi Lin, Peng Qian, Dinghao Liu, Renjie Sun, Sifan Wu, Dezhang Kong, Chenpei Wang, Xun Wang',
  paper:'https://arxiv.org/abs/2607.26820',area:'LLM Safety',researchAreas:['llm-safety'],status:'Preprint · 2026',kind:'preprint',
  summary:'Model how risks accumulate along a conversation and issue warnings before a safety failure occurs.',
  problem:'Single-turn checks can overlook risks that develop across an interaction. We study whether a conversation prefix can reveal the likelihood and timing of a future first safety failure.',
  method:[
   'Combine local interaction windows with long-term memory to represent risk at multiple timescales.',
   'Revisit historical evidence in the context of the current turn to identify changes in risk.',
   'Estimate first-failure risk within a future window to support timely intervention.'
  ],tags:['Multi-turn Interaction','Risk Trajectories','Early Warning']
 },
 {
  id:'halluprop',name:'HalluProp',title:'Inferring Hallucination Risks Before Agents Interact',
  en:'Before Agents Speak: Pre-hoc Failure Risk Inference in Multi-Agent Systems',
  authors:'Shi Lin, Chenpei Wang, Peng Qian, Dezhang Kong, Minghao Li, Yufeng Li, Xun Wang',
  area:'Trustworthy Agents',researchAreas:['agent-trust'],status:'AAAI Conference on Artificial Intelligence · 2027',kind:'conference',
  summary:'Use role semantics and communication topology to infer intrinsic agent risks and their potential propagation.',
  problem:'A local error can spread through a multi-agent communication network. Evaluating answers only after interaction ends provides limited guidance for preventive system configuration.',
  method:[
   'Estimate agent capability and susceptibility from task and role information.',
   'Model information transfer and risk propagation along communication links.',
   'Combine intrinsic risk with propagation effects to identify agents requiring closer attention.'
  ],tags:['Pre-interaction Inference','Communication Topology','Risk Propagation']
 },
 {
  id:'evoguard',name:'EvoGuard',title:'Governing Multi-agent Hallucinations Through Evolutionary Games',
  en:'XXX',area:'Trustworthy Agents',researchAreas:['agent-trust'],status:'Research Manuscript',kind:'manuscript',
  summary:'Adapt agent strategies and communication structures to reduce hallucinations while preserving useful collaboration.',
  problem:'Removing risky agents or communication links may contain errors but also weaken collective reasoning. We study how to balance risk mitigation and collaboration as interactions evolve.',
  method:[
   'Continuously estimate intrinsic node risk, edge transmission effects, and propagated risk.',
   'Integrate self-reflection, topology governance, and strategy evolution into a shared governance process.',
   'Adapt strategies and topology using interaction feedback while retaining beneficial information flow.'
  ],tags:['Evolutionary Games','Adaptive Governance','Collaboration Preservation']
 },
 {
  id:'lara',name:'LARA',title:'Retrieval-augmented LLM Guidance for Smart Contract Fuzzing',
  en:'Unlocking Underexplored States: LLM-Enhanced Smart Contract Fuzzing with Retrieval-Augmented Generation',
  area:'Contract Security',researchAreas:['contract-security'],status:'Research Manuscript',kind:'manuscript',
  summary:'Combine vulnerability knowledge retrieval with LLM reasoning to explore deeper contract states and vulnerability-triggering paths.',
  problem:'Smart contract vulnerabilities often require specific transaction sequences and state conditions. Conventional input mutation can struggle to cover these deeper states.',
  method:[
   'Retrieve vulnerability knowledge relevant to a target contract to provide analysis context.',
   'Use LLM reasoning about contract logic and state constraints to generate targeted test inputs.',
   'Incorporate execution feedback to guide further testing toward underexplored states.'
  ],tags:['Retrieval Augmentation','Vulnerability Discovery','Fuzzing']
 },
 {
  id:'redpj',name:'ReDPJ',title:'Adaptive Reasoning Guidance for LLM Jailbreak Testing',
  en:'Reasoning as a Weapon: Adaptive Dual-Path Jailbreak Attack on Large Language Models',
  authors:'Shi Lin, Peng Qian, Hongming Yang, Renjie Sun, Dezhang Kong, Xun Wang',
  paper:'https://arxiv.org/abs/2407.16205',code:'https://github.com/trustlab-zjsu/ReDPJ',
  area:'LLM Safety',researchAreas:['llm-safety'],status:'Pacific Rim International Conference on Artificial Intelligence (PRICAI) · 2026',kind:'conference',
  summary:'Explore risky reasoning paths through adaptive testing to better understand the safety boundaries of large language models.',
  problem:'Fixed prompts provide limited coverage of the reasoning paths that may lead to model failures. Safety evaluation needs to examine potential failure modes across different reasoning strategies.',
  method:[
   'Use a two-stage reasoning-guidance process to organize diverse safety-testing paths.',
   'Adapt testing strategies in response to feedback from the target model.',
   'Analyze outcomes and failure patterns to inform defensive research.'
  ],tags:['Safety Evaluation','Adaptive Reasoning','Adversarial Testing']
 }
];
export const areas=[
 {
  id:'llm-safety',name:'LLM Safety & Security',en:'LLM Safety and Security',icon:'shield',
  description:'Explore the safety and security of large language models, and improve their robustness, reliability, and trustworthiness.',
  overview:'Research focuses on identifying and mitigating the security and safety risks associated with large language models (LLMs), such as adversarial attacks, model vulnerabilities, and unsafe behaviors. The goal is to improve the **robustness, reliability, and trustworthiness** of LLMs, enabling their secure and responsible deployment across diverse applications.',
  projects:['recast','redpj']
 },
 {
  id:'agent-trust',name:'Trustworthy Agent Systems',en:'Trustworthy Agent Systems',icon:'network',
  description:'Study the security and reliability of intelligent agents and collaborative systems for safe, effective task execution.',
  overview:'Research explores the security and trustworthiness of autonomous agents and multi-agent systems, with an emphasis on agent interactions, collaborative reasoning, and emerging security threats. The goal is to improve agent **reliability, coordination, and resilience**, supporting secure and trustworthy collaboration in complex environments.',
  projects:['halluprop','evoguard']
 },
 {
  id:'contract-security',name:'Blockchain & Smart Contract Security',en:'Blockchain and Smart Contract Security',icon:'code',
  description:'Investigate the security of decentralized systems and smart contracts to support reliable blockchain technologies and applications.',
  overview:'Research investigates security vulnerabilities and emerging threats in blockchain systems, smart contracts, and decentralized applications. The goal is to improve **vulnerability detection, security analysis, and risk mitigation techniques**, strengthening the security and reliability of decentralized ecosystems.',
  projects:['lara']
 }
];
// Dates accept YYYY, YYYY-MM, YYYY-MM-DD, or an ISO timestamp with an explicit timezone.
export type NewsItem = {id:string;date:string;dateLabel?:'Posted'|'Published'|'Accepted';title:string;body:string;href?:string;linkLabel?:string;code?:string;image?:string;imageAlt?:string;imageWidth?:number;imageHeight?:number;imageSource?:string;thumbnailAspectRatio?:number};
export const pages:Record<string,{title:string}>= {
 advisor:{title:'Supervisor'},
 members:{title:'Members'},
 research:{title:'Research'},
 publications:{title:'Publications'},
 news:{title:'News'},
 gallery:{title:'Gallery'},
 contact:{title:'Contact'},
 resources:{title:'Learning & Teaching'}
};

// Keep previously published URLs working without adding them to the navigation.
export const sectionAliases:Record<string,string> = {
 people:'members', community:'news', join:'contact', projects:'publications', research:'home'
};

// Replace literal XXX values with confirmed laboratory information.
export const labDetails = {
 emails:['messi.qp711@gmail.com','linshizjsu@gmail.com'],office:'Room 402-1, Teaching Building 3, Jiaogong Road Campus, Zhejiang Gongshang University',admissions:'XXX',
 admissionQuota:'XXX',applicationDeadline:'XXX',
 academicAppointments:'XXX',programCommittees:'XXX',reviewing:'XXX',
 courses:'XXX',teachingMaterials:'XXX'
};

// Confirmed supervisor details; unprovided optional records remain placeholders.
export const advisorProfile = {
 name:'Peng Qian (钱鹏)',title:'Associate Research Fellow',photo:'/members/qian-peng.jpg',
 department:'College of Computer Science and Technology',
 institution:'Zhejiang Gongshang University',
 bio:`Peng Qian is an Associate Research Fellow at the College of Computer Science and Technology, Zhejiang Gongshang University, China, where he is a member of the research team led by Prof. Xun Wang (王勋). He received his Ph.D. in Artificial Intelligence from Zhejiang University in 2025 under the supervision of Prof. Qinming He (何钦铭). He was also a Visiting Scholar at the National University of Singapore, where he conducted research under the guidance of Prof. Roger Zimmermann.

His research interests span AI security, large language model (LLM) and multi-agent system security, blockchain security, and smart contract vulnerability detection. He has published over 20 papers in leading journals and conferences, including IEEE TSE, IEEE TIFS, IEEE TKDE, ICSE, ISSTA, and WWW. He has received several academic honors, including the National Scholarship for Graduate Students, the Best Paper Runner-up Award at IEEE CCIS 2019, and recognition for a 2024 High-Impact Paper in the Journal of Software (软件学报). He has also served as a program committee member or reviewer for leading conferences and journals, including AAAI, NeurIPS, IEEE TIFS, ACM TOSEM, and IEEE TNSM.`,
 research:'His research interests include **AI safety and security**, **blockchain and smart contract security**, and **vulnerability discovery**. He studies how to understand and mitigate risks in intelligent and decentralized systems, with the goal of improving their safety, robustness, and reliability. His work also explores methods for discovering software vulnerabilities and strengthening the security of complex computing systems.',
 education:[{period:'XXX',degree:'XXX',institution:'XXX'}],
 experience:[{period:'XXX',position:'XXX',institution:'XXX'}],
 awards:['XXX'],service:['XXX'],teaching:['XXX'],
 email:'messi.qp711@gmail.com',office:'Room 402-1, Teaching Building 3, Jiaogong Road Campus, Zhejiang Gongshang University',homepage:'XXX',scholar:'https://scholar.google.com/citations?user=zUD2t5wAAAAJ&hl=zh-CN',cv:'XXX'
};

export type SelectedPublication = {id:string;title:string;authors:string;venue:string;year:number;paper:string;corresponding?:boolean;publicationKind:'conference'|'journal';researchAreas:ResearchAreaId[];code?:string};
// The supervisor profile displays this selection; the full catalogue adds other published papers.
// Conference details and publisher/author records were checked against the supplied bibliography.
export const supervisorPublications:SelectedPublication[] = [
  {
  id: 'halluprop',title: 'Before Agents Speak: Pre-hoc Failure Risk Inference in Multi-Agent Systems',
  authors: 'Shi Lin, Chenpei Wang, Peng Qian, Dezhang Kong, Minghao Li, Yufeng Li, Xun Wang',
  venue: 'AAAI Conference on Artificial Intelligence (AAAI)',year: 2027,corresponding:true,
  publicationKind: 'conference',researchAreas: ['agent-trust'],
  paper: 'https://arxiv.org/abs/2607.26836'
 },
 {
  id:'echofuzz',title:'EchoFuzz: Empowering Smart Contract Fuzzing with Large Language Models',
  authors:'Juanen Li, Peng Qian, Guanyan Li, Rui Wang, Peixin Wang, Zhiqing Tang, Fuchen Ma, Yuanliang Chen, Lun Zhang',
  venue:'International Conference on Software Engineering (ICSE)',year:2026,
  publicationKind:'conference',researchAreas:['contract-security'],
  paper:'https://conf.researchr.org/details/icse-2026/icse-2026-research-track/124/EchoFuzz-Empowering-Smart-Contract-Fuzzing-with-Large-Language-Models'
 },
 {
  id:'freewavm',title:'FreeWavm: Enhanced WebAssembly Runtime Fuzzing Guided by Parse Tree Mutation and Snapshot',
  authors:'Peng Qian, Xinlei Ying, Jiashui Wang, Long Liu, Lun Zhang, Jianhai Chen, Qinming He',
  venue:'ACM International Symposium on Software Testing and Analysis (ISSTA)',year:2025,
  publicationKind:'conference',researchAreas:[],
  paper:'https://doi.org/10.1145/3728877'
 },
 {
  id:'mufuzz',title:'MuFuzz: Sequence-Aware Mutation and Seed Mask Guidance for Blockchain Smart Contract Fuzzing',
  authors:'Peng Qian, Hanjie Wu, Zeren Du, Turan Vural, Dazhong Rong, Zheng Cao, Lun Zhang, Yanbin Wang, Jianhai Chen, Qinming He',
  venue:'IEEE International Conference on Data Engineering (ICDE)',year:2024,
  publicationKind:'conference',researchAreas:['contract-security'],
  paper:'https://ieeexplore.ieee.org/document/10597778/'
 },
 {
  id:'tacoma',title:'Tacoma: Enhanced Browser Fuzzing with Fine-Grained Semantic Alignment',
  authors:'Jiashui Wang, Peng Qian, Xilin Huang, Xinlei Ying, Yan Chen, Shouling Ji, Jianhai Chen, Jundong Xie, Long Liu',
  venue:'ACM International Symposium on Software Testing and Analysis (ISSTA)',year:2024,corresponding:true,
  publicationKind:'conference',researchAreas:[],
  paper:'https://doi.org/10.1145/3650212.3680351'
 },
 {
  id:'random-number',title:'Demystifying Random Number in Ethereum Smart Contract: Taxonomy, Vulnerability Identification, and Attack Detection',
  authors:'Peng Qian, Jianting He, Lingling Lu, Siwei Wu, Zhipeng Lu, Lei Wu, Yajin Zhou, Qinming He',
  venue:'IEEE Transactions on Software Engineering (TSE)',year:2023,
  publicationKind:'journal',researchAreas:['contract-security'],
  paper:'https://doi.org/10.1109/TSE.2023.3271417'
 },
 {
  id:'cross-modality',title:'Cross-Modality Mutual Learning for Enhancing Smart Contract Vulnerability Detection on Bytecode',
  authors:'Peng Qian, Zhenguang Liu, Yifang Yin, Qinming He',
  venue:'The ACM Web Conference (WWW)',year:2023,
  publicationKind:'conference',researchAreas:['contract-security'],
  paper:'https://doi.org/10.1145/3543507.3583367'
 },
 {
  id:'ir-fuzz',title:'Rethinking Smart Contract Fuzzing: Fuzzing With Invocation Ordering and Important Branch Revisiting',
  authors:'Zhenguang Liu, Peng Qian, Jiaxu Yang, Lingfeng Liu, Xiaojun Xu, Qinming He, Xiaosong Zhang',
  venue:'IEEE Transactions on Information Forensics and Security (TIFS)',year:2023,corresponding:true,
  publicationKind:'journal',researchAreas:['contract-security'],
  paper:'https://doi.org/10.1109/TIFS.2023.3237370'
 },
 {
  id:'graph-expert',title:'Combining Graph Neural Networks With Expert Knowledge for Smart Contract Vulnerability Detection',
  authors:'Zhenguang Liu, Peng Qian, Xiaoyang Wang, Yuan Zhuang, Lin Qiu, Xun Wang',
  venue:'IEEE Transactions on Knowledge and Data Engineering (TKDE)',year:2023,corresponding:true,
  publicationKind:'journal',researchAreas:['contract-security'],
  paper:'https://doi.org/10.1109/TKDE.2021.3095196'
 },
 {
  id:'bitcoin-address',title:'Demystifying Bitcoin Address Behavior via Graph Neural Networks',
  authors:'Zhengjie Huang, Yunyang Huang, Peng Qian, Jianhai Chen, Qinming He',
  venue:'IEEE International Conference on Data Engineering (ICDE)',year:2023,corresponding:true,
  publicationKind:'conference',researchAreas:['contract-security'],
  paper:'https://www.computer.org/csdl/proceedings-article/icde/2023/222700b747/1PByvsROwDe'
 },
 {
  id:'ijcai-vulnerability',title:'Smart Contract Vulnerability Detection: From Pure Neural Network to Interpretable Graph Feature and Expert Pattern Fusion',
  authors:'Zhenguang Liu, Peng Qian, Xiang Wang, Lei Zhu, Qinming He, Shouling Ji',
  venue:'International Joint Conference on Artificial Intelligence (IJCAI)',year:2021,
  publicationKind:'conference',researchAreas:['contract-security'],
  paper:'https://www.ijcai.org/proceedings/2021/379'
 }
];

export const researchCode = [
 {name:'ReDPJ',area:'LLM Safety & Security',description:'Adaptive dual-path jailbreak testing for large language models.',href:'https://github.com/trustlab-zjsu/ReDPJ'},
 {name:'LARA',area:'Blockchain & Smart Contract Security',description:'Retrieval-augmented LLM guidance for smart contract fuzzing.',href:'https://github.com/trustlab-zjsu/LARA-Research'}
];

const publicationHighlights:Record<string,{name:string;venue:string;code?:string;imageSource?:string}> = {
 halluprop:{name:'HalluProp',venue:'AAAI 2027',code:'https://github.com/trustlab-zjsu/HalluProp'},
 echofuzz:{name:'EchoFuzz',venue:'ICSE 2026',code:'https://github.com/trustlab-zjsu/EchoFuzz'},
 freewavm:{name:'FreeWavm',venue:'ISSTA 2025',code:'https://github.com/trustlab-zjsu/FreeWavm',imageSource:'https://www.techflowpost.com/article/24669'},
 mufuzz:{name:'MuFuzz',venue:'ICDE 2024',code:'https://github.com/trustlab-zjsu/MuFuzz'},
 tacoma:{name:'Tacoma',venue:'ISSTA 2024'},
 'random-number':{name:'RNVulDet',venue:'IEEE TSE 2023',code:'https://github.com/trustlab-zjsu/RNVulDet'},
 'cross-modality':{name:'Cross-Modality Mutual Learning',venue:'WWW 2023',code:'https://github.com/trustlab-zjsu/Cross-Modality-Bug-Detection'},
 'ir-fuzz':{name:'IR-Fuzz',venue:'IEEE TIFS 2023',code:'https://github.com/trustlab-zjsu/IR-Fuzz'},
 'graph-expert':{name:'Graph and Expert Knowledge Fusion',venue:'IEEE TKDE 2023',code:'https://github.com/trustlab-zjsu/GPSCVulDetector'},
 'bitcoin-address':{name:'Bitcoin Address Behavior Analysis',venue:'ICDE 2023',code:'https://github.com/trustlab-zjsu/BAClassifier'},
 'ijcai-vulnerability':{name:'Interpretable Smart Contract Vulnerability Detection',venue:'IJCAI 2021',code:'https://github.com/trustlab-zjsu/AMEVulDetector'}
};
supervisorPublications.forEach(p => { p.code = publicationHighlights[p.id]?.code; });

// Additional published papers verified against author ORCID, publisher records and conference programs.
const additionalPublicationNews:NewsItem[] = [
 {
  "id": "lmae4eth",
  "date": "2025",
  "title": "LMAE4Eth published in IEEE TIFS 2025",
  "body": "LMAE4Eth: Generalizable and Robust Ethereum Fraud Detection by Exploring Transaction Semantics and Masked Graph Embedding",
  "href": "https://doi.org/10.1109/TIFS.2025.3612149",
  "image": "/news/lmae4eth-overview.png",
  "imageAlt": "Method overview of LMAE4Eth"
 },
 {
  "id": "defi-review",
  "date": "2025",
  "title": "Smart Contract and DeFi Security Review published in ESWA 2025",
  "body": "Comprehensive Review of Smart Contract and DeFi Security: Attack, Vulnerability Detection, and Automated Repair",
  "href": "https://doi.org/10.1016/j.eswa.2025.128431",
  "image": "/news/defi-review-overview.png",
  "imageAlt": "Paper title, authors and affiliations of Comprehensive Review of Smart Contract and DeFi Security",
  "imageWidth": 2401,
  "imageHeight": 1075
 },
 {
  "id": "mecon",
  "date": "2025",
  "title": "Mecon published in ESWA 2025",
  "body": "Mecon: A GNN-based Graph Classification Framework for MEV Activity Detection",
  "href": "https://doi.org/10.1016/j.eswa.2025.126486",
  "image": "/news/mecon-overview.png",
  "imageAlt": "Paper title, authors and affiliations of Mecon",
  "imageWidth": 2401,
  "imageHeight": 1169
 },
 {
  "id": "swfuzz",
  "date": "2024",
  "title": "SwFuzz published at APSEC 2024",
  "body": "SwFuzz: Structure-Sensitive WebAssembly Fuzzing",
  "href": "https://users.cs.northwestern.edu/~ychen/Papers/SWFuzz_ASIA.pdf",
  "image": "/news/swfuzz-overview.png",
  "imageAlt": "Method overview of SwFuzz"
 },
 {
  "id": "webaudio",
  "date": "2024",
  "title": "Proteus published at APSEC 2024",
  "body": "Exploring the Depths of WebAudio: Advancing Greybox Fuzzing for Enhanced Vulnerability Detection in Safari",
  "href": "https://conf.researchr.org/details/apsec-2024/apsec-2024-technical-track/38/Exploring-the-Depths-of-WebAudio-Advancing-Greybox-Fuzzing-for-Enhanced-Vulnerabilit",
  "image": "/news/webaudio-overview.png",
  "imageAlt": "Architecture of the Proteus WebAudio fuzzer",
  "imageWidth": 2401,
  "imageHeight": 564,
  "imageSource": "https://users.cs.northwestern.edu/~ychen/Papers/WebAudio_APSEC.pdf"
 },
 {
  "id": "insider-threat",
  "date": "2024",
  "title": "Associated Session Graph published in Electronics 2024",
  "body": "Detect Insider Threat with Associated Session Graph",
  "href": "https://doi.org/10.3390/electronics13244885",
  "image": "/news/insider-threat-overview.png",
  "imageAlt": "ASG-ITD insider threat detection architecture",
  "imageWidth": 2401,
  "imageHeight": 911,
  "imageSource": "https://www.mdpi.com/2079-9292/13/24/4885/pdf"
 },
 {
  "id": "iquery",
  "image": "/news/iquery-overview.png",
  "imageAlt": "Architecture of iQuery",
  "imageWidth": 2401,
  "imageHeight": 1125,
  "date": "2023",
  "title": "iQuery published in IEEE TDSC 2023",
  "body": "iQuery: A Trustworthy and Scalable Blockchain Analytics Platform",
  "href": "https://doi.org/10.1109/TDSC.2022.3228908"
 },
 {
  "id": "contract-survey",
  "date": "2022",
  "title": "Smart Contract Vulnerability Detection Survey published in Journal of Software 2022",
  "body": "Smart Contract Vulnerability Detection Technique: A Survey",
  "href": "https://www.jos.org.cn/1000-9825/6375.htm",
  "image": "/news/contract-survey-overview.png",
  "imageAlt": "Overview table of smart contract vulnerability detection methods",
  "imageWidth": 2401,
  "imageHeight": 1420,
  "imageSource": "https://arxiv.org/pdf/2209.05872"
 },
 {
  "id": "ijcai-2020",
  "date": "2020",
  "title": "Graph Neural Network Vulnerability Detection published at IJCAI 2020",
  "body": "Smart Contract Vulnerability Detection Using Graph Neural Networks",
  "href": "https://www.ijcai.org/proceedings/2020/454",
  "code": "https://github.com/Messi-Q/GNNSCVulDetector",
  "image": "/news/ijcai-2020-overview.png",
  "imageAlt": "TMP architecture from the IJCAI 2020 vulnerability detection paper"
 },
 {
  "id": "reentrancy",
  "date": "2020",
  "title": "Sequential Reentrancy Detection published in IEEE Access 2020",
  "body": "Towards Automated Reentrancy Detection for Smart Contracts Based on Sequential Models",
  "href": "https://doi.org/10.1109/ACCESS.2020.2969429",
  "image": "/news/reentrancy-overview.png",
  "imageAlt": "Architecture of BLSTM with attention for reentrancy detection",
  "imageWidth": 2400,
  "imageHeight": 640,
  "imageSource": "https://raw.githubusercontent.com/Messi-Q/messi-q.github.io/master/projects/papers/access/BLSTM_ATT.pdf"
 },
 {
  "id": "digital-rights",
  "date": "2019",
  "title": "Digital Resource Rights Protection published at IEEE CCIS 2019",
  "body": "Digital Resource Rights Confirmation and Infringement Tracking Based on Smart Contracts",
  "href": "https://doi.org/10.1109/CCIS48116.2019.9073733",
  "image": "/news/digital-rights-overview.png",
  "imageAlt": "Overview of the digital resource rights protection system",
  "imageWidth": 2401,
  "imageHeight": 1083,
  "imageSource": "https://messi-q.github.io/projects/papers/ccis2019/ccis2019.pdf"
 }
];

const newsImageSizes:Record<string,[number,number]> = {"swfuzz-overview.png": [2401, 1886], "freewavm-overview.png": [1586, 488], "random-number-overview.png": [2706, 890], "ijcai-2020-overview.png": [2401, 658], "echofuzz-overview.png": [2401, 710], "bitcoin-address-overview.png": [2401, 633], "ijcai-vulnerability-overview.png": [2401, 415], "graph-expert-overview.png": [2401, 488], "redpj-overview.png": [2400, 1411], "cross-modality-overview.png": [2401, 1009], "lmae4eth-overview.png": [2401, 1145], "ir-fuzz-overview.png": [2401, 676], "tacoma-overview.png": [2401, 636], "mufuzz-overview.png": [2401, 624]};

// Publisher dates retain their confirmed precision; see docs/news-bibliography.md.
const publicationNewsDates:Record<string,string> = {
 'echofuzz':'2026-04-12', 'freewavm':'2025-06-22', 'lmae4eth':'2025-09-19',
 'defi-review':'2025-10', 'mecon':'2025-04', 'tacoma':'2024-09-11', 'mufuzz':'2024-05-13',
 'swfuzz':'2024-12-03', 'webaudio':'2024-12-03', 'insider-threat':'2024-12-11',
 'iquery':'2023-11', 'random-number':'2023-07', 'cross-modality':'2023-04-30',
 'graph-expert':'2023-02', 'bitcoin-address':'2023-04', 'contract-survey':'2022-08',
 'ijcai-vulnerability':'2021-08', 'ijcai-2020':'2020-07', 'digital-rights':'2019-12',
};

// Historical paper entries describe publication, not unverified acceptance dates.
const newsItems:NewsItem[] = [
 {
  id:'qian-bcra-youth-editorial-2026',date:'2026-12-14',dateLabel:'Posted',
  title:'Peng Qian appointed Youth Editorial Board Member of Blockchain: Research and Applications',
  body:'Peng Qian, head of the TrustLab team, has been selected as a Youth Editorial Board Member of the international journal Blockchain: Research and Applications (BCRA). He will participate in organizing peer review, planning special topics, and safeguarding the academic quality of submitted manuscripts, serving from December 2026 to December 2028.',
  image:'/news/qian-bcra-youth-editorial-2026.png',
  imageAlt:'Certificate of Appointment awarding Dr. Peng Qian the Youth Editorial Board Member position at Blockchain: Research and Applications, December 2026 to December 2028',
  imageWidth:1693,imageHeight:1344
 },
 {
  id:'halluprop-aaai-2027',date:'2026-12-01',dateLabel:'Posted',
  title:'HalluProp accepted at AAAI 2027',
  body:'“Before Agents Speak: Pre-hoc Failure Risk Inference in Multi-Agent Systems” has been accepted to the 41st AAAI Conference on Artificial Intelligence (AAAI 2027). HalluProp estimates which agents are likely to fail and how hallucination risks may spread before the agents interact.',
  image:'/news/halluprop-overview.png',imageAlt:'HalluProp framework for estimating individual agent failure risks and their potential propagation before interaction',
  imageWidth:2424,imageHeight:1146
 },
 {
  id:'qian-zjnsf-young-c-2027',date:'2026-12-01',dateLabel:'Posted',
  title:'Peng Qian’s project proposed for funding under the Zhejiang Young Scientists Fund (Category C)',
  body:'Peng Qian’s project, “Evolution Mechanisms of Anomalous Behavior and Trustworthy Verification in On-Chain Cross-Contract Interactions” (QN27F020087), appears on the first proposed funding list of the 2027 Zhejiang Provincial Natural Science Foundation in the Young Scientists Fund (Category C). The public comment period is December 1–7, 2026.',
  href:'https://zjnsf.kjt.zj.gov.cn/insiis7/api/site/v1/post/detail?categoryId=2018515&postId=1577378000574349312',linkLabel:'Official proposed funding notice',
  image:'/news/qian-zjnsf-young-c-2027.png',imageAlt:'Row 926 of the official proposed funding list showing project QN27F020087, Peng Qian, and Zhejiang Gongshang University',
  imageWidth:2222,imageHeight:121,thumbnailAspectRatio:3
 },
 {
  id:'qian-zju-open-project-2026',date:'2026-11-03',dateLabel:'Posted',
  title:'Peng Qian’s open research project approved by The State Key Laboratory of Blockchain and Data Security, Zhejiang University',
  body:'Peng Qian of Zhejiang Gongshang University has received approval for a 2026 open research project from The State Key Laboratory of Blockchain and Data Security, Zhejiang University. Project A2606, “Multi-Agent-Driven Simulation and Risk Prediction of Complex On-Chain Contract Interactions,” runs from September 1, 2026 to August 31, 2028, with proposed funding of RMB 50,000.',
  href:'https://bcds.zju.edu.cn/2026/1103/c85572a3222237/page.htm',linkLabel:'Official project announcement',
  image:'/news/qian-open-project-notice-crop.png',imageAlt:'Original approval notification excerpt showing the approved open research project, project term and proposed funding of RMB 50,000',
  imageWidth:1605,imageHeight:165,thumbnailAspectRatio:3
 },
 {
  id:'qian-zast-young-talent-2027-2029',date:'2026-11-02',dateLabel:'Posted',
  title:'Peng Qian named on proposed selection list for the Young Elite Scientists Sponsorship Program by ZAST',
  body:'Peng Qian of Zhejiang Gongshang University is listed as a proposed participant in the 2027–2029 Young Elite Scientists Sponsorship Program by ZAST (Zhejiang Association for Science and Technology). The announcement was issued on November 2, 2026, with a public comment period from November 3 to 9, 2026.',
  href:'https://news.sciencenet.cn/htmlnews/2026/11/574055.shtm',linkLabel:'Selection publicity notice',
  image:'/news/qian-young-talent-list-crop.png',
  imageAlt:'Original proposed-selection list, rows 168–173, showing Peng Qian of Zhejiang Gongshang University at row 170',
  imageWidth:560,imageHeight:187,thumbnailAspectRatio:3,imageSource:'https://rmtzx.sciencenet.cn/kxwsprint/B334BF3F67E1657B736194BD012BE754.png'
 },
 {
  id:'cie-blockchain-dissertation-2026',date:'2026-10-20T10:17:39Z',dateLabel:'Posted',
  title:'Peng Qian’s doctoral dissertation selected for CIE Blockchain Dissertation Incentive Program',
  body:'Peng Qian’s doctoral dissertation has been selected for the Doctoral Dissertation Incentive Program of the Blockchain Branch of the Chinese Institute of Electronics. He has also been invited to present his research at BWTAC 2026, to be held in Hangzhou on November 6–8, 2026.',
  href:'https://www.bwtac-cie.com/',linkLabel:'Conference website',
  image:'/news/cie-blockchain-dissertation-2026.png',
  imageAlt:'Peng Qian’s doctoral dissertation selected for the CIE Blockchain Dissertation Incentive Program; invited to present at BWTAC 2026',
  imageWidth:3200,imageHeight:1800
 },
 {
  id:'qian-education-fund-2026',date:'2026-09-30',dateLabel:'Published',
  title:'Peng Qian’s project proposed for approval under the Scientific Research Fund of Zhejiang Provincial Education Department',
  body:'Zhejiang Gongshang University has listed Peng Qian’s project, “Evolutionary-Game-Driven Hallucination Detection and Defense in Multi-Agent Systems,” among 12 science and technology projects proposed for approval under the 2026 Scientific Research Fund of Zhejiang Provincial Education Department. The public comment period ran from October 8 to 10, 2026.',
  href:'https://kyc.zjgsu.edu.cn/2026/0930/c3454a232238/page.psp',linkLabel:'University publicity notice',
  image:'/news/qian-education-fund-list-crop.png',
  imageAlt:'Original proposed project list, row 7, showing Peng Qian’s research on evolutionary-game-driven hallucination detection and defense in multi-agent systems',
  imageWidth:1312,imageHeight:62,thumbnailAspectRatio:3
 },
 {id:'redpj',date:'2026',dateLabel:'Accepted',title:'ReDPJ accepted at PRICAI 2026',body:projects.find(p => p.id === 'redpj')!.en,href:projects.find(p => p.id === 'redpj')!.paper!,code:researchCode[0].href,image:'/news/redpj-overview.png',imageAlt:'Method overview of ReDPJ',imageSource:'https://github.com/theshi-1128/ReDPJ/blob/main/overview.pdf'},
 ...additionalPublicationNews,
 ...supervisorPublications.map(p => {
  const details = publicationHighlights[p.id];
  return {id:p.id,date:String(p.year),title:`${details.name} published ${p.publicationKind === 'journal' ? 'in' : 'at'} ${details.venue}`,body:p.title,href:p.paper,code:details.code,image:`/news/${p.id}-overview.png`,imageAlt:`Method overview of ${details.name}`,imageSource:details.imageSource || p.paper};
 })
];

export const news:NewsItem[] = newsItems.map(item => {
 const size = item.image && newsImageSizes[item.image.split('/').pop()!];
 const dated = {...item, date:publicationNewsDates[item.id] || item.date, dateLabel:item.dateLabel || 'Published' as const};
 return size ? {...dated,imageWidth:size[0],imageHeight:size[1]} : dated;
}).sort(compareNewsDates);

export type Member = {name:string;photo:string;research?:string;homepage?:string;scholar?:string;email?:string;year?:string};
export const memberGroups:{id:string;title:string;members:Member[]}[] = [
 {id:'phd',title:'Ph.D. Students',members:[{name:'Shi Lin (林石)',photo:'/members/lin-shi.jpg',year:'2025',research:'LLM Safety & Security · Trustworthy Agent Systems',homepage:'XXX',scholar:'https://scholar.google.com/citations?user=00pnoYAAAAAJ&hl=zh-CN',email:'XXX'}]},
 {id:'masters',title:'Graduate Students',members:[
  {name:'Haoze Li (李昊泽)',photo:'/members/li-haoze.jpg',year:'2025',research:'Blockchain & Smart Contract Security',homepage:'XXX',email:'XXX'},
  {name:'Hangdong Chen (陈杭栋)',photo:'/members/chen-xingdong.jpg',year:'2026',research:'Trustworthy Agent Systems',homepage:'XXX',email:'XXX'},
  {name:'Mingrui Fan (范明锐)',photo:'/members/fan-mingrui.jpg',year:'2026',research:'Blockchain & Smart Contract Security',homepage:'XXX',email:'XXX'},
  {name:'Chenpei Wang (王陈培)',photo:'/members/wang-chenpei.jpg',year:'2025',research:'Trustworthy Agent Systems',homepage:'XXX',email:'XXX'}
 ]},
 {id:'undergraduates',title:'Undergraduate Students',members:[
  {name:'Chengyu Wu (吴承宇)',photo:'/members/wu-chengyu.jpg',year:'2024',research:'Blockchain & Smart Contract Security',homepage:'XXX',email:'XXX'},
  {name:'Siru Pan (潘思茹)',photo:'/members/pan-siru.jpg',year:'2025',research:'LLM Safety & Security',homepage:'XXX',email:'XXX'},
  {name:'Ziqi Wu (吴子琦)',photo:'/members/wu-ziqi.jpg',year:'2026',research:'Blockchain & Smart Contract Security',homepage:'XXX',email:'XXX'},
  {name:'Song Zhang (张松)',photo:'/members/zhang-song.jpg',year:'2026',research:'LLM Safety & Security',homepage:'XXX',email:'XXX'},
  {name:'Haojie Peng (彭浩杰)',photo:'/members/peng-haojie.jpg',year:'2025',research:'Trustworthy Agent Systems',homepage:'XXX',email:'XXX'},
  {name:'Chengxiang Hu (胡程翔)',photo:'/members/hu-chengxiang.jpg',year:'2025',research:'Trustworthy Agent Systems',homepage:'XXX',email:'XXX'},
 ]}
];
