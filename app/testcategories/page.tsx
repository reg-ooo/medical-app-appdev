import { getCategories } from "./actions";
import CategoriesClientPage from "./client-page";

export default async function CategoriesPage() {
  const result = await getCategories();
  const categories = result.success ? result.data : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Test Categories</h1>
      </div>
      <CategoriesClientPage initialCategories={categories || []} />
    </div>
  );
}
