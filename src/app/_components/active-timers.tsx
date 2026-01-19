import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Play, Pause, MoreVertical } from "lucide-react";
import { activeTimers } from "@/lib/data";

export function ActiveTimers() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Active Timers</CardTitle>
        <CardDescription>Timers currently running.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <div className="flex flex-col gap-4 h-full">
          {activeTimers.length > 0 ? (
            activeTimers.map((timer, index) => (
              <div key={timer.id} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-semibold truncate">{timer.caseName}</p>
                  <p className="text-sm text-muted-foreground">{timer.clientName}</p>
                </div>
                <div className="flex items-center gap-1">
                  <p className="font-mono text-lg font-semibold">{timer.elapsedTime}</p>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    {index % 2 === 0 ? <Pause className="h-5 w-5 text-primary" /> : <Play className="h-5 w-5 text-primary" />}
                  </Button>
                   <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center text-center flex-grow py-8 border-2 border-dashed rounded-lg bg-muted/20">
              <Clock className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">No active timers</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
