import { ChevronDown, Minus, Save } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle } from "@/components/ui/card";
import type { Company } from "./ExperiencePreview";
import AIImprovementDialog from "./AIImprovementDialog";

interface CompanyEditCardHeaderProps {
  company: Company;
  isValid: boolean;
  canImproveWithAI: boolean;
  isAiLoading: boolean;
  onToggleCollapse: (id: string) => void;
  onSave: (id: string) => void;
  onDelete: (id: string) => void;
  onAIImprovement: (
    companyId: string,
    prompt: string,
    jobDescription: File | null
  ) => void;
}

export default function CompanyEditCardHeader({
  company,
  isValid,
  canImproveWithAI,
  isAiLoading,
  onToggleCollapse,
  onSave,
  onDelete,
  onAIImprovement,
}: CompanyEditCardHeaderProps) {
  return (
    <CardHeader className="pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleCollapse(company.id)}
            className="p-1 h-8 w-8"
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
          <CardTitle className="text-lg">
            {company.name || "New Company"}
          </CardTitle>
          {company.isSaved && (
            <Badge variant="secondary" className="text-xs">
              Saved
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
            variant={company.isSaved ? "secondary" : "default"}
            size="sm"
            onClick={() => onSave(company.id)}
            disabled={!isValid}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            {company.isSaved ? "Saved" : "Save"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleCollapse(company.id)}
          >
            Collapse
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
    </CardHeader>
  );
}
