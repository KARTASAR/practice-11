import profilePhoto from "./images/profile.webp";
import alternateProfilePhoto from "./images/profile-alt.webp";

const username = document.querySelector("#username");
const nameInput = document.querySelector("#nameInput");
const nameMessage = document.querySelector("#nameMessage");
const likes = document.querySelector("#likes");
const photo = document.querySelector("#photo");
let likeCount = 0;
let alternatePhoto = false;

function updateName() {
    const name = nameInput.value.trim();
    if (!name) {
        nameMessage.classList.remove("success");
        nameInput.setAttribute("aria-invalid", "true");
        nameMessage.textContent = "Имя не может быть пустым.";
        return false;
    }
    nameInput.removeAttribute("aria-invalid");
    nameMessage.classList.remove("success");
    nameMessage.textContent = "";
    username.textContent = name;
    return true;
}

nameInput.addEventListener("input", updateName);
document.querySelector("#changeNameBtn").addEventListener("click", () => {
    if (updateName()) {
        nameMessage.textContent = "Имя сохранено.";
        nameMessage.classList.add("success");
    }
});

document.querySelector("#likeBtn").addEventListener("click", () => {
    likeCount++;
    likes.textContent = likeCount;
});

document.querySelector("#resetBtn").addEventListener("click", () => {
    nameInput.value = "Никита Романов";
    username.textContent = nameInput.value;
    nameInput.removeAttribute("aria-invalid");
    nameMessage.textContent = "";
    likeCount = 0;
    likes.textContent = likeCount;
});

document.querySelector("#themeBtn").addEventListener("click", (event) => {
    const dark = document.body.classList.toggle("dark");
    event.currentTarget.setAttribute("aria-pressed", dark);
});

document.querySelector("#bioBtn").addEventListener("click", (event) => {
    const visible = !document.querySelector("#bio").classList.toggle("hidden");
    event.currentTarget.setAttribute("aria-expanded", visible);
    event.currentTarget.textContent = visible ? "Скрыть биографию" : "Показать биографию";
});

document.querySelector("#hobbiesBtn").addEventListener("click", (event) => {
    const visible = !document.querySelector("#hobbies").classList.toggle("hidden");
    event.currentTarget.setAttribute("aria-expanded", visible);
    event.currentTarget.textContent = visible ? "Скрыть хобби" : "Показать хобби";
});

document.querySelector("#photoBtn").addEventListener("click", () => {
    alternatePhoto = !alternatePhoto;
    photo.src = alternatePhoto ? alternateProfilePhoto : profilePhoto;
    photo.alt = alternatePhoto ? "Второе фото профиля" : "Фото профиля";
});

const hint = document.querySelector("#hint");
document.querySelectorAll("button").forEach((button) => {
    const showHint = () => { hint.textContent = button.dataset.hint; };
    const hideHint = () => { hint.textContent = ""; };
    button.addEventListener("mouseover", showHint);
    button.addEventListener("mouseout", hideHint);
    button.addEventListener("focus", showHint);
    button.addEventListener("blur", hideHint);
});
