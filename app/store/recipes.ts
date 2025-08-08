import { create } from "zustand";
import axios from "axios";

export type Recipe = {
  id: number;
  title: string;
  description: string | null;
  ingredients: string;
  cookingInstructions: string;
  createdAt: Date;
  updatedAt: Date;
  authorId: number;
};

type RecipesState = {
  recipes: Recipe[];
  currentRecipe: Recipe | null;

  fetchAllRecipes: () => Promise<void>;
  fetchRecipeById: (id: number) => Promise<void>;
  fetchRecipesByAuthor: (authorId: number) => Promise<void>;
  createRecipe: (data: Omit<Recipe, "id" | "createdAt" | "updatedAt">) => Promise<void>;
};

export const useRecipesStore = create<RecipesState>((set) => ({
    recipes: [],
    currentRecipe: null,

    fetchAllRecipes: async () => {
        try {
            const response = await axios.get("https://flavorai.onrender.com/recipes");
            set({ recipes: response.data });
        } catch (error) {
            console.error("Error fetching all recipes:", error);
           
        }
    },

    fetchRecipeById: async (id: number) => {
        try {
            const response = await axios.get(`https://flavorai.onrender.com/recipes/${id}`);
            set({ currentRecipe: response.data });
        } catch (error) {
            console.error(`Error fetching recipe by id=${id}:`, error);
            
        }
    },

    fetchRecipesByAuthor: async (authorId: number) => {
        try {
            const response = await axios.get(`https://flavorai.onrender.com/users/${authorId}/recipes`);
            set({ recipes: response.data });
        } catch (error) {
            console.error(`Error fetching recipes by authorId=${authorId}:`, error);
            
        }
    },

    createRecipe: async (data) => {
        try {
            const response = await axios.post("https://flavorai.onrender.com/recipes", data);

            set((state) => ({ recipes: [...state.recipes, response.data] }));
        } catch (error) {
            console.error("Error creating recipe:", error);
            throw error; 
        }
    },
}));
