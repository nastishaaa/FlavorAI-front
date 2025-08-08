"use client";

import React, { useEffect, useState } from "react";
import { useAuthStore, Recipe } from '../../../store/auth'
import { useRecipesStore } from "@/app/store/recipes";

export default function UserProfilePage() {
  const { user, token, logout } = useAuthStore();
  const { fetchRecipesByAuthor } = useRecipesStore();
  
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      // const data = await fetchRecipesByAuthor(user?.id);
      // setRecipes(data);
    } catch (err) {
      setError("Failed to load recipes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUserRecipes();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">User not logged in</h1>
        <p>Please log in to see your profile.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h1 className="text-4xl font-bold mb-2">Hello, {user.name}!</h1>
        <p className="text-gray-600 mb-4">{user.email}</p>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
        >
          Logout
        </button>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Your Recipes</h2>

        {loading && <p>Loading recipes...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && recipes.length === 0 && (
          <p>You don't have any recipes yet. Add your first recipe!</p>
        )}

        <ul className="space-y-4">
          {recipes.map((recipe) => (
            <li
              key={recipe.id}
              className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-1">{recipe.title}</h3>
              {recipe.description && (
                <p className="text-gray-700 mb-2">{recipe.description}</p>
              )}
              <p className="text-sm text-gray-500">
                Updated: {new Date(recipe.updatedAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
