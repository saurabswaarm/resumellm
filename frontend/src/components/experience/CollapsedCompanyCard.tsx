import { Briefcase, ChevronRight, Minus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Company } from "./ExperiencePreview";
import AIImprovementDialog from "./AIImprovementDialog";

interface CollapsedCompanyCardProps {
  company: Company;
  isValid: boolean;
  canImproveWithAI: boolean;
  isAiLoading: boolean;
  onToggleCollapse: (id: string) => void;
  onDelete: (id: string) => void;
  onAIImprovement: (
    companyId: string,
    prompt: string,
    jobDescription: File | null
  ) => void;
}

export default function CollapsedCompanyCard({
  company,
  isValid,
  canImproveWithAI,
  isAiLoading,
  onToggleCollapse,
  onDelete,
  onAIImprovement,
}: CollapsedCompanyCardProps) {
  return (
    <Card className="relative" data-company-id={company.id}>
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleCollapse(company.id)}
              className="p-1 h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">
                {company.name || "New Company"}
                {company.designation && ` - ${company.designation}`}
              </span>
            </div>
            {company.isSaved && (
              <Badge variant="secondary" className="text-xs">
                Saved
              </Badge>
            )}
            {!isValid && (
              <Badge variant="destructive" className="text-xs">
                Incomplete
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {canImproveWithAI && (
              <AIImprovementDialog
                variant="improve-all"
                onImprove={(prompt, jobDescription) =>
                  onAIImprovement(company.id, prompt, jobDescription)
                }
                isImproving={isAiLoading}
              />
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleCollapse(company.id)}
            >
              Expand
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(company.id)}
            >
              <Minus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
