import { getTests } from "./actions";
import { getUnits } from "../unitsofmeasure/actions";
import { getCategories } from "../testcategories/actions";
import TestsClientPage from "./client-page";

export default async function TestsPage() {
  const [testsRes, unitsRes, categoriesRes] = await Promise.all([
    getTests(),
    getUnits(),
    getCategories(),
  ]);

  const tests = testsRes.success ? testsRes.data : [];
  const units = unitsRes.success ? unitsRes.data : [];
  const categories = categoriesRes.success ? categoriesRes.data : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Medical Tests</h1>
      </div>
      <TestsClientPage
        initialTests={tests || []}
        units={units || []}
        categories={categories || []}
      />
    </div>
  );
}
