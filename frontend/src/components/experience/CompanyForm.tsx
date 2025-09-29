import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { BulletPoint, Company, Project } from "./ExperiencePreview";
import Achievements from "./Achievements";
import ProjectForm from "./ProjectForm";

interface CompanyFormProps {
  company: Company;
  isValid: boolean;
  isAiLoading: boolean;
  canImproveWithAI: boolean;
  updateCompany: (companyId: string, updates: Partial<Company>) => void;
  addBulletPoint: (companyId: string) => void;
  updateBulletPoint: (
    companyId: string,
    bulletPointId: string,
    text: string
  ) => void;
  deleteBulletPoint: (companyId: string, bulletPointId: string) => void;
  addProject: (companyId: string) => void;
  updateProject: (
    companyId: string,
    projectId: string,
    updates: Partial<Project>
  ) => void;
  deleteProject: (companyId: string, projectId: string) => void;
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

export default function CompanyForm({
  company,
  isValid,
  isAiLoading,
  canImproveWithAI,
  updateCompany,
  addBulletPoint,
  updateBulletPoint,
  deleteBulletPoint,
  addProject,
  updateProject,
  deleteProject,
  handleAIImprovement,
  renderAchievementsDiff,
}: CompanyFormProps) {
  return (
    <CardContent className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`company-name-${company.id}`}>Company Name *</Label>
          <Input
            id={`company-name-${company.id}`}
            value={company.name}
            onChange={(e) =>
              updateCompany(company.id, { name: e.target.value })
            }
            placeholder="Enter company name"
            className={!company.name.trim() ? "border-destructive" : ""}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`designation-${company.id}`}>Designation *</Label>
          <Input
            id={`designation-${company.id}`}
            value={company.designation}
            onChange={(e) =>
              updateCompany(company.id, {
                designation: e.target.value,
              })
            }
            placeholder="Enter your designation"
            className={!company.designation.trim() ? "border-destructive" : ""}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`time-period-${company.id}`}>Time Period *</Label>
          <Input
            id={`time-period-${company.id}`}
            value={company.timePeriod}
            onChange={(e) =>
              updateCompany(company.id, {
                timePeriod: e.target.value,
              })
            }
            placeholder="e.g., Jan 2022 - Present"
            className={!company.timePeriod.trim() ? "border-destructive" : ""}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`location-${company.id}`}>Location *</Label>
          <Input
            id={`location-${company.id}`}
            value={company.location}
            onChange={(e) =>
              updateCompany(company.id, { location: e.target.value })
            }
            placeholder="e.g., San Francisco, CA"
            className={!company.location.trim() ? "border-destructive" : ""}
          />
        </div>
      </div>

      <div className="space-y-4">
        <Achievements
          title="Key Achievements *"
          bulletPoints={company.bulletPoints}
          onAddBulletPoint={() => addBulletPoint(company.id)}
          onUpdateBulletPoint={(bulletPointId: string, text: string) =>
            updateBulletPoint(company.id, bulletPointId, text)
          }
          onDeleteBulletPoint={(bulletPointId: string) =>
            deleteBulletPoint(company.id, bulletPointId)
          }
          canImproveWithAI={canImproveWithAI}
          isAiLoading={isAiLoading}
          onAIImprove={(prompt: string, jobDescription: File | null) =>
            handleAIImprovement(company.id, undefined, prompt, jobDescription)
          }
          aiSuggestions={company.aiSuggestions}
          renderAchievementsDiff={(aiSuggestions: BulletPoint[]) =>
            renderAchievementsDiff(aiSuggestions, company.id)
          }
          placeholder="Describe your achievement or responsibility"
          validationMessage="At least one achievement is required"
        />
      </div>

      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base font-medium">Projects (Optional)</Label>
          <Button
            variant="outline"
            size="sm"
            onClick={() => addProject(company.id)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>

        {company.projects.map((project) => (
          <ProjectForm
            key={project.id}
            company={company}
            project={project}
            isAiLoading={isAiLoading}
            canImproveWithAI={canImproveWithAI}
            updateProject={updateProject}
            deleteProject={deleteProject}
            addBulletPoint={addBulletPoint}
            updateBulletPoint={updateBulletPoint}
            deleteBulletPoint={deleteBulletPoint}
            handleAIImprovement={handleAIImprovement}
            renderAchievementsDiff={renderAchievementsDiff}
          />
        ))}
      </div>

      {!isValid && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
          <p className="text-sm text-destructive font-medium">
            Please fill in all required fields and add at least one achievement.
          </p>
        </div>
      )}
    </CardContent>
  );
}
