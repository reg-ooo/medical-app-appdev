import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link
        href="/unitsofmeasure"
        className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-2 text-blue-600">
          Units of Measure
        </h2>
        <p className="text-gray-600">
          Manage standard measurement units for medical tests.
        </p>
      </Link>

      <Link
        href="/testcategories"
        className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-2 text-blue-600">
          Test Categories
        </h2>
        <p className="text-gray-600">
          Organize medical tests into categories like CBC, LFT, etc.
        </p>
      </Link>

      <Link
        href="/medicaltests"
        className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-2 text-blue-600">Medical Tests</h2>
        <p className="text-gray-600">
          Create and manage medical test definitions, ranges, and units.
        </p>
      </Link>
    </div>
  );
}
