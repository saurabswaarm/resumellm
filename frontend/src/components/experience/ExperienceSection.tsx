import { Eye, Plus, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import ExperiencePreview from "./ExperiencePreview";
import type {
  BulletPoint,
  Company,
  ExperienceData,
  Project,
} from "./ExperiencePreview";
import AIImprovementDialog from "./AIImprovementDialog";
import CollapsedCompanyCard from "./CollapsedCompanyCard";
import CompanyEditCardHeader from "./CompanyEditCardHeader";
import CompanyForm from "./CompanyForm";

const mockData: ExperienceData = {
  companies: [
    {
      id: "1",
      name: "TechCorp Inc.",
      designation: "Senior Software Engineer",
      timePeriod: "Jan 2022 - Present",
      location: "San Francisco, CA",
      bulletPoints: [
        {
          id: "bp1",
          text: "Led development of microservices architecture serving 10M+ users",
        },
        {
          id: "bp2",
          text: "Mentored 5 junior developers and improved team productivity by 40%",
        },
      ],
      projects: [
        {
          id: "p1",
          name: "Payment Gateway Integration",
          timePeriod: "Mar 2023 - Aug 2023",
          miscDetails: "React, Node.js, PostgreSQL",
          bulletPoints: [
            {
              id: "pbp1",
              text: "Integrated Stripe and PayPal payment systems",
            },
            { id: "pbp2", text: "Reduced payment processing time by 60%" },
          ],
        },
      ],
      isSaved: true,
    },
    {
      id: "2",
      name: "StartupXYZ",
      designation: "Full Stack Developer",
      timePeriod: "Jun 2020 - Dec 2021",
      location: "Remote",
      bulletPoints: [
        {
          id: "bp3",
          text: "Built and deployed 3 web applications from scratch",
        },
        {
          id: "bp4",
          text: "Implemented CI/CD pipelines reducing deployment time by 80%",
        },
      ],
      projects: [],
      isSaved: false,
    },
  ],
};

const mockAIImprovement = (): BulletPoint[] => {
  return [
    {
      id: "ai-1",
      text: "Spearheaded the development of a new feature that increased user engagement by 20%.",
    },
    {
      id: "ai-2",
      text: "Optimized database queries, resulting in a 50% reduction in API response times.",
    },
    {
      id: "ai-3",
      text: "Mentored junior engineers, improving team productivity and code quality.",
    },
  ];
};

export default function ExperienceSection() {
  const [mode, setMode] = useState<"preview" | "edit">("preview");
  const [data, setData] = useState<ExperienceData>(mockData);
  const [collapsedCompanies, setCollapsedCompanies] = useState<Set<string>>(
    new Set()
  );
  const [newlyAddedCompany, setNewlyAddedCompany] = useState<string | null>(
    null
  );
  const [isAiLoading, setIsAiLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const addCompany = () => {
    const newCompany: Company = {
      id: Date.now().toString(),
      name: "",
      designation: "",
      timePeriod: "",
      location: "",
      bulletPoints: [{ id: Date.now().toString(), text: "" }],
      projects: [],
      isSaved: false,
    };
    setData((prev) => ({
      companies: [...prev.companies, newCompany],
    }));
    setNewlyAddedCompany(newCompany.id);
    setCollapsedCompanies((prev) => {
      const newSet = new Set(prev);
      newSet.delete(newCompany.id);
      return newSet;
    });
  };

  useEffect(() => {
    if (newlyAddedCompany && containerRef.current) {
      const newCompanyElement = containerRef.current.querySelector(
        `[data-company-id="${newlyAddedCompany}"]`
      );
      if (newCompanyElement) {
        newCompanyElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
        setNewlyAddedCompany(null);
      }
    }
  }, [newlyAddedCompany, data.companies]);

  const updateCompany = (companyId: string, updates: Partial<Company>) => {
    setData((prev) => ({
      companies: prev.companies.map((company) =>
        company.id === companyId
          ? { ...company, ...updates, isSaved: false }
          : company
      ),
    }));
  };

  const saveCompany = (companyId: string) => {
    setData((prev) => ({
      companies: prev.companies.map((company) =>
        company.id === companyId ? { ...company, isSaved: true } : company
      ),
    }));
  };

  const deleteCompany = (companyId: string) => {
    setData((prev) => ({
      companies: prev.companies.filter((company) => company.id !== companyId),
    }));
  };

  const addBulletPoint = (companyId: string, projectId?: string) => {
    const newBulletPoint: BulletPoint = {
      id: Date.now().toString(),
      text: "",
    };

    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId
                  ? {
                      ...project,
                      bulletPoints: [...project.bulletPoints, newBulletPoint],
                    }
                  : project
              ),
              isSaved: false,
            };
          } else {
            return {
              ...company,
              bulletPoints: [...company.bulletPoints, newBulletPoint],
              isSaved: false,
            };
          }
        }
        return company;
      }),
    }));
  };

  const updateBulletPoint = (
    companyId: string,
    bulletPointId: string,
    text: string,
    projectId?: string
  ) => {
    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId
                  ? {
                      ...project,
                      bulletPoints: project.bulletPoints.map((bp) =>
                        bp.id === bulletPointId ? { ...bp, text } : bp
                      ),
                    }
                  : project
              ),
              isSaved: false,
            };
          } else {
            return {
              ...company,
              bulletPoints: company.bulletPoints.map((bp) =>
                bp.id === bulletPointId ? { ...bp, text } : bp
              ),
              isSaved: false,
            };
          }
        }
        return company;
      }),
    }));
  };

  const updateAISuggestion = (
    companyId: string,
    suggestionId: string,
    text: string,
    projectId?: string
  ) => {
    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId && project.aiSuggestions
                  ? {
                      ...project,
                      aiSuggestions: project.aiSuggestions.map((suggestion) =>
                        suggestion.id === suggestionId
                          ? { ...suggestion, text }
                          : suggestion
                      ),
                    }
                  : project
              ),
            };
          } else if (company.aiSuggestions) {
            return {
              ...company,
              aiSuggestions: company.aiSuggestions.map((suggestion) =>
                suggestion.id === suggestionId
                  ? { ...suggestion, text }
                  : suggestion
              ),
            };
          }
        }
        return company;
      }),
    }));
  };

  const deleteBulletPoint = (
    companyId: string,
    bulletPointId: string,
    projectId?: string
  ) => {
    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId
                  ? {
                      ...project,
                      bulletPoints: project.bulletPoints.filter(
                        (bp) => bp.id !== bulletPointId
                      ),
                    }
                  : project
              ),
              isSaved: false,
            };
          } else {
            return {
              ...company,
              bulletPoints: company.bulletPoints.filter(
                (bp) => bp.id !== bulletPointId
              ),
              isSaved: false,
            };
          }
        }
        return company;
      }),
    }));
  };

  const addProject = (companyId: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "",
      timePeriod: "",
      miscDetails: "",
      bulletPoints: [{ id: Date.now().toString(), text: "" }],
    };

    setData((prev) => ({
      companies: prev.companies.map((company) =>
        company.id === companyId
          ? {
              ...company,
              projects: [...company.projects, newProject],
              isSaved: false,
            }
          : company
      ),
    }));
  };

  const updateProject = (
    companyId: string,
    projectId: string,
    updates: Partial<Project>
  ) => {
    setData((prev) => ({
      companies: prev.companies.map((company) =>
        company.id === companyId
          ? {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId ? { ...project, ...updates } : project
              ),
              isSaved: false,
            }
          : company
      ),
    }));
  };

  const deleteProject = (companyId: string, projectId: string) => {
    setData((prev) => ({
      companies: prev.companies.map((company) =>
        company.id === companyId
          ? {
              ...company,
              projects: company.projects.filter((p) => p.id !== projectId),
              isSaved: false,
            }
          : company
      ),
    }));
  };

  const validateCompany = (company: Company): boolean => {
    return !!(
      company.name.trim() &&
      company.designation.trim() &&
      company.timePeriod.trim() &&
      company.location.trim() &&
      company.bulletPoints.some((bp) => bp.text.trim())
    );
  };

  const toggleCompanyCollapse = (companyId: string) => {
    setCollapsedCompanies((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(companyId)) {
        newSet.delete(companyId);
      } else {
        newSet.add(companyId);
      }
      return newSet;
    });
  };

  const isCompanyCollapsed = (companyId: string) => {
    return collapsedCompanies.has(companyId);
  };

  const handleAIImprovement = async (
    companyId: string,
    projectId: string | undefined,
    prompt: string,
    jobDescription: File | null
  ) => {
    const company = data.companies.find((c) => c.id === companyId);
    if (!company) return;

    if (projectId) {
      const project = company.projects.find((p) => p.id === projectId);
      if (!project) return;
    }

    setIsAiLoading(true);
    console.log("AI Improvement params:", { prompt, jobDescription });

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const suggestions = mockAIImprovement();

    setData((prev) => ({
      companies: prev.companies.map((c) => {
        if (c.id === companyId) {
          if (projectId) {
            return {
              ...c,
              projects: c.projects.map((p) =>
                p.id === projectId ? { ...p, aiSuggestions: suggestions } : p
              ),
            };
          } else {
            return { ...c, aiSuggestions: suggestions };
          }
        }
        return c;
      }),
    }));

    setIsAiLoading(false);
  };

  const acceptAISuggestions = (companyId: string, projectId?: string) => {
    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId && project.aiSuggestions
                  ? {
                      ...project,
                      bulletPoints: project.aiSuggestions,
                      aiSuggestions: undefined,
                    }
                  : project
              ),
            };
          } else if (company.aiSuggestions) {
            return {
              ...company,
              bulletPoints: company.aiSuggestions,
              aiSuggestions: undefined,
            };
          }
        }
        return company;
      }),
    }));
  };

  const rejectAISuggestions = (companyId: string, projectId?: string) => {
    setData((prev) => ({
      companies: prev.companies.map((company) => {
        if (company.id === companyId) {
          if (projectId) {
            return {
              ...company,
              projects: company.projects.map((project) =>
                project.id === projectId
                  ? { ...project, aiSuggestions: undefined }
                  : project
              ),
            };
          } else {
            return { ...company, aiSuggestions: undefined };
          }
        }
        return company;
      }),
    }));
  };

  const handleCompanyLevelAIImprovement = async (
    companyId: string,
    prompt: string,
    jobDescription: File | null
  ) => {
    const company = data.companies.find((c) => c.id === companyId);
    if (!company) return;

    setIsAiLoading(true);
    console.log("Company-level AI Improvement params:", {
      prompt,
      jobDescription,
    });

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Improve company achievements
    const companySuggestions = mockAIImprovement();

    // Improve all project achievements
    const projectSuggestions = company.projects.map((project) => ({
      projectId: project.id,
      suggestions: mockAIImprovement(),
    }));

    setData((prev) => ({
      companies: prev.companies.map((c) => {
        if (c.id === companyId) {
          return {
            ...c,
            aiSuggestions: companySuggestions,
            projects: c.projects.map((project) => {
              const projectSuggestion = projectSuggestions.find(
                (ps) => ps.projectId === project.id
              );
              return projectSuggestion
                ? { ...project, aiSuggestions: projectSuggestion.suggestions }
                : project;
            }),
          };
        }
        return c;
      }),
    }));

    setIsAiLoading(false);
  };

  const renderAchievementsDiff = (
    aiSuggestions: BulletPoint[],
    companyId: string,
    projectId?: string
  ) => {
    return (
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="font-medium text-blue-900">AI Suggestions</span>
          </div>
          <div className="flex items-center gap-2">
            <AIImprovementDialog
              variant="improve"
              onImprove={(prompt, jobDescription) =>
                handleAIImprovement(
                  companyId,
                  projectId,
                  prompt,
                  jobDescription
                )
              }
              isImproving={isAiLoading}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => rejectAISuggestions(companyId, projectId)}
            >
              Reject
            </Button>
            <Button
              size="sm"
              onClick={() => acceptAISuggestions(companyId, projectId)}
            >
              Accept All
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            AI Suggestions (Editable)
          </h4>
          <div className="space-y-2">
            {aiSuggestions.map((suggestion, index) => (
              <div
                key={suggestion.id}
                className="p-3 bg-green-50 border border-green-200 rounded-md"
              >
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1 text-sm flex-shrink-0">
                    {index + 1}.
                  </span>
                  <Textarea
                    value={suggestion.text}
                    onChange={(e) =>
                      updateAISuggestion(
                        companyId,
                        suggestion.id,
                        e.target.value,
                        projectId
                      )
                    }
                    className="flex-1 min-h-[60px] text-sm border-0 bg-transparent p-0 resize-none focus-visible:ring-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (mode === "preview") {
    return <ExperiencePreview data={data} onEdit={() => setMode("edit")} />;
  }

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Experience - Edit Mode</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setMode("preview");
            }}
            className="flex items-center gap-2"
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button
            size="sm"
            onClick={addCompany}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Company
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {data.companies.map((company) => {
          const isCollapsed = isCompanyCollapsed(company.id);
          const isValid = validateCompany(company);
          const canImproveWithAI = isValid; // Remove dependency on company.isSaved

          if (isCollapsed) {
            return (
              <CollapsedCompanyCard
                key={company.id}
                company={company}
                isValid={isValid}
                canImproveWithAI={canImproveWithAI}
                isAiLoading={isAiLoading}
                onToggleCollapse={toggleCompanyCollapse}
                onDelete={deleteCompany}
                onAIImprovement={handleCompanyLevelAIImprovement}
              />
            );
          }

          return (
            <Card
              key={company.id}
              className="relative"
              data-company-id={company.id}
            >
              <CompanyEditCardHeader
                company={company}
                canImproveWithAI={canImproveWithAI}
                isAiLoading={isAiLoading}
                onToggleCollapse={toggleCompanyCollapse}
                onDelete={deleteCompany}
                onAIImprovement={handleCompanyLevelAIImprovement}
                onSave={saveCompany}
                isValid={isValid}
              />
              <CompanyForm
                company={company}
                isValid={isValid}
                isAiLoading={isAiLoading}
                canImproveWithAI={canImproveWithAI}
                updateCompany={updateCompany}
                addBulletPoint={addBulletPoint}
                updateBulletPoint={updateBulletPoint}
                deleteBulletPoint={deleteBulletPoint}
                addProject={addProject}
                updateProject={updateProject}
                deleteProject={deleteProject}
                handleAIImprovement={handleAIImprovement}
                renderAchievementsDiff={renderAchievementsDiff}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
