import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "503",
  "slug": "vn-soan-thong-bao-chi-thi-quy-che",
  "title": "Soạn thảo Thông báo, Quy chế, Quy định Ban hành Kèm Quyết định Chuẩn Nghị định 30/2020/NĐ-CP",
  "description": "Hướng dẫn soạn thảo cặp văn bản Quy định/Quy chế/Nội quy kèm Quyết định ban hành đúng kỹ thuật trình bày văn bản kèm theo (vị trí ghi 'Ban hành kèm theo Quyết định số...', bố cục Chương/Điều/Khoản/Điểm).",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Tên Quy chế/Quy định",
      "detail": "Tên đầy đủ của quy chế hoặc thông báo cần ban hành."
    },
    {
      "field": "Thẩm quyền ký",
      "detail": "Chức danh người ký Quyết định (Giám đốc/Tổng Giám đốc/Chủ tịch)."
    },
    {
      "field": "Cấu trúc nội dung",
      "detail": "Các chương/điều khoản chính, đối tượng áp dụng và ngày hiệu lực."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Soạn Quyết định ban hành",
      "actions": [
        "Trình bày Điều 1 (Ban hành kèm theo Quyết định này...), Điều 2 (Hiệu lực thi hành) và Điều 3 (Trách nhiệm thi hành).",
        "Ghi phần Nơi nhận đầy đủ và kết thúc bằng ./."
      ]
    },
    {
      "stepTitle": "Trình bày Quy chế/Quy định ban hành kèm theo",
      "actions": [
        "Trang đầu của Quy chế: góc trên bên phải (hoặc dưới tên cơ quan) ghi dòng chữ nghiêng căn giữa '(Ban hành kèm theo Quyết định số .../QĐ-... ngày ... tháng ... năm ...)'.",
        "Đánh số Chương bằng chữ số La Mã, Điều bằng chữ số Ả Rập (Điều 1., Điều 2.), Khoản bằng 1., 2. và Điểm bằng a), b)."
      ]
    },
    {
      "stepTitle": "Kiểm tra thể thức và đóng dấu",
      "actions": [
        "Đảm bảo A4, lề chuẩn, Times New Roman 13-14 chữ đen, đánh số trang canh giữa lề trên ẩn trang 1.",
        "Đóng dấu treo hoặc dấu giáp lai lên trang đầu của Quy chế ban hành kèm theo."
      ]
    }
  ],
  "rules": [
    "Đơn vị cấu trúc chuẩn: Phần -> Chương (La Mã) -> Mục -> Tiểu mục -> Điều (Ả Rập) -> Khoản (1, 2) -> Điểm (a, b).",
    "Khoảng cách giữa các đoạn văn tối thiểu 6 pt."
  ],
  "pitfalls": [
    "Quên dòng '(Ban hành kèm theo Quyết định số...)' trên văn bản phụ lục/quy chế.",
    "Đánh số thứ tự Điều/Khoản lộn xộn hoặc thiếu Điều khoản hiệu lực."
  ],
  "checklist": [
    "Quyết định ban hành + Quy chế/Quy định kèm theo chuẩn NĐ 30/2020",
    "Bố cục Điều/Khoản/Điểm thống nhất và sẵn sàng đóng dấu giáp lai"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
