import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const properties = [
  { name: "Skyline Apartments", units: 12, occupancy: "92%", status: "Stable" },
  { name: "Maple Grove Homes", units: 8, occupancy: "100%", status: "Full" },
  { name: "Lakeside Terrace", units: 9, occupancy: "88%", status: "Active" },
];

export default function PropertiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">Portfolio</p>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <Card key={property.name} className="border-slate-200 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">{property.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Units</span>
                <span className="font-semibold text-slate-900">{property.units}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Occupancy</span>
                <span className="font-semibold text-slate-900">{property.occupancy}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
                  {property.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
