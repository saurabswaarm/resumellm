import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Calendar, Edit3, FolderOpen, MapPin } from "lucide-react";

export interface BulletPoint {
  id: string;
  text: string;
}

export interface Project {
  id: string;
  name: string;
  timePeriod: string;
  miscDetails?: string;
  bulletPoints: BulletPoint[];
  aiSuggestions?: BulletPoint[];
}

export interface Company {
  id: string;
  name: string;
  designation: string;
  timePeriod: string;
  location: string;
  bulletPoints: BulletPoint[];
  projects: Project[];
  isSaved: boolean;
  aiSuggestions?: BulletPoint[];
}

export interface ExperienceData {
  companies: Company[];
}

interface ExperiencePreviewProps {
  data: ExperienceData;
  onEdit: () => void;
}

export default function ExperiencePreview({
  data,
  onEdit,
}: ExperiencePreviewProps) {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Experience</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={onEdit}
          className="flex items-center gap-2"
        >
          <Edit3 className="h-4 w-4" />
          Edit
        </Button>
      </div>

      <div className="space-y-8">
        {data.companies.map((company, index) => (
          <div key={company.id} className="space-y-4">
            {index > 0 && <Separator />}

            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-xl font-semibold">{company.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {company.timePeriod}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{company.designation}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {company.location}
                </div>
              </div>
            </div>

            <ul className="space-y-2 ml-4">
              {company.bulletPoints
                .filter((bp) => bp.text.trim())
                .map((bulletPoint) => (
                  <li key={bulletPoint.id} className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-2">•</span>
                    <span>{bulletPoint.text}</span>
                  </li>
                ))}
            </ul>

            {company.projects.length > 0 && (
              <div className="space-y-4 ml-4">
                {company.projects.map((project) => (
                  <div
                    key={project.id}
                    className="space-y-2 border-l-2 border-muted pl-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <FolderOpen className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{project.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {project.timePeriod}
                      </div>
                    </div>

                    {project.miscDetails && (
                      <Badge variant="secondary" className="text-xs">
                        {project.miscDetails}
                      </Badge>
                    )}

                    <ul className="space-y-1 ml-4">
                      {project.bulletPoints
                        .filter((bp) => bp.text.trim())
                        .map((bulletPoint) => (
                          <li
                            key={bulletPoint.id}
                            className="flex items-start gap-2"
                          >
                            <span className="text-muted-foreground mt-2">
                              •
                            </span>
                            <span className="text-sm">{bulletPoint.text}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
