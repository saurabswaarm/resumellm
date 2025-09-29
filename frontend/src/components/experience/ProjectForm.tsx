import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BulletPoint, Company, Project } from "./ExperiencePreview";
import Achievements from "./Achievements";

interface ProjectFormProps {
  company: Company;
  project: Project;
  isAiLoading: boolean;
  canImproveWithAI: boolean;
  updateProject: (
    companyId: string,
    projectId: string,
    updates: Partial<Project>
  ) => void;
  deleteProject: (companyId: string, projectId: string) => void;
  addBulletPoint: (companyId: string, projectId?: string) => void;
  updateBulletPoint: (
    companyId: string,
    bulletPointId: string,
    text: string,
    projectId?: string
  ) => void;
  deleteBulletPoint: (
    companyId: string,
    bulletPointId: string,
    projectId?: string
  ) => void;
  handleAIImprovement: (
    companyId: string,
    projectId: string | undefined,
    prompt: string,
    jobDescription: File | null
  ) => Promise<void>;
  renderAchievementsDiff: (
    aiSuggestions: BulletPoint[],
    companyId: string,
    projectId?: string
  ) => React.ReactNode;
}

export default function ProjectForm({
  company,
  project,
  isAiLoading,
  canImproveWithAI,
  updateProject,
  deleteProject,
  addBulletPoint,
  updateBulletPoint,
  deleteBulletPoint,
  handleAIImprovement,
  renderAchievementsDiff,
}: ProjectFormProps) {
  return (
    <Card key={project.id} className="border-dashed">
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">{project.name || "New Project"}</h4>
          <Button
            variant="outline"
            size="sm"
            onClick={() => deleteProject(company.id, project.id)}
          >
            <Minus className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Project Name *</Label>
            <Input
              value={project.name}
              onChange={(e) =>
                updateProject(company.id, project.id, {
                  name: e.target.value,
                })
              }
              placeholder="Enter project name"
              className={!project.name.trim() ? "border-destructive" : ""}
            />
          </div>

          <div className="space-y-2">
            <Label>Time Period *</Label>
            <Input
              value={project.timePeriod}
              onChange={(e) =>
                updateProject(company.id, project.id, {
                  timePeriod: e.target.value,
                })
              }
              placeholder="e.g., Mar 2023 - Aug 2023"
              className={!project.timePeriod.trim() ? "border-destructive" : ""}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Technologies/Details</Label>
          <Input
            value={project.miscDetails || ""}
            onChange={(e) =>
              updateProject(company.id, project.id, {
                miscDetails: e.target.value,
              })
            }
            placeholder="e.g., React, Node.js, PostgreSQL"
          />
        </div>

        <div className="space-y-3">
          <Achievements
            title="Project Achievements *"
            bulletPoints={project.bulletPoints}
            onAddBulletPoint={() => addBulletPoint(company.id, project.id)}
            onUpdateBulletPoint={(bulletPointId: string, text: string) =>
              updateBulletPoint(company.id, bulletPointId, text, project.id)
            }
            onDeleteBulletPoint={(bulletPointId: string) =>
              deleteBulletPoint(company.id, bulletPointId, project.id)
            }
            canImproveWithAI={canImproveWithAI}
            isAiLoading={isAiLoading}
            onAIImprove={(prompt: string, jobDescription: File | null) =>
              handleAIImprovement(
                company.id,
                project.id,
                prompt,
                jobDescription
              )
            }
            aiSuggestions={project.aiSuggestions}
            renderAchievementsDiff={(aiSuggestions: BulletPoint[]) =>
              renderAchievementsDiff(aiSuggestions, company.id, project.id)
            }
            placeholder="Describe project achievement"
            addBulletPointButtonLabel="Add Achievement"
            validationMessage="At least one project achievement is required"
          />
        </div>
      </CardContent>
    </Card>
  );
}
