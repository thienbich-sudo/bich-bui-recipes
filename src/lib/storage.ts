// Quản lý công thức trong localStorage

export interface Recipe {
    id: string;
    title: string;
    category: string;
    time: string;
    servings: number;
    ingredients: string[];
    steps: string[];
    tips?: string;
    thumbnail: string;
    sourceUrl: string;
    createdAt: string;
}

const STORAGE_KEY = 'bich-bui-recipes';

export function getRecipes(): Recipe[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveRecipe(recipe: Omit<Recipe, 'id' | 'createdAt'>): Recipe {
    const newRecipe: Recipe = {
        ...recipe,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
    };
    const recipes = getRecipes();
    recipes.unshift(newRecipe);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    return newRecipe;
}

export function deleteRecipe(id: string): void {
    const recipes = getRecipes().filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

export function getRecipeById(id: string): Recipe | undefined {
    return getRecipes().find((r) => r.id === id);
}

export function updateRecipe(id: string, data: Omit<Recipe, 'id' | 'createdAt'>): void {
    const recipes = getRecipes().map((r) =>
        r.id === id ? { ...r, ...data } : r
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}
