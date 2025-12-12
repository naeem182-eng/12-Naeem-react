1. Create Vite React JavaScript Project
2. Install and configure Tailwind


Thinking Process
ต้องดูก่อนว่าโจทย์คืออะไร สรุปว่าให้ทำ 3 หน้า
็1.Home page,
-มีปุ่ม "User Home View"
-มีปุ่ม "Admin Home View"
-กดปุ่มแล้ว View State จะเปลี่ยนสถานะ
2.User Page,
-มีรายชื่อพนักงาน
-ดึงจาก props ที่ได้ จาก App อีกที
-แล้วต้องไม่ให้แก้ข้อมูลได้ แต่ต้องเป็นข้อมูลเดียวกันกับAdmin
3.Admin Page,
-เพิ่มพนักงานได้
-ลบพนักงานได้
-ดู list ได้เหมือนกับ User
-เพิ่มฟังชั่นให้สามารถแก้ไขข้อมูลได้ด้วยสินะ

วิธีการก็คือ
ดูโปรเจคตัวอย่าง router คุณนิติ
1.ต้องมี4หน้าหลัก เอาใส่ไว้ในโฟลเดอร์ Views แล้วกัน
- Home
- User
- Admin
- Owner
และเพิ่มอีก 2 ไฟล์ ไว้ในโฟลเดอร์ components
- Layout
- Navbar

**ปัญหาคือ ต้องมีแค่ state เดียว จะได้เห็นข้อมูลเดียวกัน ข้อมูล employee ต้องอยู่ที่แม่ ซึ่งก็คือ App.jsx
- Admin ใส่ และส่งข้อมูล บอกให้ App แก้ไข Employee
- User รับข้อมูลจาก App

- Home รับ setview
- User รับ employee, รับ setview
- Admin รับ employee, รับ setview , รับ setemployee โดยการเพิ่ม ชื่อ นามสกุลเข้าไปได้ ทีนี้ก็คือ ใช้ onChange
- ต้องเป็น Array เพราะข้อมูลพนักงานมีโครงสร้าง Key:Value เหมือนกัน
- แล้วในเมื่อเป็น Array ก็ต้องคัดเฉพาะสิ่งที่เราต้องการให้เห็นด้วย filter แล้วนำไปใส่ Array ใหม่ ก็จะกลายเป็นการตัดทิ้งไปโดยปริยาย โดยการ setEmployee([ใส่ผลลัพท์ของArrayที่เรากรองออกไปแล้ว])

App
- เก็บ state พนักงาน
- เก็บ state หน้าปัจจุบันที่เราใส่ไว้ใน views
- ส่งข้อมูลให้หน้าต่าง ๆ ผ่าน props
- คอย render หน้าที่จะเอา ด้วย if return

state พนักงาน
const [employees, setEmploees] = useState([]);

็home
- สร้างปุ่ม เพื่อ เปลี่ยน state ในหน้า Home ที่รับ setView มาจาก App อีกที
- state ที่เอาไว้เลือกหน้า render
const [view, setView] = useState("")

User
วน .map เพื่อแสดงข้อมูล

Admin
รับ setEmployee จาก App และสร้างด้วย push 
ลบ ด้วยการใช้ filter ก่อนสร้างใหม่





