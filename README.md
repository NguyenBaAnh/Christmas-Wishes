# Noël Étoilé — Christmas Wishes v2.1.1 D1

Phiên bản bỏ hoàn toàn Cloudflare R2. HTML, hộp quà 3D, hiệu ứng tuyết, cây thông, pháo hoa, ảnh và thiệp riêng giữ nguyên. D1 lưu mỗi thiệp theo UUID, tên, lời chúc và ảnh JPEG đã nén base64 (tối đa 350.000 ký tự). Không cần kích hoạt R2.

## Chạy trên máy
Node.js 20+; mở CMD ở thư mục chứa package.json:
```cmd
npm run dev
```
Truy cập http://localhost:8787. Dữ liệu chạy local lưu trong .local-data, không đưa lên GitHub.
```cmd
npm test
```

## Deploy online bằng Cloudflare D1

1. Dùng CMD tại thư mục chứa package.json. Chạy:
```cmd
npx wrangler login
npx wrangler d1 create christmas-wishes-db
```
Nếu CLI hỏi thêm cấu hình binding, kiểm tra tên binding là DB. Nếu DB đã tồn tại, chạy `npx wrangler d1 list` để lấy ID DB tương ứng.

2. Lấy database_id UUID thật từ output, sửa dòng database_id trong wrangler.toml bằng ID đó. Hoặc chạy `node scripts/configure-d1.mjs ID_THAT_CUA_BAN` (thay ID_THAT_CUA_BAN bằng UUID).
Kiểm tra wrangler.toml: binding = "DB", database_name = "christmas-wishes-db".

3. Tạo bảng và deploy:
```cmd
npx wrangler d1 migrations apply christmas-wishes-db --remote
npm run build
npx wrangler deploy
```
Nếu CLI yêu cầu xác nhận migration, nhập y. Lấy URL workers.dev từ output deploy. Mở link, tạo thiệp rồi mở thử link thiệp ở tab khác. Link localhost không chia sẻ online được.

Đây là bản deploy độc lập, các thiệp trên website host trước không tự chuyển vào D1. D1 có hạn mức Free, hãy kiểm tra dashboard tài khoản trước khi sử dụng. Bất kỳ ai có link đều có thể xem thiệp; không chia sẻ ảnh nhạy cảm.

## Push GitHub
Để cập nhật repo hiện có: clone repo về một thư mục mới nếu chưa có checkout, copy đè source ZIP vào đó (không chép đè .git), sau đó chạy:
```cmd
git add .
git commit -m "Switch Christmas Wishes storage to D1"
git push
```
Nếu repo chưa có commit, dùng:
```cmd
git init -b main
git add .
git commit -m "Add Christmas Wishes v2.1.1 D1"
git remote add origin https://github.com/NguyenBaAnh/Christmas-Wishes.git
git push -u origin main
```
GitHub Pages không chạy API, dùng Worker để host.

Tài liệu chính thức:
- https://developers.cloudflare.com/d1/get-started/
- https://developers.cloudflare.com/d1/reference/migrations/
- https://developers.cloudflare.com/d1/platform/limits/

## Font tiếng Việt
Font Noto Serif được nhúng trong HTML (không cần cài font); hỗ trợ dấu tiếng Việt, bỏ letter-spacing âm trên tiêu đề. Xem FONT-LICENSE.txt.
