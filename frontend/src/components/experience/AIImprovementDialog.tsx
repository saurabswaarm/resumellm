import { Sparkles, Upload } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AIImprovementDialogProps {
  variant: "improve" | "improve-all";
  onImprove: (prompt: string, jobDescription: File | null) => void;
  isImproving: boolean;
}

export default function AIImprovementDialog({
  variant,
  onImprove,
  isImproving,
}: AIImprovementDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [jobDescription, setJobDescription] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImproveClick = () => {
    onImprove(aiPrompt, jobDescription);
    // The parent component will handle closing the dialog on success
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setAiPrompt("");
      setJobDescription(null);
    }
    setIsOpen(open);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setJobDescription(file);
    }
  };

  const isImproveButtonDisabled =
    (!aiPrompt.trim() && !jobDescription) || isImproving;

  const improveButtonText =
    variant === "improve-all"
      ? isImproving
        ? "Improving All..."
        : "Improve All"
      : isImproving
      ? "Improving..."
      : "Improve";

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant={variant === "improve-all" ? "outline" : "outline"}
          size="sm"
          className={`flex items-center gap-2 ${
            variant === "improve-all"
              ? "bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200"
              : "bg-transparent"
          }`}
        >
          <Sparkles
            className={`h-4 w-4 ${
              variant === "improve-all" ? "text-purple-600" : ""
            }`}
          />
          {variant === "improve-all" ? "Improve All" : "Improve with AI"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {variant === "improve-all"
              ? "Improve All Achievements with AI"
              : "Improve with AI"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {variant === "improve-all" && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800">
                This will improve all key achievements for this company and all
                its projects at once.
              </p>
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="ai-prompt">Improvement Prompt</Label>
            <Textarea
              id="ai-prompt"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g., Make it more quantified and impact-focused for a senior engineering role"
              className="min-h-[80px]"
            />
          </div>
          <div className="space-y-2">
            <Label>Or attach job description</Label>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                Upload File
              </Button>
              {jobDescription && (
                <span className="text-sm text-muted-foreground self-center">
                  {jobDescription.name}
                </span>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleImproveClick}
              disabled={isImproveButtonDisabled}
            >
              {improveButtonText}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
