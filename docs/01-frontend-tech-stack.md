# Quy tắc Công nghệ Frontend

## 1. Lựa chọn Tech Stack: React + Tailwind CSS

Sự kết hợp giữa **React** và **Tailwind CSS** là một lựa chọn rất tuyệt vời và phổ biến hiện nay cho việc phát triển web hiện đại. 

### Ưu điểm:
- **React**: Cho phép xây dựng các giao diện phức tạp bằng cách chia nhỏ thành các Component độc lập, dễ dàng quản lý state và tái sử dụng code. Rất phù hợp để làm hệ thống tài liệu, giao diện tương tác cao.
- **Tailwind CSS**: Giúp phát triển giao diện (UI) cực kỳ nhanh chóng mà không cần phải chuyển qua lại giữa file HTML/JS và CSS. Nó cung cấp sẵn một hệ thống utility classes nhất quán. Dù quy tắc mặc định của tôi là dùng Vanilla CSS, nhưng vì bạn đã yêu cầu rõ ràng, Tailwind CSS hoàn toàn được chấp thuận và là một công cụ mạnh mẽ.

## 2. Công nghệ cụ thể đã chốt

- **Framework**: **Next.js** (Lý do: Hỗ trợ Server-Side Rendering (SSR) cực tốt, tối ưu mạnh mẽ cho SEO - yếu tố sống còn của một trang tài liệu hỗ trợ).
- **Styling**: **Tailwind CSS v3.4** (Phiên bản ổn định, hỗ trợ hệ thống utility classes đồ sộ, tương thích tốt với hầu hết hệ sinh thái React hiện tại).

## 3. Quy tắc Lập trình UI/UX cốt lõi

Nếu sử dụng React + Tailwind, chúng ta sẽ tuân thủ các quy tắc sau để đảm bảo chất lượng:

- **Thiết kế cao cấp (Premium Design)**: Giao diện phải hiện đại, trực quan và đem lại cảm giác "Wow". Sử dụng màu sắc thương hiệu của Novastars (định nghĩa rõ ràng trong `tailwind.config.js`), hạn chế dùng màu cơ bản nhàm chán.
- **Tính năng động (Dynamic Aesthetics)**: Tích hợp hiệu ứng hover mượt mà, micro-animations và có thể là cả Dark Mode để tăng trải nghiệm người dùng.
- **SEO Best Practices**: Luôn có thẻ tiêu đề rõ ràng (h1, h2...), thẻ meta description và HTML semantic.

