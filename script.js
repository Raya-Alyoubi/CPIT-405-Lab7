const API_KEY = "qHxh87ZQ2sS3PfG6tKQyY4JJAcD-NxNiPFqzud73y84";
const BASE_URL = "https://api.unsplash.com/search/photos";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const imageContainer = document.getElementById("imageContainer");

const methodButtons = document.querySelectorAll(".method-btn");
let selectedMethod = "xhr";

methodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    methodButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMethod = btn.id.replace("Btn", "");
  });
});

function clearImages() {
  imageContainer.innerHTML = "";
}

function displayImages(results) {
  clearImages();
  if (!results.length) {
    imageContainer.innerHTML = "<p>No results found 😢</p>";
    return;
  }

  results.forEach(img => {
    const image = document.createElement("img");
    image.src = img.urls.regular;
    image.alt = img.alt_description || "Unsplash Image";
    imageContainer.appendChild(image);
  });
}

function fetchWithXHR(query) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", `${BASE_URL}?query=${query}&client_id=${API_KEY}`);
  xhr.onload = () => {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
    } else {
      alert("Error fetching with XHR");
    }
  };
  xhr.send();
}

function fetchWithPromises(query) {
  fetch(`${BASE_URL}?query=${query}&client_id=${API_KEY}`)
    .then(res => res.json())
    .then(data => displayImages(data.results))
    .catch(() => alert("Error fetching with Promises"));
}

async function fetchWithAsync(query) {
  try {
    const res = await fetch(`${BASE_URL}?query=${query}&client_id=${API_KEY}`);
    const data = await res.json();
    displayImages(data.results);
  } catch {
    alert("Error fetching with Async/Await");
  }
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Please enter a keyword!");
    return;
  }

  if (selectedMethod === "xhr") fetchWithXHR(query);
  else if (selectedMethod === "fetch") fetchWithPromises(query);
  else fetchWithAsync(query);
});
