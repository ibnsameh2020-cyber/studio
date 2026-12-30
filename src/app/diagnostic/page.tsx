'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Linkedin,
  Mail,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

type Lang = 'ar' | 'en';
type View = 'intro' | 'quiz' | 'result';
type PillarId = 'epmo' | 'ai' | 'data' | 'ea' | 'value';

interface Pillar {
  id: PillarId;
  ar: string;
  en: string;
  tagAr: string;
  tagEn: string;
}

interface Question {
  pillar: PillarId;
  ar: string;
  en: string;
  ctxAr: string;
  ctxEn: string;
  opts: { ar: string; en: string }[];
  fixAr: string;
  fixEn: string;
}

const PILLARS: Pillar[] = [
  { id: 'epmo', ar: 'المحفظة ومكتب المشاريع (EPMO)', en: 'Portfolio & EPMO', tagAr: 'بوابات المراجعة', tagEn: 'Stage-Gate' },
  { id: 'ai', ar: 'حوكمة الذكاء الاصطناعي', en: 'AI Governance', tagAr: 'SDAIA · NIST', tagEn: 'SDAIA · NIST' },
  { id: 'data', ar: 'البيانات والخصوصية (PDPL)', en: 'Data & PDPL', tagAr: 'NDMO · السيادة', tagEn: 'NDMO · Privacy' },
  { id: 'ea', ar: 'البنية المؤسسية وقياس DGA', en: 'EA & DGA Qiyas', tagAr: 'NORA · ARB', tagEn: 'NORA · ARB' },
  { id: 'value', ar: 'كفاءة الإنفاق والعائد', en: 'EXPRO & ROI', tagAr: 'القيمة والتبني', tagEn: 'Value & Adoption' },
];

