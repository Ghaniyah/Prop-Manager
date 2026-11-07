export function RecentTenants() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 rounded-lg border bg-slate-50 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
          SC
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium leading-none">Sarah Connors</p>
          <p className="text-sm text-muted-foreground">Unit 101 • Paid</p>
        </div>
        <div className="font-medium text-emerald-600">+₦1,200</div>
      </div>

      <div className="flex items-center gap-3 rounded-lg border bg-slate-50 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-700">
          JW
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium leading-none">John Wick</p>
          <p className="text-sm text-muted-foreground">Unit 404 • Pending</p>
        </div>
        <div className="font-medium text-amber-600">Late</div>
      </div>

      <div className="flex items-center gap-3 rounded-lg border bg-slate-50 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          TM
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium leading-none">Tolu Martins</p>
          <p className="text-sm text-muted-foreground">Unit 17 • Maintenance</p>
        </div>
        <div className="font-medium text-blue-600">Open</div>
      </div>
    </div>
  );
}