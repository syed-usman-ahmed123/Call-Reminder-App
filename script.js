// new cards create krna hai data local storage me save krna hai
// localstorage se he cards ko show krna hai
// buttons ko handle krna hai
// filters ko handle krna hai


// All variables and DOM Selections
let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector("#formContainer");
let closeForm = document.querySelector(".closeForm");
const callForm = document.querySelector("#callForm");
const imageUrlInput = document.querySelector("#imageUrl");
const fullNameInput = document.querySelector("#fullName");
const homeTownInput = document.querySelector("#homeTown");
const purposeInput = document.querySelector("#purpose");
const categoryRadios = document.querySelectorAll('input[name="category"]');
const submitBtn = document.querySelector(".submit-btn");
// Selected category value nikalne ke liye:
const getSelectedCategory = () =>
  document.querySelector('input[name="category"]:checked')?.value ?? "";


// Functionality starts here
addNote.addEventListener("click", function(){
    formContainer.classList.add("active");

});

closeForm.addEventListener("click", function() {
    formContainer.style.display = "none"
});

callForm.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const imageUrl = imageUrlInput.value.trim();
  const fullName = fullNameInput.value.trim();
  const homeTown = homeTownInput.value.trim();
  const purpose = purposeInput.value.trim();
  const selectedCategory = document.querySelector('input[name="category"]:checked');

  if (!imageUrl || !fullName || !homeTown || !purpose || !selectedCategory) {
    return;
  }

  try {
    const parsedUrl = new URL(imageUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return;
    }
  } catch {
    return;
  }

  const category = selectedCategory.value;
});
