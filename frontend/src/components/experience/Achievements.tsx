import { Plus, Minus } from "lucide-react";
import type { BulletPoint } from "./ExperiencePreview";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AIImprovementDialog from "./AIImprovementDialog";

type AchievementsProps = {
  title: string;
  bulletPoints: BulletPoint[];
  onAddBulletPoint: () => void;
  onUpdateBulletPoint: (bulletPointId: string, text: string) => void;
  onDeleteBulletPoint: (bulletPointId: string) => void;
  canImproveWithAI: boolean;
  isAiLoading: boolean;
  onAIImprove: (prompt: string, jobDescription: File | null) => void;
  aiSuggestions?: BulletPoint[];
  renderAchievementsDiff?: (aiSuggestions: BulletPoint[]) => React.ReactNode;
  placeholder: string;
  addBulletPointButtonLabel?: string;
  validationMessage?: string;
};

export default function Achievements({
  title,
  bulletPoints,
  onAddBulletPoint,
  onUpdateBulletPoint,
  onDeleteBulletPoint,
  canImproveWithAI,
  isAiLoading,
  onAIImprove,
  aiSuggestions,
  renderAchievementsDiff,
  placeholder,
  addBulletPointButtonLabel = "Add Point",
  validationMessage = "At least one achievement is required",
}: AchievementsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-base font-medium">{title}</Label>
        <div className="flex items-center gap-2">
          {canImproveWithAI && (
            <AIImprovementDialog
              variant="improve"
              onImprove={onAIImprove}
              isImproving={isAiLoading}
            />
          )}
          <Button variant="outline" size="sm" onClick={onAddBulletPoint}>
            <Plus className="h-4 w-4 mr-2" />
            {addBulletPointButtonLabel}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {bulletPoints.map((bulletPoint, index) => (
          <div key={bulletPoint.id} className="flex gap-2">
            <Textarea
              value={bulletPoint.text}
              onChange={(e) =>
                onUpdateBulletPoint(bulletPoint.id, e.target.value)
              }
              placeholder={placeholder}
              className={`flex-1 min-h-[60px] ${
                index === 0 && !bulletPoint.text.trim()
                  ? "border-destructive"
                  : ""
              }`}
            />
            {bulletPoints.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDeleteBulletPoint(bulletPoint.id)}
              >
                <Minus className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>

      {!bulletPoints.some((bp) => bp.text.trim()) && (
        <p className="text-sm text-destructive">{validationMessage}</p>
      )}

      {aiSuggestions &&
        renderAchievementsDiff &&
        renderAchievementsDiff(aiSuggestions)}
    </div>
  );
}
