#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="503"
SKILL_SLUG="vn-soan-thong-bao-chi-thi-quy-che"
REPO_URL="https://github.com/vbc-official/vn-soan-thong-bao-chi-thi-quy-che.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Tên Quy chế/Quy định" "Tên đầy đủ của quy chế hoặc thông báo cần ban hành."
  printf '  - %s: %s\n' "Thẩm quyền ký" "Chức danh người ký Quyết định (Giám đốc/Tổng Giám đốc/Chủ tịch)."
  printf '  - %s: %s\n' "Cấu trúc nội dung" "Các chương/điều khoản chính, đối tượng áp dụng và ngày hiệu lực."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Quyết định ban hành + Quy chế/Quy định kèm theo chuẩn NĐ 30/2020"
  printf '%s\n' "2. [ ] Bố cục Điều/Khoản/Điểm thống nhất và sẵn sàng đóng dấu giáp lai"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
