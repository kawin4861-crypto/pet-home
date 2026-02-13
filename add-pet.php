<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<title>เพิ่มสัตว์</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h2>เพิ่มสัตว์</h2>
    <nav>
        <a href="index.html">หน้าแรก</a>
    </nav>
</header>

<div class="container">
<form onsubmit="addPet(event)">
    <input id="petName" placeholder="ชื่อสัตว์" required>
    <textarea id="petDesc" placeholder="คำอธิบาย" required></textarea>
    <input id="petContact" placeholder="ช่องทางติดต่อ" required>

    <input type="file" accept="image/*" onchange="previewImage(this)" required>
    <img id="preview" class="preview">

    <select id="petExpire">
        <option value="3">แสดง 3 วัน</option>
        <option value="7">แสดง 7 วัน</option>
        <option value="14">แสดง 14 วัน</option>
    </select>

    <button>บันทึก</button>
</form>
</div>

<script src="app.js"></script>
</body>
</html>
