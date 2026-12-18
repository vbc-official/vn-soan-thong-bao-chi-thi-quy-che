---
name: vn-soan-thong-bao-chi-thi-quy-che
description: >-
  Kích hoạt khi: Doanh nghiệp hoặc tổ chức cần ban hành Quy chế công bố trên website TMĐT, Quy chế tài chính, Quy chế bảo mật hoặc Thông báo chính thức. Hướng dẫn soạn thảo cặp văn bản Quy định/Quy chế/Nội quy kèm Quyết định ban hành đúng kỹ thuật trình bày văn bản kèm theo (vị trí ghi 'Ban hành kèm theo Quyết định số...', bố cục Chương/Điều/Khoản/Điểm). Đầu ra: Quyết định ban hành + Quy chế/Quy định kèm theo chuẩn NĐ 30/2020.
---

# Soạn thảo Thông báo, Quy chế, Quy định Ban hành Kèm Quyết định Chuẩn Nghị định 30/2020/NĐ-CP

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Repository:** `vbc-official/vn-soan-thong-bao-chi-thi-quy-che`

## 1. Khi nào kích hoạt
- Doanh nghiệp hoặc tổ chức cần ban hành Quy chế công bố trên website TMĐT, Quy chế tài chính, Quy chế bảo mật hoặc Thông báo chính thức.
- Cần trình bày văn bản ban hành kèm theo đúng Phụ lục I Nghị định 30/2020/NĐ-CP.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Nghị định 30/2020/NĐ-CP về trình bày văn bản có văn bản kèm theo và bố cục Chương, Mục, Điều, Khoản, Điểm.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Tên Quy chế/Quy định** | Tên đầy đủ của quy chế hoặc thông báo cần ban hành. |
| **Thẩm quyền ký** | Chức danh người ký Quyết định (Giám đốc/Tổng Giám đốc/Chủ tịch). |
| **Cấu trúc nội dung** | Các chương/điều khoản chính, đối tượng áp dụng và ngày hiệu lực. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Soạn Quyết định ban hành
  - Trình bày Điều 1 (Ban hành kèm theo Quyết định này...), Điều 2 (Hiệu lực thi hành) và Điều 3 (Trách nhiệm thi hành).
  - Ghi phần Nơi nhận đầy đủ và kết thúc bằng ./.

### Bước 2: Trình bày Quy chế/Quy định ban hành kèm theo
  - Trang đầu của Quy chế: góc trên bên phải (hoặc dưới tên cơ quan) ghi dòng chữ nghiêng căn giữa '(Ban hành kèm theo Quyết định số .../QĐ-... ngày ... tháng ... năm ...)'.
  - Đánh số Chương bằng chữ số La Mã, Điều bằng chữ số Ả Rập (Điều 1., Điều 2.), Khoản bằng 1., 2. và Điểm bằng a), b).

### Bước 3: Kiểm tra thể thức và đóng dấu
  - Đảm bảo A4, lề chuẩn, Times New Roman 13-14 chữ đen, đánh số trang canh giữa lề trên ẩn trang 1.
  - Đóng dấu treo hoặc dấu giáp lai lên trang đầu của Quy chế ban hành kèm theo.

## 5. Công thức & Quy tắc kiểm soát
- Đơn vị cấu trúc chuẩn: Phần -> Chương (La Mã) -> Mục -> Tiểu mục -> Điều (Ả Rập) -> Khoản (1, 2) -> Điểm (a, b).
- Khoảng cách giữa các đoạn văn tối thiểu 6 pt.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Quên dòng '(Ban hành kèm theo Quyết định số...)' trên văn bản phụ lục/quy chế.
- [!] Đánh số thứ tự Điều/Khoản lộn xộn hoặc thiếu Điều khoản hiệu lực.

### Checklist đầu ra bắt buộc
- [ ] Quyết định ban hành + Quy chế/Quy định kèm theo chuẩn NĐ 30/2020
- [ ] Bố cục Điều/Khoản/Điểm thống nhất và sẵn sàng đóng dấu giáp lai
