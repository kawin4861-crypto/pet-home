let imageBase64 = "";

/* อ่านข้อมูลสัตว์ + ลบที่หมดอายุ */
function getPets() {
    let pets = JSON.parse(localStorage.getItem("pets")) || [];
    const now = Date.now();
    pets = pets.filter(p => p.expire > now);
    localStorage.setItem("pets", JSON.stringify(pets));
    return pets;
}

/* ===== หน้า index ===== */
function loadPets() {
    const list = document.getElementById("petList");
    if (!list) return;

    const pets = getPets();
    list.innerHTML = "";

    pets.forEach(pet => {
        list.innerHTML += `
        <div class="pet-card">
            <img src="${pet.image}">
            <div class="content">
                <h3>${pet.name}</h3>
                <p>${pet.desc}</p>
                <p><b>ติดต่อ:</b> ${pet.contact}</p>
            </div>
        </div>`;
    });
}

/* ===== preview รูป ===== */
function previewImage(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
        imageBase64 = reader.result;
        const img = document.getElementById("preview");
        img.src = imageBase64;
        img.style.display = "block";
    };
    reader.readAsDataURL(file);
}

/* ===== เพิ่มสัตว์ ===== */
function addPet(e) {
    e.preventDefault();

    if (!imageBase64) {
        alert("กรุณาเลือกรูปภาพ");
        return;
    }

    const pet = {
        name: petName.value,
        desc: petDesc.value,
        contact: petContact.value,
        image: imageBase64,
        expire: Date.now() + petExpire.value * 24 * 60 * 60 * 1000
    };

    const pets = getPets();
    pets.push(pet);
    localStorage.setItem("pets", JSON.stringify(pets));

    alert("เพิ่มสัตว์เรียบร้อย");
    location.href = "index.html";
}

/* ===== จัดการโพสต์ ===== */
function loadManage() {
    const list = document.getElementById("manageList");
    if (!list) return;

    const pets = getPets();
    list.innerHTML = "";

    pets.forEach((pet, index) => {
        list.innerHTML += `
        <div class="pet-card">
            <img src="${pet.image}">
            <div class="content">
                <h3>${pet.name}</h3>
                <button class="delete" onclick="deletePet(${index})">ลบโพสต์</button>
            </div>
        </div>`;
    });
}

function deletePet(index) {
    const pets = getPets();
    pets.splice(index, 1);
    localStorage.setItem("pets", JSON.stringify(pets));
    loadManage();
}
fetch("api/get_pets.php")
.then(res => res.json())
.then(data => {
    data.forEach(pet => {
        // แสดงข้อมูลลงหน้าเว็บ
    });
});
const formData = new FormData(form);
fetch("api/add_pet.php", {
    method: "POST",
    body: formData
});

