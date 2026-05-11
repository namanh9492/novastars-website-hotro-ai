---
title: Sửa lỗi hết dung lượng lưu trữ – Hỗ trợ Novastars
url: https://hotro.novastars.vn/docs/tai-khoan-microsoft/sua-loi-het-dung-luong-luu-tru/
---

## Quản lý tài khoản (Server.novastars.vn)

1

*   [Tạo tài khoản cho khách](https://hotro.novastars.vn/docs/quan-ly-tai-khoan-server-novastars/tao-tai-khoan-cho-khach/)

## Hỗ trợ kĩ thuật chuyển giao công nghệ

3

*   [Quy trình hỗ trợ kĩ thuật](https://hotro.novastars.vn/docs/ho-tro-ki-thuat-cgcn/quy-trinh-ho-tro-ki-thuat/)
*   [Tài nguyên hỗ trợ kĩ thuật](https://hotro.novastars.vn/docs/ho-tro-ki-thuat-cgcn/tai-nguyen-ho-tro-ki-thuat/)
*   [Các lỗi kĩ thuật thường gặp](#)
    *   [Trình duyệt báo lỗi không chạy được WebGL](https://hotro.novastars.vn/docs/cac-loi-ki-thuat-thuong-gap/trinh-duyet-bao-loi-khong-chay-duoc-webgl/)

## Vận chuyển

2

*   [Vận chuyển đồ](https://hotro.novastars.vn/docs/van-chuyen/van-chuyen-do/)
*   [Giấy biên nhận vận chuyển – Xe tải Thành Hưng](https://hotro.novastars.vn/docs/van-chuyen/viet-giay-bien-nhan-van-chuyen/)

## Máy văn phòng

4

*   [Máy in đen trắng Canon LBP 223dw](https://hotro.novastars.vn/docs/may-van-phong/may-in-den-trang-canon-lbp223dw/)
*   [Máy in đen trắng Canon LBP 211/212](https://hotro.novastars.vn/docs/may-van-phong/may-in-den-trang-canon-lbp-211-212/)
*   [Phần mềm xem camera](https://hotro.novastars.vn/docs/may-van-phong/phan-mem-xem-camera/)
*   [Phần mềm máy chấm công](https://hotro.novastars.vn/docs/may-van-phong/phan-mem-may-cham-cong/)

## Tài khoản Microsoft

5

*   [Tạo tài khoản Outlook (Microsoft) cho nhân viên mới](https://hotro.novastars.vn/docs/tai-khoan-microsoft/tao-tai-khoan-outlook-microsoft-cho-nhan-vien-moi/)
*   [Thêm tài khoản vào nhóm công ty](https://hotro.novastars.vn/docs/tai-khoan-microsoft/them-tai-khoan-vao-nhom-cong-ty/)
*   [Cấp lại mật khẩu](https://hotro.novastars.vn/docs/tai-khoan-microsoft/cap-lai-mat-khau/)
*   [Khóa tài khoản](https://hotro.novastars.vn/docs/tai-khoan-microsoft/khoa-tai-khoan/)
*   [Sửa lỗi hết dung lượng lưu trữ](https://hotro.novastars.vn/docs/tai-khoan-microsoft/sua-loi-het-dung-luong-luu-tru/)

[](#)

View Categories

# Sửa lỗi hết dung lượng lưu trữ

### Thông tin lỗi [#](#0-toc-title)

Một số máy/tài khoản báo lỗi hết dung lượng lưu trữ Onedrive.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-16.png)

Lỗi này xảy ra do các lí do:

*   Người dùng lưu quá nhiều.
*   Hệ thống Onedrive lưu nhiều phiên bản (Versions) của từng dữ liệu để hỗ trợ khôi phục dữ liệu khi bị lỗi.

Thường các dữ liệu được lưu đều quan trọng nên rất khó cho việc lọc dữ liệu khi người dùng lưu quá nhiều, vậy nên sẽ ưu tiên lọc hệ thống lưu các phiên bản trước.

### Cách 1: Sử dụng quyền Admin/hệ thống PowerShell [#](#1-toc-title)

Đang nghiên cứu … Nếu làm được thì xóa nguyên 1 tài khoản, hoặc nhiều thư mục cùng lúc sẽ rất tiện!

### Cách 2: Xóa thủ công [#](#2-toc-title)

Truy cập vào Onedrive của tài khoản đó trên trình duyệt web.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-19-1024x506.png)

Ở góc dưới bên trái màn hình, mục Storage, ấn vào số GB màu xanh gạch chân.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-20.png)

Nếu truy cập mục Storage bị báo lỗi thì dùng link này: [https://novastars-my.sharepoint.com/largestfiles?referringClient=RLDAS](https://novastars-my.sharepoint.com/largestfiles?referringClient=RLDAS)

Màn hình sẽ hiển thị các file theo thứ tự dung lượng nhỏ dần.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-43-1024x640.png)

Ngoại trừ file trên cùng, tích vào ô tròn ở từng file còn lại, ấn vào dấu …, chọn Version History.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-22.png)

Bảng sẽ hiển thị các phiên bản được lưu lại của file đó, để lại file có số Version lớn nhất (ở trong hình minh họa là file version 3.0), các file còn lại thì lần lượt ấn vào dấu … rồi chọn Delete.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-23.png)

Sau khi xóa hết các phiên bản thừa, vào mục Recycle Bin ở cột bên trái, sau đó chọn Empty recycle bin để xóa thùng rác.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-21-1024x509.jpg)

###### Lưu ý: [#](#3-toc-title)

*   Vì số lượng file rất nhiều, với phương án xóa thủ công thì ưu tiên xử lí những file có dung lượng lớn (>100MB).
*   Khi đã xóa hết phiên bản của file có dung lượng lớn mà vẫn không ổn thì mới xóa tiếp các file dung lượng nhỏ.

### Xử lí lỗi sau khi dọn Onedrive [#](#4-toc-title)

Một số trường hợp vẫn hiện lỗi sau khi dọn ổ Onedrive.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-22-1024x790.jpg)

Mở thư mục Onedrive trên máy thì sẽ thấy một số file báo dấu X màu đỏ.

![](https://hotro.novastars.vn/wp-content/uploads/2024/11/image-21-1024x575.png)

Chuyển các file báo lỗi ra khỏi Onedrive.

*   Lưu ý là file chứ không chuyển cả thư mục, do trong thư mục nhiều file và không phải cái nào cũng lỗi.
*   Nháy chuột phải vào file lỗi, chọn Cut chứ không phải Copy, sau đó Paste ở bên ngoài Onedrive (có thể là ổ C, màn hình…).

Sau khi chuyển hết các file lỗi, tắt hẳn Onedrive trên máy, sau đó mở lại Onedrive.

Onedrive mở mới sẽ hết bị lỗi, chuyển các file lỗi vào lại đúng vị trí cũ trên Onedrive.

Đợi Onedrive đồng bộ lại các file đó là xong.

Updated on November 18, 2024

Mục lục

*   [Thông tin lỗi](#0-toc-title)
*   [Cách 1: Sử dụng quyền Admin/hệ thống PowerShell](#1-toc-title)
*   [Cách 2: Xóa thủ công](#2-toc-title)
    *   [Lưu ý:](#3-toc-title)
*   [Xử lí lỗi sau khi dọn Onedrive](#4-toc-title)

* * *

Hỗ trợ Novastars is proudly powered by [WordPress](https://wordpress.org/)

Scroll to Top