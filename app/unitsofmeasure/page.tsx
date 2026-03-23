import { getUnits } from "./actions";
import UnitsClientPage from "./client-page";

export default async function UnitsPage() {
  const result = await getUnits();
  const units = result.success ? result.data : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Units of Measure</h1>
      </div>
      <UnitsClientPage initialUnits={units || []} />
    </div>
  );
}
