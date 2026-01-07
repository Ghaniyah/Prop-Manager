import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function RecentTenants() {
  return (
    <div className="space-y-8">
      <div className="flex items-center">
        <div className="ml-4 space-y-1">
          <p className="text-sm font-medium leading-none">Sarah Connors</p>
          <p className="text-sm text-muted-foreground">Unit 101 - Paid</p>
        </div>
        <div className="ml-auto font-medium text-green-600">+₦1,200</div>
      </div>
      <div className="flex items-center">
        <div className="ml-4 space-y-1">
          <p className="text-sm font-medium leading-none">John Wick</p>
          <p className="text-sm text-muted-foreground">Unit 404 - Pending</p>
        </div>
        <div className="ml-auto font-medium text-red-600">Late</div>
      </div>
    </div>
  )
}