# 📘 คู่มือตั้งค่า Notion CMS สำหรับ ISARA INTER BROKER

ทำตาม 5 ขั้นตอนนี้ ใช้เวลาประมาณ **15 นาที** ก็เสร็จครับ

---

## ขั้นตอนที่ 1 — สร้าง Integration (รับ Token)

1. ไปที่ 👉 https://www.notion.so/my-integrations
2. กด **"+ New integration"**
3. ตั้งชื่อ เช่น `ISARA Blog`
4. เลือก Workspace ที่ใช้งาน
5. กด **Submit**
6. คัดลอก **"Internal Integration Token"**  
   (ขึ้นต้นด้วย `secret_...`)

> 🔒 เก็บ Token นี้ไว้เป็นความลับ อย่าแชร์ให้ใคร

---

## ขั้นตอนที่ 2 — สร้าง Database ใน Notion

1. เปิด Notion → สร้าง Page ใหม่
2. พิมพ์ `/database` → เลือก **"Database - Full page"**
3. ตั้งชื่อ Database เช่น `ISARA Blog Posts`
4. เพิ่ม Property ตามนี้ (ชื่อต้องตรงทุกตัวอักษร):

| ชื่อ Property | ประเภท | หมายเหตุ |
|---|---|---|
| `หัวข้อ` | Title | (มีอยู่แล้ว ไม่ต้องสร้าง) |
| `สรุป` | Text | สรุปสั้น 1-2 บรรทัด |
| `หมวดหมู่` | Select | ดูค่าที่ใช้ได้ด้านล่าง |
| `วันที่` | Date | วันที่เผยแพร่ |
| `สถานะ` | Select | ใช้ควบคุมว่าจะแสดงบนเว็บหรือยัง |

### ค่า "หมวดหมู่" ที่ใช้ได้
- `tip` — ความรู้เรื่องประกัน
- `news` — ข่าวสารบริษัท
- `promo` — โปรโมชั่น / ดีล

### ค่า "สถานะ" ที่ใช้ได้
- `เผยแพร่` — แสดงบนเว็บ ✅
- `ร่าง` — ซ่อนไว้ ไม่แสดง 🔒

---

## ขั้นตอนที่ 3 — คัดลอก Database ID

1. เปิด Database ใน Notion
2. ดูที่ URL ในเบราว์เซอร์:
   ```
   https://www.notion.so/YOUR_WORKSPACE/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx?v=...
   ```
3. คัดลอกส่วน ID (32 ตัวอักษรหลัง workspace ก่อน `?v=`)  
   ตัวอย่าง: `a1b2c3d4e5f6789012345678abcdef01`

---

## ขั้นตอนที่ 4 — เชื่อม Integration เข้า Database

1. เปิด Database ใน Notion
2. กดปุ่ม **"..."** (มุมขวาบน)
3. เลือก **"Add connections"**
4. ค้นหา `ISARA Blog` → กด **Confirm**

> ⚠️ ถ้าข้ามขั้นตอนนี้ API จะ error "object_not_found"

---

## ขั้นตอนที่ 5 — ใส่ค่าในไฟล์ blog.html

เปิดไฟล์ `blog.html` ด้วย VS Code หรือ Notepad  
ค้นหาบรรทัดนี้:

```javascript
var NOTION_TOKEN   = 'YOUR_NOTION_INTEGRATION_TOKEN';
var DATABASE_ID    = 'YOUR_NOTION_DATABASE_ID';
```

แก้เป็น Token และ ID จริงของคุณ เช่น:

```javascript
var NOTION_TOKEN   = 'secret_abc123...';
var DATABASE_ID    = 'a1b2c3d4e5f6789012345678abcdef01';
```

บันทึกไฟล์ แล้ว deploy ขึ้น Netlify ใหม่ได้เลย ✅

---

## วิธีเพิ่มบทความใหม่ (สำหรับพนักงาน)

1. เปิด Notion → เข้าไปที่ Database `ISARA Blog Posts`
2. กด **"+ New"** เพื่อเพิ่มบทความใหม่
3. กรอกข้อมูล:
   - **หัวข้อ** — ชื่อบทความ
   - **สรุป** — สรุปสั้น 1-2 ประโยค
   - **หมวดหมู่** — tip / news / promo
   - **วันที่** — วันที่จะเผยแพร่
4. พิมพ์เนื้อหาบทความในตัว Page ได้เลย (รองรับ heading, bullet, รูป, bold)
5. เมื่อพร้อมเผยแพร่ → เปลี่ยน **สถานะ** เป็น `เผยแพร่`
6. บทความจะขึ้นบนเว็บทันที 🎉

---

## หมายเหตุเพิ่มเติม

### รูปปกบทความ
- เพิ่มรูปปกได้โดยกด **"Add cover"** ที่ด้านบนของ Page ใน Notion
- เว็บจะดึงรูปนั้นมาแสดงใน card อัตโนมัติ

### Notion รองรับ block ประเภทนี้
✅ Heading 1, 2, 3  
✅ Paragraph (ข้อความทั่วไป)  
✅ Bulleted list  
✅ Numbered list  
✅ Quote (blockquote)  
✅ Image  
✅ Divider (เส้นคั่น)  
✅ Bold, Italic, Code inline  

### CORS Issue (ถ้าเจอ)
ถ้ารัน blog.html บนเครื่องตัวเองแล้ว error CORS ให้ deploy บน Netlify ก่อน  
หรือใช้ Netlify Function เป็น proxy — แจ้งผมได้ครับ จะช่วยตั้งค่าให้

---

## ติดปัญหา?

บอกผม (Claude) ได้เลยครับ พร้อมช่วยแก้ทุกขั้นตอน 🛡️
