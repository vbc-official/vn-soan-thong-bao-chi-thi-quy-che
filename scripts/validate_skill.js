#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
