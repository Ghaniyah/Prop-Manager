import { AddTenantDialog } from "@/components/tenants/add-tenant-dialog";
import { Tenant, columns } from "./columns"
import { DataTable } from "./data-table"
 
// Mock Data (Usually this comes from a database/API)
async function getData(): Promise<Tenant[]> {
  return [
    {
      id: "1",
      name: "Sarah Williams",
      email: "sarah@gmail.com",
      property: "Unit 101 - Skyline Apts",
      status: "active",
      amount: 1200,
    },
    {
      id: "2",
      name: "John Ugbede",
      email: "j.wick@continental.com",
      property: "Unit 404 - The Basement",
      status: "late",
      amount: 2500,
    },
    {
      id: "3",
      name: "Tony Johnson",
      email: "ironman@avengers.com",
      property: "Penthouse Suite",
      status: "active",
      amount: 15000,
    },
    {
      id: "4",
      name: "Peter Iluegbon",
      email: "spidey@queens.com",
      property: "Room 2B - Aunt May's",
      status: "active",
      amount: 500,
    },
    {
      id: "5",
      name: "Olusola Adeyemi",
      email: "olusola@adeyemi.com",
      property: "Manor House",
      status: "vacated",
      amount: 0,
    },
  ]
}
 
export default async function TenantsPage() {
  const data = await getData()
 
      return (
    <div className="container mx-auto py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
    
        <AddTenantDialog />
      </div>
      
      <DataTable columns={columns} data={data} />
    </div>
  )

}