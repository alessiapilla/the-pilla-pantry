// =========================================================
// RECIPES
// =========================================================
// The Cooking and Baking tabs are built from this file.
//
// Each tab is split into sections (like "Breakfast" or "Cookies"), and each
// section has a list of recipes. An empty section shows "Recipes coming soon".
// To add a recipe, copy the example below into the right section's recipes: [ ],
// give it a new id, and fill in the details. Separate recipes with a comma.
// To add a section, copy a whole { section: ..., recipes: [] } block.
//
// id:          short unique name with no spaces, used in the page link (e.g. "banana-bread")
// image:       optional photo, e.g. "images/banana-bread.jpg" (leave "" for a placeholder)
// yield:       how much it makes, e.g. "Serves 4" or "Makes 24 cookies"
// ingredients: one line per ingredient
// steps:       one line per step, in order
// notes:       optional tips; leave the list empty [] to hide the Notes section
//
// Example:
//
//   {
//     id: "banana-bread",
//     title: "Banana Bread",
//     description: "A soft, simple loaf for overripe bananas.",
//     image: "",
//     prep: "15 min",
//     cook: "1 hr",
//     yield: "Makes 1 loaf",
//     ingredients: [
//       "3 ripe bananas, mashed",
//       "1/3 cup melted butter",
//       "3/4 cup sugar"
//     ],
//     steps: [
//       "Preheat the oven to 350°F.",
//       "Mix everything together.",
//       "Bake for about an hour."
//     ],
//     notes: [
//       "Add chocolate chips if you like."
//     ]
//   }
// =========================================================

// The sentence shown under the big heading on each tab
const TAB_INTROS = {
  cooking: "Everyday meals, from quick breakfasts to family dinners.",
  baking: "Cookies, cakes, breads and chocolate treats, from family classics to new favourites."
};

const RECIPES = {
  cooking: [
    { section: "Breakfast", recipes: [] },
    { section: "Mains", recipes: [] },
    { section: "Soups & Salads", recipes: [] },
    { section: "Sides", recipes: [] }
  ],

  baking: [
    { section: "Cookies", recipes: [] },
    { section: "Cakes", recipes: [] },
    { section: "Breads", recipes: [] },
    { section: "Chocolate Treats", recipes: [] }
  ]
};
