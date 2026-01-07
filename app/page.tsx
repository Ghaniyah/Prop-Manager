import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>System Check</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-muted-foreground">
            If you can see this card and the button below, your Next.js + Shadcn setup is perfect.
          </p>
          <Button className="w-full">
            Ready to Build
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}