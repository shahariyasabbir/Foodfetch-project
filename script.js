
const input = document.querySelector("#countryInput");
const button = document.querySelector("#searchBtn");
const container = document.querySelector("#cardsContainer");


async function fetchMeals(country) {
  container.innerHTML = ""; // Clear old results

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
    const data = await res.json();

    if (!data.meals) {
      container.innerHTML = "<p>No meals found for this country.</p>";
      return;
    }

    data.meals.forEach(meal => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = "<p>Error fetching data. Try again.</p>";
    console.error(error);
  }
}

button.addEventListener("click", () => {
  const country = input.value.trim();
  if (country) fetchMeals(country);
});

// Bonus: trigger search on Enter key
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const country = input.value.trim();
    if (country) fetchMeals(country);
  }
});
