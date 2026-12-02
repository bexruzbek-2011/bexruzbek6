
// ELEMENTLARNI TANLASH
const apartmentGrid = document.getElementById("apartmentGrid");
const searchInput = document.getElementById("searchInput");
const roomFilter = document.getElementById("roomFilter");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");
const noResults = document.getElementById("noResults");

// MODAL OCHISH
function openAddModal() {
    document.getElementById("addModal").classList.add("active");
}

// MODAL YOPISH
function closeModal(id) {
    document.getElementById(id).classList.remove("active");
}

// MODAL TASHQARISIGA BOSILGANDA YOPISH
document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });
});

// ESC TUGMASI BILAN YOPISH
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal").forEach(modal => {
            modal.classList.remove("active");
        });
    }
});

// KVARTIRANI BATAFSIL KO'RISH
function showDetails(title, location, price, description) {
    document.getElementById("detailTitle").textContent = title;
    document.getElementById("detailLocation").textContent = "📍 " + location;
    document.getElementById("detailPrice").textContent = "$" + price + " / oy";
    document.getElementById("detailDescription").textContent = description;

    document.getElementById("detailsModal").classList.add("active");
}

// SEVIMLILARGA QO'SHISH
function toggleFavorite(button) {
    button.classList.toggle("active");

    if (button.classList.contains("active")) {
        button.textContent = "♥";
    } else {
        button.textContent = "♡";
    }
}

// QIDIRUV VA FILTRLASH
function filterApartments() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const roomValue = roomFilter.value;
    const priceValue = priceFilter.value;

    const cards = document.querySelectorAll(".apartment-card");

    let visibleCount = 0;

    cards.forEach(card => {
        const city = card.dataset.city.toLowerCase();
        const rooms = card.dataset.rooms;
        const price = Number(card.dataset.price);

        const matchesSearch = city.includes(searchValue);
        const matchesRooms = !roomValue || rooms === roomValue;
        const matchesPrice = !priceValue || price <= Number(priceValue);

        if (matchesSearch && matchesRooms && matchesPrice) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

// QIDIRUVNI ENTER BILAN ISHLATISH
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        filterApartments();
    }
});

// SARALASH
function sortApartments() {
    const cards = Array.from(
        document.querySelectorAll(".apartment-card")
    );

    const sortValue = sortFilter.value;

    if (sortValue === "cheap") {
        cards.sort((a, b) => {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });
    } else if (sortValue === "expensive") {
        cards.sort((a, b) => {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });
    }

    cards.forEach(card => apartmentGrid.appendChild(card));

    filterApartments();
}

// YANGI KVARTIRA QO'SHISH
const addForm = document.getElementById("addForm");

addForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("newTitle").value.trim();
    const city = document.getElementById("newCity").value.trim();
    const rooms = document.getElementById("newRooms").value;
    const price = document.getElementById("newPrice").value;
    const image = document.getElementById("newImage").value.trim();
    const description = document.getElementById("newDescription").value.trim();

    // Ma'lumotlarni tekshirish
    if (!title || !city || !rooms || !price || !image || !description) {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }

    if (Number(rooms) < 1 || Number(price) < 1) {
        alert("Xonalar soni va narx 0 dan katta bo'lishi kerak!");
        return;
    }

    // Rasm URL manzilini tekshirish
    try {
        const imageURL = new URL(image);

        if (!["http:", "https:"].includes(imageURL.protocol)) {
            throw new Error("Noto'g'ri rasm manzili");
        }
    } catch {
        alert("Iltimos, to'g'ri rasm URL manzilini kiriting!");
        return;
    }

    // Yangi karta yaratish
    const card = document.createElement("article");

    card.className = "apartment-card";
    card.dataset.city = city;
    card.dataset.rooms = rooms;
    card.dataset.price = price;

    const img = document.createElement("img");
    img.src = image;
    img.alt = title;
    img.onerror = function() {
        this.src = "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=800";
    };

    const body = document.createElement("div");
    body.className = "card-body";

    const top = document.createElement("div");
    top.className = "card-top";

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = "Yangi e'lon";

    const favorite = document.createElement("button");
    favorite.className = "favorite";
    favorite.textContent = "♡";
    favorite.addEventListener("click", function() {
        toggleFavorite(this);
    });

    top.append(status, favorite);

    const heading = document.createElement("h3");
    heading.textContent = title;

    const location = document.createElement("p");
    location.textContent = "📍 " + city;

    const features = document.createElement("div");
    features.className = "features";

    const roomText = document.createElement("span");
    roomText.textContent = "🛏 " + rooms + " xona";

    const areaText = document.createElement("span");
    areaText.textContent = "🏠 Kvartira";

    features.append(roomText, areaText);

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";

    const priceHeading = document.createElement("h3");
    priceHeading.textContent = "$" + price;

    const priceSmall = document.createElement("small");
    priceSmall.textContent = " / oy";
    priceHeading.appendChild(priceSmall);

    const detailsButton = document.createElement("button");
    detailsButton.textContent = "Batafsil";

    detailsButton.addEventListener("click", function() {
        showDetails(title, city, price, description);
    });

    bottom.append(priceHeading, detailsButton);

    body.append(top, heading, location, features, bottom);
    card.append(img, body);

    // Kartani ro'yxat boshiga qo'shish
    apartmentGrid.prepend(card);

    // Formani tozalash
    addForm.reset();

    // Modalni yopish
    closeModal("addModal");

    // Filtrlarni boshlang'ich holatga qaytarish
    searchInput.value = "";
    roomFilter.value = "";
    priceFilter.value = "";
    sortFilter.value = "default";

    filterApartments();

    alert("Kvartira e'loni muvaffaqiyatli qo'shildi!");
});

// SELECT O'ZGARGANDA FILTRLASH
roomFilter.addEventListener("change", filterApartments);
priceFilter.addEventListener("change", filterApartments);

console.log("UyJoy sayti muvaffaqiyatli ishga tushdi!");