const QUESTIONS: Question[] = [
  {
    pillar: 'epmo',
    ar: 'كيف يتحقق مكتب إدارة المشاريع من صحة لون المشروع (أخضر/أصفر/أحمر) قبل اللجنة التوجيهية؟',
    en: 'How does your PMO verify reported RAG project status before Steering Committee reviews?',
    ctxAr: 'يكشف هذا البند خطر مشاريع البطيخة (خضراء في التقرير وحمراء على أرض الواقع).',
    ctxEn: 'Diagnoses Watermelon Projects (green on executive slides, red in execution).',
    opts: [
      { ar: 'تقارير يدوية يرفعها مديرو المشاريع دون مطابقة مع مصادر التنفيذ', en: 'Self-reported slides/Excel RAG colors with no source verification' },
      { ar: 'مراجعة دورية يدوية لبعض المشاريع المتعثرة فقط عند التصعيد', en: 'Manual periodic checks only after delays are escalated' },
      { ar: 'مقارنة دورية بين اللون المعلن والإنفاق الفعلي والمخرجات المستلمة', en: 'Structured variance checks comparing reported status to actual spend and milestones' },
      { ar: 'لوحات مرتبطة مباشرة بالمصادر ترفع إشارة تعارض تلقائياً قبل اعتماد التقرير', en: 'Source-linked dashboards automatically flagging evidence mismatches before sign-off' },
    ],
    fixAr: 'طبّق فحصاً إلزامياً قبل اللجنة يطابق 3 إشارات (الإنفاق الفعلي، المخرجات المعتمدة، وعمر الموافقات المتأخرة) مع اللون المعلن.',
    fixEn: 'Mandate a pre-committee verification gate reconciling reported RAG against actual spend, accepted deliverables, and aging approvals.',
  },
  {
    pillar: 'epmo',
    ar: 'كيف تُقبَل المبادرات التقنية والذكاء الاصطناعي الجديدة داخل المحفظة؟',
    en: 'How are new IT and AI initiatives approved into the enterprise portfolio?',
    ctxAr: 'يقيس انضباط بوابات الاستقبال (Portfolio Intake) وحماية السعة التشغيلية.',
    ctxEn: 'Measures portfolio intake discipline, strategic alignment, and delivery capacity protection.',
    opts: [
      { ar: 'تدخل المبادرات مباشرة بناءً على طلبات عاجلة بدون تقييم موحّد', en: 'Ad-hoc executive requests bypass formal intake or scoring' },
      { ar: 'دراسة جدوى عامة دون فحص التداخل أو سعة الفرق التنفيذية', en: 'Basic business case without capacity or cross-initiative dependency checks' },
      { ar: 'مصفوفة تقييم موزونة مرتبطة بالاستراتيجية وحدود الميزانية (CapEx/OpEx)', en: 'Weighted scoring tied to strategic targets and CapEx/OpEx caps' },
      { ar: 'بوابات Stage-Gate تفحص المواءمة مع رؤية 2030 وكفاءة الإنفاق وشروط الإيقاف المبكر', en: 'Formal Stage-Gate intake scoring Vision 2030 fit, EXPRO efficiency, capacity tax & kill criteria' },
    ],
    fixAr: 'فعّل نموذج تقييم موزون (مثل 70-20-10) يمنع تمرير أي مبادرة قبل تحديد مالكها وسعة الفريق ومعيار إيقافها.',
    fixEn: 'Enforce weighted multi-criteria intake (e.g., 70-20-10) requiring named ownership, capacity check, and explicit stop criteria before funding.',
  },
  {
    pillar: 'ai',
    ar: 'هل يوجد سجل معتمد ومصنّف لكل أدوات وتطبيقات ووكلاء الذكاء الاصطناعي داخل الجهة؟',
    en: 'Do you maintain an authoritative, risk-tiered inventory of all AI/GenAI tools and agents?',
    ctxAr: 'أول متطلب عملي لمبادئ أخلاقيات الذكاء الاصطناعي (SDAIA) وإطار NIST AI RMF.',
    ctxEn: 'Foundational requirement under SDAIA AI Ethics Principles and NIST AI RMF.',
    opts: [
      { ar: 'لا يوجد سجل، والإدارات تستخدم أدوات AI بشكل فردي غير مرصود (Shadow AI)', en: 'No register: teams adopt Shadow AI tools without formal visibility' },
      { ar: 'قائمة أولية غير محدّثة للمشاريع الكبيرة فقط دون تصنيف للمخاطر', en: 'Informal list of major initiatives without formal risk tiering' },
      { ar: 'سجل مركزي يفرّق بين حالات الاستخدام عالية المخاطر ومنخفضة المخاطر', en: 'Central AI register classifying high-risk vs. low-risk use cases' },
      { ar: 'سجل حيّ مربوط بملاك الأنظمة وضوابط SDAIA وNIST AI RMF ومراجعة دورية', en: 'Live AI inventory mapped to named owners, SDAIA/NIST AI RMF controls & periodic reviews' },
    ],
    fixAr: 'أنشئ خلال 30 يوماً سجل أصول AI موحّد يصنّف كل استخدام (منخفض/متوسط/عالي المخاطر) ويسمّي مالك النظام.',
    fixEn: 'Stand up a 30-day enterprise AI asset register tiering all active/pilot models by risk with named system owners.',
  },
  {
    pillar: 'ai',
    ar: 'كيف تُحكم المراجعة البشرية (HITL) وضوابط الأمان على مخرجات ووكلاء الـ AI؟',
    en: 'How are Human-in-the-Loop (HITL) oversight and guardrails enforced on AI agents and outputs?',
    ctxAr: 'المراجعة البشرية الشكلية وحدها تفشل تحت الضغط ما لم تُدعم بضوابط آلية مستقلة.',
    ctxEn: 'Rubber-stamp human review fails under volume unless backed by independent controls and kill-switches.',
    opts: [
      { ar: 'تخرج المخرجات مباشرة للمستخدمين أو الإدارة بدون تحقق رسمي', en: 'Outputs reach business users or leadership with no formal check' },
      { ar: 'مراجعة بشرية تقديرية بالعين دون قواعد تحقق مكتوبة أو سجل تدقيق', en: 'Informal eyeball review with no written verification criteria or audit trail' },
      { ar: 'بوابات اعتماد بشرية مكتوبة للمخرجات المؤثرة مع قيود صلاحيات للأدوات', en: 'Documented human approval gates for high-impact outputs and scoped tool limits' },
      { ar: 'ضوابط آلية مستقلة + إسناد إلزامي للمصدر + اختبار اختراق الأوامر وزر إيقاف (Kill-Switch)', en: 'Independent automated guardrails, mandatory source attribution, prompt-injection tests & tested Kill-Switch' },
    ],
    fixAr: 'افصل صلاحيات الوكيل عن التعديل المباشر، واشترط إسناد كل رقم لمصدره، واختبر خطة العودة وزر الإيقاف (Kill-Switch).',
    fixEn: 'Restrict agents to read/draft by default, require source citations on metrics, and run quarterly Kill-Switch & rollback drills.',
  },
  {
    pillar: 'data',
    ar: 'ماذا يحدث عندما يظهر تعارض في رقم أساسي بين لوحة المتابعة وسجل النظام الأصلي؟',
    en: 'What happens when a core KPI conflicts between an executive dashboard and the source system?',
    ctxAr: 'الذكاء الاصطناعي فوق بيانات متعارضة ينتج تقارير أسرع لكنها مضلّلة.',
    ctxEn: 'AI layered on inconsistent source records produces faster polished reports with bad decisions.',
    opts: [
      { ar: 'تُكتشف الفروقات داخل اجتماع القيادة وتضيع الجلسة في الجدال حول الرقم', en: 'Conflicts surface inside executive meetings, derailing decision-making' },
      { ar: 'يعمل الفريق يدوياً على ملفات Excel قبل الاجتماع بساعات لمحاولة التوفيق', en: 'Analysts manually patch Excel sheets hours before meetings' },
      { ar: 'يوجد مالك بيانات محدد يحسم التعارض وفق معيار قياس مكتوب', en: 'Named data stewards resolve variances using documented metric definitions' },
      { ar: 'مصدر حقيقة وحيد مع فحوصات جودة مسبقة (الدقة، الاكتمال، التوقيت) توقف أي بند متعارض', en: 'Authoritative single source of truth with upstream quality checks halting conflicted items automatically' },
    ],
    fixAr: 'سمِّ مالكاً واحداً لكل مؤشر قيادي، واربط التقارير مباشرة بقاعدة البيانات مع قاعدة إيقاف البند عند التعارض.',
    fixEn: 'Assign a single authoritative owner per executive KPI and enforce a data-completeness stop gate before report publication.',
  },
  {
    pillar: 'data',
    ar: 'كيف تُطبَّق ضوابط حماية البيانات الشخصية (PDPL) وسيادة البيانات السحابية قبل الإطلاق؟',
    en: 'How are PDPL privacy, NDMO data governance, and sovereign cloud controls enforced?',
    ctxAr: 'متطلب تنظيمي حرج في المملكة لأي منصة سحابية أو مشروع بيانات وAI.',
    ctxEn: 'Non-negotiable Saudi regulatory gate for cloud platforms, enterprise data, and AI deployments.',
    opts: [
      { ar: 'لا يوجد فحص خصوصية أو سيادة بيانات قبل التجارب السحابية والـ AI', en: 'No formal privacy or data-residency gate before cloud/AI pilots' },
      { ar: 'مراجعة قانونية أو أمنية متأخرة بعد التعاقد أو قرب الإطلاق', en: 'Ad-hoc legal or security review late in procurement or delivery' },
      { ar: 'فحص PDPL وضوابط NCA-ECC إلزامي للمنصات الكبرى قبل التشغيل', en: 'Mandatory PDPL and NCA-ECC security review before go-live on major systems' },
      { ar: 'ضوابط PDPL وNDMO وDGA مدمجة في بوابات العقود والموردين والسحابة منذ التصميم', en: 'PDPL, NDMO & DGA sovereignty gates embedded from RFP design through cloud & AI operations' },
    ],
    fixAr: 'أدرج قائمة تحقق إلزامية لـ PDPL وNCA-ECC وسيادة البيانات قبل توقيع أي تجربة (POC) أو عقد مورد.',
    fixEn: 'Embed a mandatory PDPL, NCA-ECC, and data-residency sign-off checklist prior to any POC or vendor contract award.',
  },
  {
    pillar: 'ea',
    ar: 'متى تراجع البنية المؤسسية (Enterprise Architecture) الحلول الرقمية الجديدة؟',
    en: 'When does Enterprise Architecture review new digital, cloud, or AI solutions?',
    ctxAr: 'يقيس جاهزية التوافق مع الإطار الوطني للبنية المؤسسية (NORA) ومعايير قياس (DGA Qiyas).',
    ctxEn: 'Evaluates alignment with NORA (Saudi National EA Framework) and DGA Qiyas maturity.',
    opts: [
      { ar: 'بعد توقيع العقد وعند ظهور مشاكل التكامل وتكرار الأنظمة', en: 'After contract signature when integration gaps and duplication surface' },
      { ar: 'رأي استشاري اختياري دون صلاحية إيقاف أو تعديل النطاق', en: 'Optional advisory input with no formal gate authority' },
      { ar: 'مراجعة معمارية مطلوبة للمشاريع الاستراتيجية الكبرى فقط', en: 'Required architecture sign-off for large flagship initiatives only' },
      { ar: 'بوابة مجلس مراجعة معمارية (ARB) إلزامية قبل طرح/ترسية الـ RFP ومتوافقة مع NORA وقياس', en: 'Mandatory ARB gate aligned to NORA & DGA Qiyas prior to RFP issuance and award' },
    ],
    fixAr: 'اربط بوابة الطرح والترسية بموافقة مجلس المراجعة المعمارية (ARB) وفق معايير NORA لمنع تعدد الأنظمة المتكررة.',
    fixEn: 'Tie procurement RFP release to mandatory ARB clearance aligned with NORA to eliminate redundant systems.',
  },
  {
    pillar: 'value',
    ar: 'كيف تثبت للإدارة المالية أن مشروع الـ ERP أو السحابة أو الـ AI حقق عائده الفعلي (EXPRO)؟',
    en: 'How do you prove to the CFO that an ERP, cloud, or AI program realized its promised ROI?',
    ctxAr: 'الفرق الحقيقي بين النجاح التقني يوم الإطلاق وبين تحقق القيمة وكفاءة الإنفاق.',
    ctxEn: 'Separates technical Go-Live theater from CFO-verified value realization and FinOps/EXPRO discipline.',
    opts: [
      { ar: 'يُغلق المشروع بنجاح فور يوم الإطلاق (Go-Live) دون قياس لاحق', en: 'Success is declared on Go-Live day with no post-launch value audit' },
      { ar: 'تُذكر ساعات موفّرة أو نسب إنجاز تقنية دون تحقق مالي مستقل', en: 'Hours saved or technical uptime reported without Finance validation' },
      { ar: 'يُقاس تحقق المنافع بعد 6-12 شهراً عبر فريق المشروع نفسه', en: 'Benefits tracked 6-12 months post-launch by the delivery team itself' },
      { ar: 'بوابة قيمة بعد 30/60/90 يوماً تعتمدها المالية لقياس التبني واختفاء ملفات Excel والوفر الفعلي بالريال', en: 'CFO-validated 30/60/90-day Post-Go-Live Value Gate measuring real adoption, shadow-Excel removal & SAR savings' },
    ],
    fixAr: 'اعتماد بوابة قيمة ما بعد الإطلاق (30/60/90 يوماً) تفصل بين الساعات الموفّرة والوفر المالي الموثق بالريال بمشاركة المالية.',
    fixEn: 'Institute a 30/60/90-day Post-Go-Live Value Gate with Finance separating hours saved from hard SAR savings.',
  },
  {
    pillar: 'value',
    ar: 'كيف تضمن التبني الفعلي للأنظمة الجديدة ووكلاء الـ AI داخل الإدارات التشغيلية؟',
    en: 'How do you drive sustained business adoption of ERP and AI workflows across departments?',
    ctxAr: 'كثير من المشاريع تنجح تقنياً بنسبة 100% لكن الموظفين يعودون لملفات Excel في الأسبوع الثاني.',
    ctxEn: 'Prevents technically complete launches from collapsing back into shadow Excel workarounds.',
    opts: [
      { ar: 'إرسال إيميل إطلاق وجلسة تعريفية عامة بعد الانتهاء من التطوير', en: 'Launch email and generic overview session after technical handover' },
      { ar: 'تدريب تقني تقليدي يقدمه المورد للمستخدمين دون خطة تغيير', en: 'Vendor-led technical training without structured change management' },
      { ar: 'خطة إدارة تغيير (ADKAR / OCM) مع سفراء تغيير داخل الإدارات', en: 'Structured ADKAR/OCM change plan supported by departmental champions' },
      { ar: 'رعاية تنفيذية فعالة + دعم ميداني (FDE) وقياس شهري لنسبة الاستخدام وإغلاق المسارات البديلة', en: 'Active sponsor ownership + embedded FDE adoption tracking utilization lift and retiring legacy workarounds' },
    ],
    fixAr: 'اربط إغلاق أي نظام جديد بمؤشر تبني فعلي (نسبة الاستخدام النشط + إيقاف العمل بالملفات الموازية) ضمن خطة ADKAR.',
    fixEn: 'Tie program closure to verified active utilization targets and legacy-workaround retirement under an ADKAR plan.',
  },
  {
    pillar: 'value',
    ar: 'كيف تُدار مخاطر وأداء شركات التشغيل والموردين في عقود التحول والـ AI؟',
    en: 'How are operating partners and AI/IT vendors governed across delivery contracts?',
    ctxAr: 'يحدد ما إذا كانت الجهة تدفع مقابل ساعات وعروض تقديمية أم مقابل نتائج محكومة.',
    ctxEn: 'Determines whether budgets pay for slide decks and hours or governed, auditable business outcomes.',
    opts: [
      { ar: 'دفع المستخلصات مقابل تقارير حضور وعروض PowerPoint دون اختبار فعلي', en: 'Payments tied to time logs and slide decks rather than working results' },
      { ar: 'قبول المخرجات بنهاية العقد بشكل عام دون معايير قبول تقنية دقيقة', en: 'End-of-contract sign-offs with loose acceptance criteria' },
      { ar: 'ضوابط SLA ومعايير قبول مكتوبة مرتبطة بمخرجات عاملة لكل مرحلة', en: 'Written SLAs and stage-gate acceptance tied to working deliverables' },
      { ar: 'بوابات RFP مبنية على النتائج + بنود واضحة لملكية البيانات ومخاطر الـ AI وسجل تدقيق مستقل', en: 'Outcome-based RFP gates + contractual IP, data-sovereignty, AI-risk clauses & independent audit trails' },
    ],
    fixAr: 'اربط الدفعات بقبول مخرج عامل مُختبَر بدل شرائح العرض، وأضف بنود مخاطر الـ AI والسيادة في كراسة الشروط.',
    fixEn: 'Link vendor milestones to tested working outputs (not slide decks) and standardize AI-risk & sovereignty RFP clauses.',
  },
];

