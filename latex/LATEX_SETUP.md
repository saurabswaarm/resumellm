# LaTeX Resume Setup Guide

## ✅ Setup Complete!

Your LaTeX environment is now fully configured and ready to use for creating professional resumes.

## 🛠️ What's Been Installed

### MacTeX Distribution
- **Full LaTeX installation** with all packages and fonts
- **pdfLaTeX compiler** for generating PDFs
- **Location**: `/Library/TeX/texbin/pdflatex`

### VS Code Extensions
- **LaTeX Workshop**: Provides syntax highlighting, compilation, and PDF preview
- **Features**: Build on save, error detection, autocomplete

### Template Files Created
- **`resume.tex`**: Professional LaTeX resume template
- **`build_resume.sh`**: Shell script for easy compilation
- **`Makefile`**: Make commands for building and managing files

## 🚀 How to Use

### Method 1: Build Script (Recommended)
```bash
./build_resume.sh
```
This will compile your resume and automatically open the PDF.

### Method 2: Using Make
```bash
make all          # Build the resume
make view         # Open the PDF  
make build-view   # Build and open in one command
make clean        # Clean up auxiliary files
make help         # Show all available commands
```

### Method 3: VS Code LaTeX Workshop
1. Open `resume.tex` in VS Code
2. Press `Cmd+Alt+B` to build
3. Press `Cmd+Alt+V` to view PDF
4. The extension will show compilation errors inline

### Method 4: Direct LaTeX Command
```bash
pdflatex resume.tex
```

## 📝 Customizing Your Resume

The `resume.tex` template includes these sections:
- **Header**: Name, contact information with FontAwesome icons
- **Professional Summary**: Brief career overview
- **Technical Skills**: Programming languages, frameworks, tools
- **Experience**: Work history with achievements
- **Projects**: Personal/professional projects
- **Education**: Academic background
- **Certifications**: Professional credentials

### Key LaTeX Commands for Editing

#### Adding Work Experience
```latex
\resumeSubheading
  {Software Engineer}{June 2022 -- Present}
  {Company Name}{City, State}
  \resumeItemListStart
    \resumeItem{Achievement with quantifiable results}
    \resumeItem{Another accomplishment with metrics}
  \resumeItemListEnd
```

#### Adding Projects
```latex
\resumeProjectHeading
  {\textbf{Project Name} $|$ \emph{React, Node.js, MongoDB}}{2023}
  \resumeItemListStart
    \resumeItem{Project description and impact}
    \resumeItem{Technologies used and challenges solved}
  \resumeItemListEnd
```

## 🎨 Template Features

- **ATS-Optimized**: Machine-readable format for applicant tracking systems
- **Professional Icons**: FontAwesome icons for contact information
- **Clean Typography**: Optimized fonts and spacing
- **Responsive Layout**: Proper margins and section spacing
- **Two-Page Layout**: Fits comfortably on 1-2 pages

## 🔧 File Management

### Generated Files
- **`resume.pdf`**: Your compiled resume (this is what you'll submit)
- **`resume.aux`**: LaTeX auxiliary file (auto-deleted by build script)
- **`resume.log`**: Compilation log (auto-deleted by build script)
- **`resume.out`**: Hyperlink outline file (auto-deleted by build script)

### Source Files
- **`resume.tex`**: Your LaTeX source (edit this file)
- **`build_resume.sh`**: Build script
- **`Makefile`**: Make commands

## 🔍 Tips for Success

### Content Tips
1. **Quantify achievements**: Use numbers, percentages, dollar amounts
2. **Action verbs**: Start bullet points with strong verbs (developed, implemented, optimized)
3. **Keywords**: Include relevant keywords from job descriptions
4. **Consistency**: Maintain consistent formatting and tense

### LaTeX Tips
1. **Compile frequently**: Build after major changes to catch errors early
2. **Check the log**: If compilation fails, check the `.log` file
3. **Use comments**: Add `%` comments in LaTeX for notes
4. **Backup regularly**: Keep your `.tex` file in version control

### Formatting Guidelines
- Keep to 1-2 pages maximum
- Use consistent date formats
- Maintain proper spacing between sections
- Ensure contact information is accurate and professional

## 🆘 Troubleshooting

### Common Issues

**"pdflatex: command not found"**
- Solution: Restart your terminal to refresh the PATH
- Alternative: Use full path `/Library/TeX/texbin/pdflatex resume.tex`

**Compilation errors**
- Check the `.log` file for detailed error messages
- Common issues: missing `}` braces, special characters not escaped
- Use VS Code's LaTeX Workshop for inline error detection

**PDF not updating**
- Ensure you're saving the `.tex` file before compiling
- Clear auxiliary files: `make clean` then rebuild

### Getting Help
- VS Code LaTeX Workshop provides real-time error detection
- LaTeX error messages are detailed in the `.log` file
- Online LaTeX documentation: [Overleaf Documentation](https://www.overleaf.com/learn)

## 🔄 Workflow

1. **Edit** `resume.tex` with your information
2. **Build** using `./build_resume.sh` or `make all`
3. **Review** the generated PDF
4. **Iterate** until satisfied
5. **Submit** the final `resume.pdf`

---

Your LaTeX resume system is now ready! Start by editing `resume.tex` and replacing the placeholder content with your actual information.
