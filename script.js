// 1. Store our recipe data in JavaScript objects
const recipeData = {
    "Butter Chicken (Murgh Makhani)": {
        ingredients: ["800g Chicken thighs", "2 tbsp Garam Masala", "1 cup Tomato puree", "1 cup Heavy cream", "50g Butter"],
        instructions: ["Marinate chicken with spices and yogurt.", "Sear chicken in a hot pan until cooked, then remove.", "In the same pan, melt butter, add tomato puree and cream.", "Simmer chicken in the sauce for 10 minutes and serve warm."]
    },
    "Chana Masala": {
        ingredients: ["2 cans Chickpeas (drained)", "1 Onion (chopped)", "2 Tomatoes (diced)", "1 tbsp Ginger-garlic paste", "2 tsp Chana Masala powder"],
        instructions: ["Sauté onions and ginger-garlic paste until golden.", "Add diced tomatoes and spices, cooking until mushy.", "Add chickpeas and a splash of water.", "Simmer for 15 minutes, mashing a few chickpeas for texture."]
    }
};

// 2. Grab the HTML elements we need to interact with
const modal = document.getElementById("recipe-modal");
const closeBtn = document.querySelector(".close-btn");
const modalTitle = document.getElementById("modal-title");
const modalIngredients = document.getElementById("modal-ingredients");
const modalInstructions = document.getElementById("modal-instructions");

// 3. Find all "View Recipe" buttons and add a click event
document.querySelectorAll(".view-btn").forEach(button => {
    button.addEventListener("click", (event) => {
        // Find the title of the card that was clicked
        const card = event.target.closest(".recipe-card");
        const recipeName = card.querySelector("h2").innerText;
        
        // Get the specific recipe data
        const recipe = recipeData[recipeName];

        if (recipe) {
            // Fill in the modal text
            modalTitle.innerText = recipeName;
            
            // Build the ingredients list HTML
            modalIngredients.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join("");
            
            // Build the instructions list HTML
            modalInstructions.innerHTML = recipe.instructions.map(step => `<li>${step}</li>`).join("");

            // Show the modal
            modal.style.display = "flex";
        }
    });
});

// 4. Close the modal when clicking the "X" button
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// 5. Close the modal if clicking outside the white box
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});