const SECTORS = [
  { id: 'gov', ar: 'جهة حكومية / شبه حكومية (السعودية)', en: 'Saudi Government / Semi-Government Entity' },
  { id: 'consulting', ar: 'شركة تشغيل أو استشارات وتقنية', en: 'Operating, Consulting & GovTech Delivery Firm' },
  { id: 'enterprise', ar: 'شركة مساهمة / مجموعة تجارية كبرى', en: 'Listed Enterprise / Major Commercial Group' },
  { id: 'health', ar: 'رعاية صحية / طاقة / مياه وبنية تحتية', en: 'Healthcare / Energy / Water & Infrastructure' },
];

export default function DiagnosticPage() {
  const [lang, setLang] = useState<Lang>('ar');
  const [view, setView] = useState<View>('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => new Array(QUESTIONS.length).fill(null));
  const [sector, setSector] = useState('gov');
  const [orgName, setOrgName] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');

  const isAr = lang === 'ar';

  const scores = useMemo(() => {
    const total = answers.reduce<number>((a, b) => a + (b ?? 0), 0);
    const pct = Math.round((total / (QUESTIONS.length * 3)) * 100);
    const pillarScores = PILLARS.map((p) => {
      const idxs = QUESTIONS.map((q, i) => (q.pillar === p.id ? i : -1)).filter((i) => i >= 0);
      const s = idxs.reduce<number>((acc, i) => acc + (answers[i] ?? 0), 0);
      return { ...p, pct: Math.round((s / (idxs.length * 3)) * 100) };
    });
    const rankedGaps = QUESTIONS.map((q, i) => ({
      idx: i,
      score: answers[i] ?? 0,
      pillar: PILLARS.find((p) => p.id === q.pillar)!,
      q,
    }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 3);
    return { pct, pillarScores, rankedGaps };
  }, [answers]);

  const tier = useMemo(() => {
    const p = scores.pct;
    if (p <= 34) {
      return {
        tone: 'text-[#FF5C5C] bg-[#FF5C5C]/15 border-[#FF5C5C]/40',
        label: isAr ? 'المستوى 1: تشغيل عشوائي وتعرّض مرتفع للمخاطر' : 'Tier 1: Exposed / Ad-Hoc Operations',
        desc: isAr
          ? 'الاعتماد على التقارير اليدوية وتجارب AI غير المحكومة يخلق مخاطر امتثال وهدر مالي عالية. الأولوية خلال 90 يوماً: بناء سجل أصول AI وبوابات تحقق أساسية قبل أي توسّع.'
          : 'Manual status reporting and ungoverned AI usage create high compliance and budget-leakage exposure. 90-day focus: establish an AI asset register and source-verified gates before scaling.',
      };
    }
    if (p <= 59) {
      return {
        tone: 'text-[#F9B224] bg-[#F9B224]/15 border-[#F9B224]/40',
        label: isAr ? 'المستوى 2: حوكمة ورقية وردّ فعل' : 'Tier 2: Reactive / Paper Governance',
        desc: isAr
          ? 'توجد جهود وسياسات متفرقة، لكنها لا تمنع مشاريع البطيخة ولا تربط الإطلاق بعائد موثق بالريال. الأولوية: تحويل السياسات إلى بوابات Stage-Gate فعلية وربط التقارير بالمصدر.'
          : 'Policies exist on paper but do not stop Watermelon Projects or tie Go-Lives to CFO-verified SAR returns. 90-day focus: convert templates into enforceable Stage-Gate controls.',
      };
    }
    if (p <= 82) {
      return {
        tone: 'text-[#64FFDA] bg-[#64FFDA]/15 border-[#64FFDA]/40',
        label: isAr ? 'المستوى 3: حوكمة منظّمة وقابلة للقياس' : 'Tier 3: Structured & Measurable Governance',
        desc: isAr
          ? 'أساس مؤسسي قوي ومتقدم في أغلب المحاور. التركيز خلال 90 يوماً على إغلاق الفجوات الثلاث أدناه وتفعيل بوابات القيمة بعد الإطلاق واختبار ضوابط وكلاء الـ AI.'
          : 'Strong institutional foundation across core domains. Focus the next 90 days on closing the top 3 gaps below, embedding Post-Go-Live Value Gates, and testing Agentic AI guardrails.',
      };
    }
    return {
      tone: 'text-[#64FFDA] bg-[#64FFDA]/15 border-[#64FFDA]/40',
      label: isAr ? 'المستوى 4: جاهزية تنفيذية واستباقية (Boardroom-Ready)' : 'Tier 4: Boardroom-Ready & Predictive',
      desc: isAr
        ? 'نضج قيادي متقدم يجمع بين سرعة التنفيذ وانضباط سدايا وقياس وكفاءة الإنفاق. الأولوية هي الاستدامة وتدقيق الوكلاء المستقلين دورياً.'
        : 'Leading executive maturity balancing velocity with SDAIA, DGA Qiyas, and EXPRO discipline. Maintain edge via quarterly Agentic Kill-Switch audits.',
    };
  }, [scores.pct, isAr]);

  const plainSummary = useMemo(() => {
    const lines: string[] = [
      isAr
        ? `نتيجة تشخيص جاهزية حوكمة الـ AI والـ EPMO (Sameh Insights): ${scores.pct}%`
        : `KSA AI Governance & EPMO Readiness Diagnostic (Sameh Insights): ${scores.pct}%`,
    ];
    if (orgName.trim()) lines.push(orgName.trim());
    lines.push('');
    scores.pillarScores.forEach((p) => lines.push(`- ${isAr ? p.ar : p.en}: ${p.pct}%`));
    lines.push('');
    lines.push(isAr ? 'أهم 3 أولويات لـ 90 يوماً:' : 'Top 3 90-Day Priorities:');
    scores.rankedGaps.forEach((g, i) => lines.push(`${i + 1}. ${isAr ? g.q.fixAr : g.q.fixEn}`));
    lines.push('');
    lines.push('https://samehinsights.com/diagnostic');
    return lines.join('\n');
  }, [scores, orgName, isAr]);

  const handleNext = () => {
    if (answers[idx] === null) {
      setNotice(isAr ? 'اختر الإجابة الأقرب لواقع جهتك للمتابعة.' : 'Please select an option to continue.');
      return;
    }
    setNotice('');
    if (idx < QUESTIONS.length - 1) {
      setIdx(idx + 1);
    } else {
      setView('result');
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(plainSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const radarPoints = (fracFn: (i: number) => number) => {
    const cx = 160;
    const cy = 140;
    const r = 92;
    const n = scores.pillarScores.length;
    return scores.pillarScores
      .map((_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const f = fracFn(i);
        return `${cx + Math.cos(a) * r * f},${cy + Math.sin(a) * r * f}`;
      })
      .join(' ');
  };

  const q = QUESTIONS[idx];
  const currentPillar = PILLARS.find((p) => p.id === q.pillar)!;
  const sectorObj = SECTORS.find((s) => s.id === sector);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#0A0C10] text-[#FAFAFA] pt-28 pb-16 px-4"
      style={{ fontFamily: isAr ? "'Cairo', 'Inter', sans-serif" : "'Inter', 'Cairo', sans-serif" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 rounded-2xl border border-white/10 bg-[#11161F]/90 px-4 py-3 print:hidden no-print">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#074F57] to-[#0B2D36] border border-[#F9B224]/40 flex items-center justify-center font-extrabold text-[#F9B224]">
              SI
            </div>
            <div>
              <div className="text-sm font-extrabold leading-tight">Sameh Insights</div>
              <div className="text-xs font-semibold text-[#64FFDA]">
                {isAr ? 'حوكمة الـ AI · الـ EPMO · كفاءة الإنفاق' : 'KSA AI Governance · EPMO · EXPRO'}
              </div>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-[#0A0C10] border border-white/10 p-1 gap-1">
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                isAr ? 'bg-[#074F57] text-white ring-1 ring-[#64FFDA]/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                !isAr ? 'bg-[#074F57] text-white ring-1 ring-[#64FFDA]/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* INTRO */}
        {view === 'intro' && (
          <section className="rounded-3xl border border-white/10 bg-[#11161F] p-6 sm:p-9 shadow-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F9B224]/40 bg-[#F9B224]/10 px-4 py-1.5 text-xs font-bold text-[#F9B224] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {isAr ? 'أداة تشخيص تنفيذية · 3 دقائق · 10 أسئلة' : 'Executive Diagnostic · 3 Minutes · 10 Questions'}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-4">
              {isAr ? (
                <>
                  اختبار جاهزية <span className="text-[#F9B224]">حوكمة الـ AI والـ EPMO</span> في 3 دقائق
                </>
              ) : (
                <>
                  3-Minute <span className="text-[#F9B224]">KSA AI Governance &amp; EPMO</span> Readiness Diagnostic
                </>
              )}
            </h1>

            <p className="text-slate-300 text-base leading-relaxed mb-6 max-w-2xl">
              {isAr
                ? 'قياس تنفيذي سريع يكشف فجوات التحول الرقمي، مشاريع البطيخة، جاهزية ضوابط سدايا (SDAIA) وقياس (DGA Qiyas) وكفاءة الإنفاق (EXPRO)، مع تقرير أولويات لـ 90 يوماً قابلاً للطباعة فوراً.'
                : 'A crisp executive benchmark exposing Watermelon Projects, SDAIA & NIST AI RMF readiness gaps, DGA Qiyas / NORA alignment, and EXPRO value leakage, with an instant printable 90-day action scorecard.'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
              {PILLARS.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/10 bg-[#161D29] p-3">
                  <div className="text-[11px] font-semibold text-[#64FFDA] mb-0.5">{isAr ? p.tagAr : p.tagEn}</div>
                  <div className="text-xs font-bold">{isAr ? p.ar : p.en}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {isAr ? 'القطاع (اختياري)' : 'Sector (Optional)'}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-xl bg-[#0A0C10] border border-white/15 px-3.5 py-3 text-sm text-white focus:border-[#F9B224] outline-none"
                >
                  {SECTORS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {isAr ? s.ar : s.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {isAr ? 'اسم الجهة / الشركة (اختياري لتخصيص التقرير)' : 'Organization Name (Optional for PDF)'}
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder={isAr ? 'مثال: هيئة حكومية أو شركة استشارات بالرياض' : 'e.g., Riyadh GovTech Firm'}
                  className="w-full rounded-xl bg-[#0A0C10] border border-white/15 px-3.5 py-3 text-sm text-white focus:border-[#F9B224] outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIdx(0);
                setView('quiz');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F9B224] to-[#E09A12] px-7 py-3.5 text-base font-extrabold text-[#0A0C10] shadow-lg shadow-[#F9B224]/20 hover:brightness-105 transition"
            >
              {isAr ? 'ابدأ التشخيص الآن' : 'Start Diagnostic'}
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#64FFDA] shrink-0" />
              <span>
                {isAr
                  ? 'خصوصية 100%: لا يُطلب بريدك الإلكتروني ولا تُخزَّن أي بيانات على خوادم خارجية، فكل الحسابات تتم داخل متصفحك فقط.'
                  : '100% Private: No email gate and zero server tracking. All scoring runs locally inside your browser.'}
              </span>
            </div>
          </section>
        )}

        {/* QUIZ */}
        {view === 'quiz' && (
          <section className="rounded-3xl border border-white/10 bg-[#11161F] p-6 sm:p-8 shadow-2xl">
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs font-bold mb-2">
                <span className="text-[#64FFDA]">
                  {isAr ? `${currentPillar.ar} (${currentPillar.tagAr})` : `${currentPillar.en} (${currentPillar.tagEn})`}
                </span>
                <span className="text-[#F9B224]">
                  {idx + 1} / {QUESTIONS.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#0A0C10] border border-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#074F57] via-[#64FFDA] to-[#F9B224] transition-all duration-300"
                  style={{ width: `${((idx + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-2">{isAr ? q.ar : q.en}</h2>
            <p className="text-sm text-slate-400 mb-6">{isAr ? q.ctxAr : q.ctxEn}</p>

            <div className="grid gap-3 mb-6">
              {q.opts.map((opt, optIdx) => {
                const active = answers[idx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => {
                      const next = [...answers];
                      next[idx] = optIdx;
                      setAnswers(next);
                      setNotice('');
                    }}
                    className={`w-full text-start rounded-2xl border p-4 flex items-start gap-3.5 transition ${
                      active
                        ? 'border-[#F9B224] bg-[#F9B224]/15 shadow-md'
                        : 'border-white/10 bg-[#161D29] hover:border-[#64FFDA]/40 hover:bg-[#074F57]/20'
                    }`}
                  >
                    <span
                      className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                        active ? 'bg-[#F9B224] text-[#0A0C10]' : 'bg-[#0A0C10] text-[#F9B224] border border-white/10'
                      }`}
                    >
                      {optIdx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-semibold leading-relaxed">
                      {isAr ? opt.ar : opt.en}
                    </span>
                  </button>
                );
              })}
            </div>

            {notice && <p className="text-xs font-bold text-[#FF5C5C] mb-4">{notice}</p>}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => idx > 0 && setIdx(idx - 1)}
                className={`rounded-xl border border-white/10 bg-[#161D29] px-5 py-2.5 text-sm font-bold hover:border-[#64FFDA]/50 transition ${
                  idx === 0 ? 'invisible' : ''
                }`}
              >
                {isAr ? 'السابق' : 'Previous'}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-gradient-to-r from-[#F9B224] to-[#E09A12] px-6 py-3 text-sm font-extrabold text-[#0A0C10] hover:brightness-105 transition"
              >
                {idx === QUESTIONS.length - 1
                  ? isAr
                    ? 'عرض النتيجة والتقرير'
                    : 'View Executive Scorecard'
                  : isAr
                    ? 'التالي'
                    : 'Next'}
              </button>
            </div>
          </section>
        )}

        {/* RESULT */}
        {view === 'result' && (
          <section className="rounded-3xl border border-white/10 bg-[#11161F] p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 mb-6 border-b border-white/10">
              <div className="md:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F9B224]/40 bg-[#F9B224]/10 px-3.5 py-1 text-xs font-bold text-[#F9B224] mb-3">
                  {isAr ? 'بطاقة الجاهزية التنفيذية · Sameh Insights' : 'Executive Readiness Scorecard · Sameh Insights'}
                </div>
                <div className="text-xs font-bold text-[#64FFDA] mb-1">
                  {orgName.trim()
                    ? `${orgName.trim()} · ${sectorObj ? (isAr ? sectorObj.ar : sectorObj.en) : ''}`
                    : sectorObj
                      ? isAr
                        ? sectorObj.ar
                        : sectorObj.en
                      : ''}
                </div>
                <div className="text-6xl font-extrabold text-[#F9B224] leading-none my-2">{scores.pct}%</div>
                <div className={`inline-block rounded-full border px-3.5 py-1 text-xs font-extrabold mb-3 ${tier.tone}`}>
                  {tier.label}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{tier.desc}</p>
              </div>

              <div className="md:col-span-5 flex justify-center rounded-2xl bg-[#0A0C10] border border-white/10 p-3">
                <svg width="280" height="250" viewBox="0 0 320 280" aria-label="Maturity Radar">
                  {[0.25, 0.5, 0.75, 1].map((f) => (
                    <polygon
                      key={f}
                      points={radarPoints(() => f)}
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  ))}
                  {scores.pillarScores.map((p, i) => {
                    const a = -Math.PI / 2 + (i * 2 * Math.PI) / scores.pillarScores.length;
                    const x2 = 160 + Math.cos(a) * 92;
                    const y2 = 140 + Math.sin(a) * 92;
                    const lx = 160 + Math.cos(a) * 114;
                    const ly = 140 + Math.sin(a) * 114;
                    return (
                      <g key={p.id}>
                        <line x1="160" y1="140" x2={x2} y2={y2} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                        <text
                          x={lx}
                          y={ly}
                          fill="#CBD5E1"
                          fontSize="10.5"
                          fontWeight="700"
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          {isAr ? p.tagAr : p.tagEn}
                        </text>
                      </g>
                    );
                  })}
                  <polygon
                    points={radarPoints((i) => Math.max(0.12, scores.pillarScores[i].pct / 100))}
                    fill="rgba(100,255,218,0.22)"
                    stroke="#64FFDA"
                    strokeWidth="2.2"
                  />
                  {scores.pillarScores.map((p, i) => {
                    const a = -Math.PI / 2 + (i * 2 * Math.PI) / scores.pillarScores.length;
                    const frac = Math.max(0.12, p.pct / 100);
                    return (
                      <circle
                        key={p.id}
                        cx={160 + Math.cos(a) * 92 * frac}
                        cy={140 + Math.sin(a) * 92 * frac}
                        r="4.5"
                        fill="#F9B224"
                        stroke="#0A0C10"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </svg>
              </div>
            </div>

            <h3 className="text-base font-extrabold text-[#F9B224] mb-3">
              {isAr ? 'تفصيل الجاهزية حسب المحاور الخمسة' : '5-Pillar Readiness Breakdown'}
            </h3>
            <div className="grid gap-3 mb-7">
              {scores.pillarScores.map((p) => {
                const col = p.pct < 45 ? '#FF5C5C' : p.pct < 75 ? '#F9B224' : '#64FFDA';
                return (
                  <div key={p.id} className="rounded-xl border border-white/10 bg-[#161D29] px-4 py-3">
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span>{isAr ? p.ar : p.en}</span>
                      <span style={{ color: col }}>{p.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#0A0C10] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${p.pct}%`, backgroundColor: col }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <h3 className="text-base font-extrabold text-[#F9B224] mb-3">
              {isAr ? 'أبرز 3 فجوات مخاطر وخطة الـ 90 يوماً' : 'Top 3 Risk Gaps & 90-Day Remediation Priorities'}
            </h3>
            <div className="grid gap-3 mb-7">
              {scores.rankedGaps.map((g, gIdx) => {
                const borderCol = g.score <= 1 ? 'border-s-[#FF5C5C]' : g.score === 2 ? 'border-s-[#F9B224]' : 'border-s-[#64FFDA]';
                return (
                  <div key={g.idx} className={`rounded-xl border border-white/10 border-s-4 ${borderCol} bg-[#161D29] p-4`}>
                    <div className="text-sm font-extrabold mb-1">
                      #{gIdx + 1} · {isAr ? g.pillar.ar : g.pillar.en} ({Math.round((g.score / 3) * 100)}%)
                    </div>
                    <div className="text-xs text-slate-400 mb-1.5">{isAr ? g.q.ar : g.q.en}</div>
                    <div className="text-sm text-slate-200">{isAr ? g.q.fixAr : g.q.fixEn}</div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#F9B224]/40 bg-gradient-to-br from-[#074F57]/40 to-[#11161F] p-5 print:hidden no-print">
              <div className="text-base font-extrabold mb-1">
                {isAr ? 'الخطوة التالية: احفظ التقرير أو ناقش النتائج' : 'Next Step: Save Your PDF Scorecard or Discuss Findings'}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-4">
                {isAr
                  ? 'يمكنك حفظ البطاقة كملف PDF لعرضها على اللجنة التوجيهية، أو مشاركة ملخص النتيجة مع م. سامح موسى لمراجعة أولويات الـ 90 يوماً.'
                  : 'Print this scorecard as a clean PDF for your Steering Committee, or share your summary with Eng. Sameh Moussa to review 90-day closure priorities.'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F9B224] to-[#E09A12] px-5 py-2.5 text-sm font-extrabold text-[#0A0C10]"
                >
                  <Download className="w-4 h-4" />
                  {isAr ? 'حفظ التقرير PDF / طباعة' : 'Save as PDF / Print'}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#161D29] px-4 py-2.5 text-sm font-bold hover:border-[#64FFDA]/60"
                >
                  {copied ? <Check className="w-4 h-4 text-[#64FFDA]" /> : <Copy className="w-4 h-4" />}
                  {copied ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ ملخص النتيجة' : 'Copy Summary'}
                </button>
                <a
                  href={`mailto:sameh@samehinsights.com?subject=${encodeURIComponent(`KSA AI & EPMO Readiness Diagnostic (${scores.pct}%)`)}&body=${encodeURIComponent(plainSummary)}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#161D29] px-4 py-2.5 text-sm font-bold hover:border-[#64FFDA]/60"
                >
                  <Mail className="w-4 h-4" />
                  {isAr ? 'مناقشة بالإيميل' : 'Discuss via Email'}
                </a>
                <a
                  href="https://www.linkedin.com/in/samehmoussa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#161D29] px-4 py-2.5 text-sm font-bold hover:border-[#64FFDA]/60"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers(new Array(QUESTIONS.length).fill(null));
                    setIdx(0);
                    setView('intro');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#161D29] px-4 py-2.5 text-sm font-bold hover:border-[#F9B224]/60"
                >
                  <RotateCcw className="w-4 h-4" />
                  {isAr ? 'إعادة التقييم' : 'Retake'}
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
