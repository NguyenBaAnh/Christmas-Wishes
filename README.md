# Noël Étoilé — Christmas Wishes v2.0

Website thiệp Giáng sinh tương tác tiếng Việt, cây thông hạt ánh sáng 3D, tuyết rơi, pháo hoa, nhạc chuông tổng hợp, lời chúc và ảnh tùy chọn. Khi mở link người nhận, hộp quà 3D xuất hiện trước; nhấn mở để bật nắp và dần hiện cây thông, ảnh cùng lời chúc. Thiệp đã tạo ở bản trước vẫn dùng được.

Website đang chạy: https://noel-etoile-wishes.nitia-gpt-pr-6208.chatgpt.site/

## 1. Chạy thử trên máy tính Windows

Cài Node.js LTS (>=20) và Git, giải nén ZIP thành thư mục Christmas-Wishes. Mở thư mục có package.json trong VS Code, mở Terminal (PowerShell hoặc Git Bash).

```powershell
node -v
git --version
npm run dev
```

Mở http://localhost:8787. Nhập tên, lời chúc, ảnh tùy chọn, tạo thiệp và mở link. Dữ liệu local lưu tại .local-data (đã được Git bỏ qua). Link localhost chỉ mở được từ máy bạn; muốn gửi người khác, dùng web online đã triển khai hoặc tự deploy ở mục 3.

Nếu PowerShell báo npm.ps1 bị chặn, thử `npm.cmd run dev` hoặc dùng Git Bash. Không cần package bên thứ ba cho chạy local. Nhấn Ctrl+C để dừng.

Kiểm thử:
```powershell
npm run test
```

## 2. Push vào GitHub

Repository đã tạo: https://github.com/NguyenBaAnh/Christmas-Wishes (dùng tài khoản NguyenBaAnh có quyền ghi).

Chạy trong thư mục chứa package.json (không chạy trong thư mục cha):
```powershell
git init -b main
git add .
git commit -m "Add Christmas Wishes v2 with 3D gift reveal"
git remote add origin https://github.com/NguyenBaAnh/Christmas-Wishes.git
git push -u origin main
```

Nếu Git hỏi tên/email, nhập đúng thông tin GitHub:
```powershell
git config user.name "NguyenBaAnh"
git config user.email "email GitHub cua ban"
git commit -m "Add Christmas Wishes v2 with 3D gift reveal"
git push -u origin main
```

Nếu 'origin already exists': chạy `git remote -v`, sau đó `git remote set-url origin https://github.com/NguyenBaAnh/Christmas-Wishes.git`.
Nếu bị 403, đăng nhập Git Credential Manager bằng NguyenBaAnh. Nếu repo không còn trống hoặc push bị từ chối non-fast-forward, không force-push: clone repo, chép source vào checkout, commit và push.
Sau khi push, mở repo, chọn nhánh main (hoặc chỉnh default branch trong Settings nếu cần).

## 3. Tự tạo website online trên Cloudflare Workers (độc lập với website đã có)

Website đã được triển khai tại địa chỉ đầu tài liệu; chỉ cần dùng link đó để tạo thiệp ngay. Nếu muốn tự sở hữu một bản độc lập trên Cloudflare, tạo tài khoản Cloudflare, bật R2 Storage (có thể yêu cầu thiết lập thanh toán; kiểm tra giá và hạn mức trước). Dữ liệu thiệp ở bản host cũ không tự chuyển sang bucket mới.

Mở PowerShell ở thư mục chứa package.json:
```powershell
npm run build
npx wrangler login
npx wrangler r2 bucket create christmas-wishes-cards
npx wrangler deploy
```

Nếu đã có bucket tên đó thì dùng lại (hoặc đổi bucket_name trong wrangler.toml và tạo đúng tên mới). Wrangler sẽ tạo Worker và in ra URL workers.dev. Có thể cần đặt Workers subdomain trong dashboard lần đầu. Thử tạo thiệp và mở link trên một thiết bị khác. Đừng chia sẻ link localhost.

GitHub Pages chỉ lưu và phục vụ file tĩnh, không chạy API lưu ảnh. Vì thế dùng GitHub làm nơi giữ source, và Cloudflare Workers + R2 làm hosting thực tế. Không cần bật GitHub Pages. Khi thay đổi mã, chạy npm run build, git add/commit/push, và npx wrangler deploy.

Tài liệu chính thức:
- https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github
- https://developers.cloudflare.com/workers/tutorials/upload-assets-with-r2/
- https://developers.cloudflare.com/workers/wrangler/commands/r2/

## 4. Mã nguồn

- `public/index.html`: HTML, CSS, Canvas, JS; giao diện và hộp quà 3D.
- `worker/api.js`: API Cloudflare Worker lưu thiệp JSON trong R2.
- `worker/index.js`: bundle Worker đã nhúng HTML.
- `scripts/embed.mjs`: đóng gói Worker (chạy khi sửa HTML/API).
- `scripts/dev.mjs`: local server với dữ liệu lưu riêng.
- `scripts/test.mjs`: test tự động.
- `wrangler.toml`: cấu hình triển khai riêng trên Cloudflare.
- `scripts/build.sh`, `scripts/validate-artifact.mjs`: helper build cho Sites, không bắt buộc với Wrangler.

## 5. Quyền riêng tư

Mỗi thiệp có UUID ngẫu nhiên và URL ?card=<id>. Ai có link đều xem được tên, lời chúc, ảnh. Không có đăng nhập, danh sách công khai hoặc chức năng thu hồi/xóa thiệp trong giao diện. Chỉ chia sẻ ảnh có quyền sử dụng. Dữ liệu cá nhân và bucket không nằm trong ZIP hay GitHub.
