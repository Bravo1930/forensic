import type { ElementType } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import {
  Archive,
  File,
  FileSearch,
  FileText,
  MessageSquare,
  Play,
  Volume2,
} from "lucide-react";

const typeConfig: Record<
  string,
  { icon: ElementType; color: string; bg: string }
> = {
  documento: { icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10" },
  imagen: {
    icon: FileSearch,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  video: { icon: Play, color: "text-purple-400", bg: "bg-purple-500/10" },
  audio: { icon: Volume2, color: "text-amber-400", bg: "bg-amber-500/10" },
  chat: { icon: MessageSquare, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  log: { icon: FileText, color: "text-slate-400", bg: "bg-slate-500/10" },
  zip: { icon: Archive, color: "text-orange-400", bg: "bg-orange-500/10" },
  otro: { icon: File, color: "text-gray-400", bg: "bg-gray-500/10" },
};

export default function Evidence() {
  const [, setLocation] = useLocation();
  const { data: evidenceList = [], isLoading } =
    trpc.evidence.listAll.useQuery({});

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Evidencia</h1>
            <p className="text-sm text-muted-foreground">
              {evidenceList.length} archivo
              {evidenceList.length !== 1 ? "s" : ""} en todos tus casos
            </p>
          </div>
          <Button onClick={() => setLocation("/casos")}>Ir a Casos</Button>
        </div>

        {isLoading ? (
          <p className="py-8 text-center text-muted-foreground text-sm">
            Cargando evidencia…
          </p>
        ) : evidenceList.length === 0 ? (
          <div className="py-12 text-center">
            <FileSearch className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              No hay evidencia cargada
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Sube archivos desde el detalle de un caso
            </p>
          </div>
        ) : (
          <Card>
            <CardContent className="p-2 space-y-2">
              {evidenceList.map(e => {
                const evidenceType = e.evidenceType ?? "otro";
                const Icon = typeConfig[evidenceType]?.icon ?? File;
                return (
                  <div
                    key={e.id}
                    className="rounded-lg border border-border overflow-hidden"
                  >
                    <div
                      className="flex items-center gap-3 p-3 bg-background hover:border-primary/20 transition-colors group cursor-pointer"
                      onClick={() => setLocation(`/casos/${e.caseId}`)}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${typeConfig[evidenceType]?.bg ?? "bg-gray-500/10"}`}
                      >
                        <Icon
                          className={`w-4 h-4 ${typeConfig[evidenceType]?.color ?? "text-gray-400"}`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold truncate text-foreground">
                            {e.originalName}
                          </p>
                          {e.isKeyEvidence && (
                            <Badge className="text-[10px] px-2 py-0.5 h-5 bg-amber-500/10 text-amber-400 border-amber-500/20 font-medium">
                              Clave
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="capitalize font-medium">
                            {evidenceType}
                          </span>
                          <span className="text-border">·</span>
                          <span>{(e.sizeBytes / 1024).toFixed(1)} KB</span>
                          <span className="text-border">·</span>
                          <span>
                            {new Date(e.createdAt).toLocaleDateString("es-MX", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                          <span className="text-border">·</span>
                          <span className="truncate">
                            {e.caseTitle}
                            {e.caseNumber ? ` · ${e.caseNumber}` : ""}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
