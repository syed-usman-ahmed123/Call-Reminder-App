// new cards create krna hai data local storage me save krna hai
// localstorage se he cards ko show krna hai
// buttons ko handle krna hai
// filters ko handle krna hai


// All variables and DOM Selections
let addNote = document.querySelector("#add-note");
let upBtn = document.querySelector("#upBtn");
let downBtn = document.querySelector('#downBtn');
let formContainer = document.querySelector("#formContainer");
let closeForm = document.querySelector(".closeForm");
const callForm = document.querySelector("#callForm");
const imageUrlInput = document.querySelector("#imageUrl");
const fullNameInput = document.querySelector("#fullName");
const homeTownInput = document.querySelector("#homeTown");
const purposeInput = document.querySelector("#purpose");
const categoryRadios = document.querySelectorAll('input[name="category"]');
const submitBtn = document.querySelector(".submit-btn");
const stack = document.querySelector(".stack");
let activeFilter = null;

// Selected category value nikalne ke liye:
const getSelectedCategory = () =>
    document.querySelector('input[name="category"]:checked')?.value ?? "";

// const savedCalls = JSON.parse(localStorage.getItem("calls") || "[]");
// savedCalls.forEach((item) => stack?.append(createCallCard(item)));

// Functionality starts here
addNote.addEventListener("click", function () {
    formContainer.classList.add("active");

});

// closeForm.addEventListener("click", function () {
//     formContainer.style.display = "none"
// });

function loadCalls() {
    let calls = [];
    try {
        const parsed = JSON.parse(localStorage.getItem("calls") || "[]");
        calls = Array.isArray(parsed) ? parsed : [];
    } catch {
        calls = [];
    }

    let changed = false;
    calls = calls.map((item) => {
        if (!item.id) {
            changed = true;
            return { ...item, id: crypto.randomUUID() };
        }
        return item;
    });

    if (changed) {
        localStorage.setItem("calls", JSON.stringify(calls));
    }
    return calls;
}

const savedCalls = loadCalls();
savedCalls.forEach((item) => stack?.append(createCallCard(item)));
updateStack();


function saveToLocalStorage(obj) {
    let oldCalls = [];
    try {
        const parsed = JSON.parse(localStorage.getItem("calls") || "[]");
        oldCalls = Array.isArray(parsed) ? parsed : [];
    } catch {
        oldCalls = [];
    }
    oldCalls.unshift(obj);
    localStorage.setItem("calls", JSON.stringify(oldCalls));
}

closeForm.addEventListener("click", function () {
    formContainer.classList.remove("active");
});


function createCallCard({
    id,
    imageUrl,
    fullName,
    homeTown,
    bookings = "1 time",
    category = "no-rush",
}) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.category = category;

    const avatar = document.createElement("img");
    avatar.src = imageUrl;
    avatar.alt = fullName;
    avatar.className = "avatar";
    avatar.addEventListener("error", () => {
        avatar.src = "https://i.pravatar.cc/150?img=47";
    });

    const nameEl = document.createElement("h2");
    nameEl.className = "name";
    nameEl.textContent = fullName;

    const createInfoRow = (label, value) => {
        const info = document.createElement("div");
        info.className = "info";

        const labelSpan = document.createElement("span");
        labelSpan.textContent = label;

        const valueSpan = document.createElement("span");
        valueSpan.textContent = value;

        info.append(labelSpan, valueSpan);
        return info;
    };

    const homeTownRow = createInfoRow("Home town", homeTown);
    const bookingsRow = createInfoRow("Bookings", bookings);

    const buttons = document.createElement("div");
    buttons.className = "buttons";

    const callBtn = document.createElement("button");
    callBtn.type = "button";
    callBtn.className = "call";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
        "d",
        "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
    );
    svg.appendChild(path);

    callBtn.append(svg, document.createTextNode(" Call"));

    const msgBtn = document.createElement("button");
    msgBtn.type = "button";
    msgBtn.className = "msg";
    msgBtn.textContent = "Message";

    if (id) card.dataset.id = id;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    if (id) deleteBtn.dataset.id = id;

    buttons.append(callBtn, msgBtn, deleteBtn);
    card.append(avatar, nameEl, homeTownRow, bookingsRow, buttons);

    return card;
}

function deleteCallById(id) {
    const calls = loadCalls();
    const updatedCalls = calls.filter((item) => item.id !== id);
    localStorage.setItem("calls", JSON.stringify(updatedCalls));
}

stack?.addEventListener("click", function (evt) {
    const deleteBtn = evt.target.closest(".delete-btn");
    if (!deleteBtn) return;

    const card = deleteBtn.closest(".card");
    const id = deleteBtn.dataset.id || card?.dataset.id;

    if (id) {
        deleteCallById(id);
    }
    card?.remove();
    updateStack();
});

callForm.addEventListener("submit", function (evt) {
    evt.preventDefault();

    const imageUrl = imageUrlInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();
    const selectedCategory = document.querySelector('input[name="category"]:checked');

    if (!imageUrl || !fullName || !homeTown || !purpose) {
        alert("Please complete all required fields.");
        return;
    }

    try {
        const parsedUrl = new URL(imageUrl);
        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            alert("Please enter a valid HTTP or HTTPS image URL.");
            return;
        }
    } catch {
        alert("Please enter a valid image URL.");
        return;
    }

    if (!selectedCategory) {
        alert("Please select a category.");
        return;
    }


    const category = selectedCategory.value;
    const newCallData = {
        id: crypto.randomUUID(),
        imageUrl,
        fullName,
        homeTown,
        purpose,
        bookings: "1 time",
        category,
    };

    saveToLocalStorage(newCallData);
    stack?.prepend(createCallCard(newCallData));
    updateStack();

    const newCard = createCallCard(newCallData);
    if (activeFilter && newCallData.category !== activeFilter) {
        newCard.classList.add("is-hidden");
    }
    stack?.prepend(newCard);
    updateStack();

    callForm.reset();
    formContainer?.classList.remove("active");
});

function updateStack() {
    const cards = document.querySelectorAll(".stack .card:not(.is-hidden)");
    cards.forEach(function (card, index) {
        card.style.zIndex = String(cards.length - index);
        card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
        card.style.opacity = index < 4 ? String(1 - index * 0.15) : "0";
    });
}

document.querySelector(".right-colors")?.addEventListener("click", (evt) => {
    const dot = evt.target.closest(".dot");
    if (!dot) return;

    const selected = dot.dataset.category;
    activeFilter = activeFilter === selected ? null : selected; // dobara click par reset

    document.querySelectorAll(".right-colors .dot").forEach((d) => {
        d.classList.toggle("is-active", d.dataset.category === activeFilter);
    });

    document.querySelectorAll(".stack .card").forEach((card) => {
        const match = !activeFilter || card.dataset.category === activeFilter;
        card.classList.toggle("is-hidden", !match);
    });

    updateStack();
});

upBtn.addEventListener("click", function () {
    let lastChild = stack.lastElementChild;
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild);
        updateStack();
    }
});

downBtn.addEventListener("click", function () {
    const firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.appendChild(firstChild);
        updateStack();
    }
});


