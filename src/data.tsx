import { LucideIcon, Shield, Cloud, FileText, Activity, Layers, Lock, CheckCircle } from 'lucide-react';
import React from 'react';

export interface Section {
  id: string;
  title: string;
  shortDescription: string;
  summary: string;
  icon: LucideIcon;
  content: React.ReactNode;
}

export const SECTIONS: Section[] = [
  {
    id: 'vision',
    title: 'חזון והקשר עסקי',
    shortDescription: 'איזון בין סקלביליות ענן לעמידה ברגולציה',
    summary: 'הפרויקט מבוצע ע"י חברת am consulting בעבור חברת פוקוס. הוא דורש איזון בין סקלביליות ענן מודרנית לבין עמידה קפדנית בחוק הגנת הפרטיות וברגולציה, תוך שימוש באזור AWS ישראל להשגת מגורי נתונים.',
    icon: Activity,
    content: (
      <div className="space-y-4">
        <p>
          הפרויקט מבוצע ע"י <strong>חברת am consulting</strong> בעבור <strong>חברת פוקוס בית לתכנון וניהול הון</strong>.
        </p>
        <p>
          אוטומציה של תהליך מסמך הנמקה והפקת הצעת ערך ללקוח בישראל דורשת איזון בין סקלביליות ענן מודרנית לבין עמידה קפדנית ב<strong>חוק הגנת הפרטיות</strong> וברגולציה של <strong>רשות שוק ההון, ביטוח וחיסכון (רשות ״הביטוח״)</strong>.
        </p>
        <p>
          עם השקת <strong>אזור AWS ישראל (תל אביב)</strong> — ניתן להשיג מגורי נתונים (Data Residency) בישראל תוך שימוש בכלי אוטומציה בקנה מידה גלובלי.
        </p>
      </div>
    ),
  },
  {
    id: 'regulatory',
    title: 'הקשר רגולטורי וניהול סיכונים',
    shortDescription: 'גישת "זחל, הליכה, ריצה" לניהול סיכונים',
    summary: 'המעבר לאוטומציה חייב להתנהל בגישת "זחל, הליכה, ריצה" כדי לשלוט בסיכון. שלושת עמודי הרגולציה — מגורי נתונים, אבטחת מידע, ומודל האחריות המשותפת — מעצבים את הפתרון כולו.',
    icon: Shield,
    content: (
      <div className="space-y-4">
        <p>
          המעבר מתהליכים ידניים להעברת קבצים למערכת אוטומטית ומוכנה scale חייב להתנהל בגישת <strong>"זחל, הליכה, ריצה"</strong> (Crawl, Walk, Run) כדי לשלוט בסיכון הרגולטורי והתפעולי.
        </p>
        <p>
          שלושת עמודי הרגולציה המפורטים להלן — מגורי נתונים, תקנות אבטחת מידע (2017), ומודל האחריות המשותפת — מעצבים את עיצוב הפתרון.
        </p>
      </div>
    ),
  },
  {
    id: 'roadmap',
    title: 'מפת דרכים טכנולוגית',
    shortDescription: 'שלבים ליישום: יסוד, כניסה דיגיטלית, אוטומציה ואינטליגנציה',
    summary: 'תהליך היישום מחולק לארבעה שלבים מרכזיים: החל מיצירת יסודות מאובטחים (Landing Zone), דרך כניסה דיגיטלית וקליטת מסמכים, המשך באוטומציה של תהליכים, ולבסוף שילוב אינטליגנציה מלאכותית לקבלת החלטות.',
    icon: Layers,
    content: (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">שלב</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">מיקוד</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">תוצאה מרכזית</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap font-medium">שלב 1: יסוד</td>
              <td className="px-6 py-4">Landing Zone ו־Compliance</td>
              <td className="px-6 py-4">סביבת AWS מאובטחת רב־חשבונית עם Guardrails אוטומטיים.</td>
            </tr>
            <tr>
              <td className="px-6 py-4 whitespace-nowrap font-medium">שלב 2: כניסה דיגיטלית</td>
              <td className="px-6 py-4">Frontend וקבלה</td>
              <td className="px-6 py-4">שאלון אוטומטי וקליטת מסמכים (OCR).</td>
            </tr>
            <tr>
              <td className="px-6 py-4 whitespace-nowrap font-medium">שלב 3: אוטומציה</td>
              <td className="px-6 py-4">אורקסטרציה של תהליכים</td>
              <td className="px-6 py-4">החלפת "העברת קבצים" ידנית ב־workflows מונחי אירועים (Event-Driven).</td>
            </tr>
            <tr>
              <td className="px-6 py-4 whitespace-nowrap font-medium">שלב 4: אינטליגנציה</td>
              <td className="px-6 py-4">Underwriting והונאה</td>
              <td className="px-6 py-4">תמיכת החלטות מבוססת AI לסוכן (Straight-Through Processing).</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'architecture',
    title: 'ארכיטקטורת הפתרון',
    shortDescription: 'ארכיטקטורה מונחית אירועים (EDA) מבוססת AWS',
    summary: 'המעבר לארכיטקטורה מונחית אירועים (EDA) מאפשר עיבוד מסמכים חכם (IDP) באמצעות שירותי AWS מתקדמים, אורקסטרציה אוטומטית של תהליכי עבודה, ושמירה קפדנית על פרטיות הנתונים באזור ישראל.',
    icon: Cloud,
    content: (
      <div className="space-y-6">
        <p>
          כדי להחליף את ה"תהליך המסודר" שמתבצע כיום ידנית — יש לעבור ל<strong>ארכיטקטורה מונחית אירועים (Event-Driven Architecture, EDA)</strong>.
        </p>
        
        <div>
          <h4 className="font-bold text-lg mb-2">א. קבלה ועיבוד מסמכים (IDP)</h4>
          <p className="mb-2">במקום שהצוות האחורי יזיז קבצים — משתמשים ב<strong>עיבוד מסמכים חכם (Intelligent Document Processing, IDP)</strong>.</p>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li><strong>AWS Amplify:</strong> אירוח השאלון מול הלקוח.</li>
            <li><strong>Amazon Textract:</strong> חילוץ אוטומטי של נתונים מתעודות זהות, רשומות רפואיות או תלושי משכורת.</li>
            <li><strong>Amazon Comprehend Medical:</strong> לביטוח פנסיה/בריאות — חילוץ ישויות רפואיות תוך סימון PII (מידע מזהה אישית) בהתאם לדרישות.</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-2">ב. אורקסטרציה ("מנוע המשרד האחורי")</h4>
          <p>החלפת מסירת עבודה ידנית ב<strong>AWS Step Functions</strong>. השירות מתפקד כמתאם workflow: כאשר התהליך דורש חתימת סוכן אנושי — הוא נעצר ומתחדש רק כשהאירוע (אישור) מתבצע.</p>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-2">ג. שכבת נתונים ופרטיות</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li><strong>Amazon S3 (אזור תל אביב):</strong> כל קבצי הלקוח נשארים באזור המקומי לצורך עמידה במגורי נתונים.</li>
            <li><strong>AWS KMS:</strong> הצפנה חובה ל"נתונים רגישים" כהגדרתם בחוק הישראלי (תיקון 13).</li>
            <li><strong>Amazon DynamoDB:</strong> לניהול state בזמן אמת של בקשת הביטוח.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'techstack',
    title: 'סיכום הסטק הטכנולוגי',
    shortDescription: 'React, AWS, Serverless, AI',
    summary: 'הפתרון משלב כלי Frontend מודרניים כמו React ו-Tailwind עם שירותי Backend חזקים של AWS (Serverless). הארכיטקטורה מבטיחה גמישות, אבטחה, ויכולת גדילה ללא תלות בספק יחיד בשכבת הממשק.',
    icon: FileText,
    content: (
      <div className="space-y-4">
        <p>
          הסטק משלב כלי front-end עדכניים עם שירותי backend ואבטחה של AWS — ללא נעילת ספק בשכבת הממשק. כל הנתונים והעיבוד העיקריים נשארים ב<strong>il-central-1</strong>.
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">שכבה</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">טכנולוגיות מומלצות</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium">Frontend</td>
                <td className="px-6 py-4">React 18+, TypeScript, Vite, Tailwind CSS, TanStack Query, React Hook Form, Zod. אירוח: AWS Amplify.</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium">API / אינטגרציה</td>
                <td className="px-6 py-4">Amazon API Gateway, AWS AppSync (GraphQL).</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium">לוגיקה / Compute</td>
                <td className="px-6 py-4">AWS Lambda (Serverless), AWS Step Functions (Workflow).</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium">אינטליגנציה</td>
                <td className="px-6 py-4">Amazon Bedrock (GenAI), Amazon Textract.</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium">אבטחה / Compliance</td>
                <td className="px-6 py-4">AWS CloudTrail, AWS Config, AWS WAF, AWS Artifact.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 'compliance',
    title: 'התאמה לרגולציה הישראלית',
    shortDescription: 'מגורי נתונים, אבטחת מידע וניהול סיכונים',
    summary: 'הפתרון תוכנן לעמוד בדרישות הרגולציה המחמירות ביותר: הבטחת ריבונות נתונים בישראל, יישום בקרות אבטחה מתקדמות והצפנה, וניהול סיכוני סייבר בהתאם להנחיות רשות הביטוח.',
    icon: Lock,
    content: (
      <div className="space-y-4">
        <p>הפתרון חייב לענות על שלושת עמודי הרגולציה העיקריים:</p>
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-1">I. מגורי נתונים וריבונות</h4>
          <p className="text-blue-800 text-sm">
            שימוש באזור <strong>il-central-1</strong> (תל אביב) מבטיח שמאגרי הנתונים הראשיים והגיבויים יישארו בתחום השיפוט.
          </p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-1">II. תקנות אבטחת מידע (2017)</h4>
          <ul className="list-disc list-inside text-blue-800 text-sm">
            <li><strong>בקרת גישה:</strong> שימוש ב־IAM עם MFA.</li>
            <li><strong>רישום (Logging):</strong> AWS CloudTrail מופעל, לוגים ל-24 חודשים.</li>
            <li><strong>הצפנה:</strong> נתונים מוצפנים במנוחה ובתעבורה.</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-1">III. מודל האחריות המשותפת</h4>
          <p className="text-blue-800 text-sm mb-2">
            הרגולטור דורש מ"גופים מוסדיים" לנהל סיכון צד שלישי. אנו מיישמים את <strong>מודל האחריות המשותפת של AWS</strong> בהערכת הסיכונים:
          </p>
          <ul className="list-disc list-inside text-blue-800 text-sm space-y-1">
            <li><strong>AWS (אבטחה של הענן):</strong> אחראית על התשתיות הפיזיות, הרשת והחומרה.</li>
            <li><strong>הלקוח (אבטחה בתוך הענן):</strong> אחראי על הצפנת המידע, ניהול הרשאות (IAM), הגדרת חומות אש (WAF) וניהול מערכות ההפעלה.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'nextsteps',
    title: 'צעדים הבאים ליישום',
    shortDescription: 'תיאום פגישת התנעה ואיסוף דרישות',
    summary: 'הצעד הבא הוא תיאום פגישת התנעה ואיסוף דרישות, אשר בסיומו יופק מסמך דרישות עסקיות (BRD) להמשך הפרויקט.',
    icon: CheckCircle,
    content: (
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-sm">1</div>
          <div>
            <strong>תיאום פגישת התנעה ואיסוף דרישות:</strong> ביצוע פגישה ראשונית לתיאום ציפיות, הגדרת מטרות ואיסוף דרישות טכניות ועסקיות מפורטות מכלל בעלי העניין.
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-100 mr-9">
          <h4 className="font-bold text-green-900 mb-1">תוצר (Outcome)</h4>
          <p className="text-green-800 text-sm">
            הפקת <strong>מסמך דרישות עסקיות (BRD)</strong> מקיף, המהווה את הבסיס לתכנון ופיתוח הפתרון.
          </p>
        </div>
      </div>
    ),
  },
];
