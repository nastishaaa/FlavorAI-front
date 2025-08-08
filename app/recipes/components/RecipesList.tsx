'use client';

import { useRecipesStore } from "@/app/store/recipes";
import { useEffect } from "react";

export default function RecipesList() {
    const { fetchAllRecipes, recipes } = useRecipesStore();

    useEffect(() => {
        fetchAllRecipes().catch(console.error);
    }, [fetchAllRecipes]);

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <h1 className="text-4xl font-extrabold text-amber-50 mb-8 text-center">
                All Recipes
            </h1>

            {recipes.length === 0 ? (
                <p className="text-center text-gray-600">No recipes found.</p>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {recipes.map((recipe) => (
                        <li
                            key={recipe.id}
                            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
                        >
                            <h2 className="text-xl font-semibold text-green-900 mb-2">
                                {recipe.title}
                            </h2>
                            {recipe.description && (
                                <p className="text-gray-700 mb-4 line-clamp-3">
                                    {recipe.description}
                                </p>
                            )}
                            <p className="text-sm text-gray-500">
                                Ingredients:{" "}
                                <span className="font-medium">{recipe.ingredients}</span>
                            </p>
                            <p className="text-sm text-gray-500 mt-2">
                                Cooking Instructions:{" "}
                                <span className="font-medium line-clamp-4">
                                    {recipe.cookingInstructions}
                                </span>
                            </p>
                            <p className="mt-4 text-xs text-gray-400">
                                Created at:{" "}
                                {new Date(recipe.createdAt).toLocaleDateString(undefined, {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
