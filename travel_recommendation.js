let travelData = {};

async function loadTravel() {
  try {
    const response = await fetch("travel_recommendation_api.json");
    const data = await response.json();
    travelData = data;
    console.log("Data load successfully:", data);
  } catch (error) {
    console.error(error);
  }
}

loadTravel();

function searchRecommendations() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const searchResult = document.getElementById("searchResult");

  let result = [];

  if (search === "temple" || search === "temples") {
    result = travelData.temples;
  } else if (search === "beach" || search === "beaches") {
    result = travelData.beaches;
  } else {
    const country = travelData.countries.find((c) => c.name.toLowerCase() === search);
    if (country) {
      result = country.cities;
    }
  }

  if (result.length > 0) {
    searchResult.innerHTML = "";
    result.forEach(
      (item) =>
        (searchResult.innerHTML += `
        <div class="card mb-3 bg-dark bg-opacity-75 text-white border-0 shadow-sm">
                <div class="row g-0 align-items-center">
                  <div class="col-md-4">
                    <img src="${item.imageUrl}" class="rounded-start" />
                  </div>
                  <div class="col-md-8">
                    <div class="card-body">
                      <h5 class="card-title fw-bold">${item.name}</h5>
                      <p class="card-text mb-2">${item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
        `)
    );
  } else {
    searchResult.innerHTML = `<p>Please enter "beach", "temple", or a country (Japan, Brazil, Australia) to search.</p>`;
  }
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("searchResult").innerHTML = "";
}
