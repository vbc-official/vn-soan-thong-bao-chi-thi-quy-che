#!/usr/bin/env python3
"""Python runner and input validator for vn-soan-thong-bao-chi-thi-quy-che."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
