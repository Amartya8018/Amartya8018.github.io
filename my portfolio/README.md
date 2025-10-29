Portfolio Website

A clean, modern, and fully responsive portfolio website built with pure HTML, CSS, and JavaScript (no frameworks).

FEATURES

✅ Pure vanilla JavaScript - no frameworks or libraries (except Font Awesome icons)
✅ Fully responsive design for all devices
✅ Smooth section transitions and animations
✅ Sticky sidebar navigation
✅ Keyboard navigation support (arrow keys to switch sections)
✅ Intersection Observer for scroll animations
✅ SEO-friendly semantic HTML
✅ Accessible (ARIA labels, keyboard navigation)
✅ Fast loading and optimized performance
✅ Dark theme with professional color scheme

TECHNOLOGIES

- HTML5 - Semantic markup structure
- CSS3 - Modern styling (Flexbox, animations, transitions)
- Vanilla JavaScript (ES6+) - All interactivity
- Font Awesome 6.4.0 - Icons only

FILE STRUCTURE

portfolio/
├── index.html         # Main HTML structure
├── styles.css         # All CSS styles
├── script.js          # JavaScript functionality
├── README.md          # Documentation (this file)
└── assets/
    ├── resume.pdf     # Your resume (add your own)
    └── images/        # Project screenshots
        ├── project1.jpg
        ├── project2.jpg
        ├── project3.jpg
        └── project4.jpg

QUICK START

Step 1: Download Files
Download all files to your computer and maintain the folder structure.

Step 2: Open in Browser
Simply open index.html in any modern web browser to view the website.

Step 3: Customize Content
Edit index.html to add your personal information, experience, and projects.

Step 4: Add Assets
- Place your resume as assets/resume.pdf
- Add project images to assets/images/

RUNNING LOCALLY WITH A SERVER

For full functionality (especially for loading the resume PDF), run a local development server:

Option 1: Live Server (VS Code - Recommended)
1. Install "Live Server" extension in VS Code
2. Right-click on index.html
3. Select "Open with Live Server"
4. Website opens at http://127.0.0.1:5500

Option 2: Python Server
Navigate to project folder in terminal
cd portfolio

Python 3
python -m http.server 8000

Python 2
python -m SimpleHTTPServer 8000

Then visit http://localhost:8000

Option 3: Node.js http-server
Install globally (one time)
npm install -g http-server

Run in project folder
http-server

Then visit http://localhost:8080

Option 4: PHP Server
php -S localhost:8000

CUSTOMIZATION GUIDE

1. Personal Information

Update Your Name and Title
In index.html, find and edit (around lines 21-25):
<h1 class="name">Your Name</h1>
<h2 class="title">Frontend Developer</h2>
<p class="tagline">I build accessible, pixel-perfect digital experiences for the web.</p>

Update Social Links
In index.html, find the social links section (around lines 54-72) and update the href attributes:
<a href="https://github.com/yourusername" target="_blank">
<a href="https://linkedin.com/in/yourusername" target="_blank">
<a href="https://twitter.com/yourusername" target="_blank">
<a href="mailto:your.email@example.com">

2. About Section

Replace the content in <section id="about"> with your personal story, background, and interests.

Example:
<p class="lead-text">
    Your introductory paragraph here...
</p>

<p>
    More details about your background and experience...
</p>

3. Experience Section

Add your work experience by copying and editing the experience card structure:

<article class="experience-card">
    <div class="card-header">
        <p class="date-range">2024 — Present</p>
    </div>
    <div class="card-content">
        <h3 class="job-title">
            <a href="#" class="job-link">
                Your Job Title · Company Name
                <i class="fas fa-external-link-alt"></i>
            </a>
        </h3>
        <p class="job-description">
            Description of your role and achievements...
        </p>
        <ul class="tech-list">
            <li class="tech-item">React</li>
            <li class="tech-item">JavaScript</li>
            <li class="tech-item">Node.js</li>
        </ul>
    </div>
</article>

Tips:
- Add as many experience cards as needed
- Update dates, job titles, companies, and descriptions
- Modify technology tags to match your tech stack

4. Projects Section

Add your projects with images and descriptions:

<article class="project-card">
    <div class="project-image">
        <img src="assets/images/your-project.jpg" alt="Project Name">
    </div>
    <div class="project-content">
        <h3 class="project-title">
            <a href="https://your-project-link.com" class="project-link">
                Your Project Name
                <i class="fas fa-external-link-alt"></i>
            </a>
        </h3>
        <p class="project-description">
            Description of your project, what it does, and technologies used...
        </p>
        <ul class="tech-list">
            <li class="tech-item">React</li>
            <li class="tech-item">API</li>
        </ul>
    </div>
</article>

Project Images:
- Recommended size: 300x200 pixels
- Format: JPG or PNG
- Save in assets/images/ folder

5. Resume

Adding Your Resume:
1. Export your resume as a PDF file
2. Name it resume.pdf
3. Place it in the assets/ folder
4. The link in the Experience section will automatically work

Resume Link Location:
Look for this in the HTML (around line 180):
<a href="assets/resume.pdf" class="resume-link" target="_blank">
    View Full Résumé <i class="fas fa-arrow-right"></i>
</a>

6. Color Customization

Want to change the color scheme? Edit styles.css:

Current Color Palette:

Background Colors
#0a192f  /* Main dark navy background */
#112240  /* Slightly lighter navy for hover states */
#233554  /* Border and divider colors */

Text Colors
#8892b0  /* Body text (light gray) */
#ccd6f6  /* Headings and important text (lighter gray) */

Accent Color
#64ffda  /* Teal/cyan for links, highlights, and interactive elements */

To Change Colors:
Find these hex codes in styles.css and replace them with your preferred colors throughout the file.

7. Typography Customization

Current Font:
System font stack (uses your device's default fonts)

To Use Google Fonts:
1. Add to <head> in index.html:
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

2. Update in styles.css (line 16):
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

DESIGN FEATURES

Navigation
- Sticky sidebar on desktop
- Active section highlighting
- Smooth transitions between sections
- Keyboard navigation (use arrow keys)
- URL hash updates for bookmarking

Animations
- Fade-in effects when sections load
- Hover effects on cards and links
- Smooth scrolling throughout
- Intersection Observer for scroll-triggered animations

Responsive Design
- Desktop: Full sidebar with sticky navigation
- Tablet: Adjusted layout with horizontal navigation
- Mobile: Stacked layout, touch-friendly

RESPONSIVE BREAKPOINTS

- Desktop: 1025px and above
- Tablet: 641px - 1024px
- Mobile: 640px and below

DEPLOYMENT OPTIONS

GitHub Pages (Free)
1. Create a GitHub repository
2. Push your code to the repository
3. Go to Settings → Pages
4. Select source branch (usually main)
5. Click Save
6. Your site will be live at: https://yourusername.github.io/repository-name

Netlify (Free)
1. Go to netlify.com
2. Sign up/login
3. Drag and drop your project folder
4. Or connect your GitHub repository
5. Site deploys automatically

Vercel (Free)
1. Go to vercel.com
2. Sign up/login
3. Import your GitHub repository
4. Deploy with default settings
5. Site goes live instantly

Traditional Web Hosting
Upload all files via FTP to your web hosting provider (cPanel, etc.)

BROWSER COMPATIBILITY

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

Requirements:
- CSS Grid & Flexbox support
- ES6+ JavaScript support
- IntersectionObserver API

PERFORMANCE TIPS

Optimize Images
- Compress images before adding them
- Use tools like TinyPNG or Squoosh
- Recommended: JPG for photos, PNG for graphics
- Max file size: 200-300KB per image

Minimize External Resources
- Currently uses only Font Awesome icons
- Consider self-hosting icons if needed
- Keep external dependencies minimal

Fast Loading
- No heavy frameworks
- Lightweight CSS and JavaScript
- Optimized animations
- Efficient code structure

FEATURES EXPLAINED

Section Navigation
Click navigation links or use arrow keys to switch between sections smoothly.

Hover Effects
Cards and links have subtle hover effects for better interactivity.

Scroll Animations
Elements fade in as you scroll using Intersection Observer API.

Keyboard Navigation
Use ← → ↑ ↓ arrow keys to navigate between sections.

URL Hash
Each section has a unique URL (e.g., #about, #experience) for easy sharing.

TROUBLESHOOTING

Resume Not Loading
Problem: "ERR_CONNECTION_REFUSED" or file not found
Solution: 
- Make sure you're running a local server (not opening file:// directly)
- Verify resume.pdf exists in assets/ folder
- Check file name matches exactly (case-sensitive)

Navigation Not Working
Problem: Clicking nav links doesn't change sections
Solution:
- Check if script.js is properly linked
- Open browser console (F12) to check for JavaScript errors
- Ensure section IDs match navigation hrefs

Images Not Showing
Problem: Project images appear broken
Solution:
- Verify image files exist in assets/images/
- Check file names and paths match in HTML
- Use placeholder images temporarily: https://via.placeholder.com/300x200

Styling Issues
Problem: Website looks unstyled
Solution:
- Verify styles.css is in the same folder as index.html
- Check the <link> tag in HTML header
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)

BEST PRACTICES

Content
- Keep descriptions concise and impactful
- Use action verbs in experience descriptions
- Highlight achievements with metrics when possible
- Update regularly with new projects and skills

Code
- Keep HTML semantic and accessible
- Use meaningful class names
- Comment complex JavaScript functions
- Validate HTML and CSS regularly

SEO
- Add descriptive meta tags
- Use semantic HTML elements
- Include alt text for images
- Create meaningful page title

CONTRIBUTING

This is a personal portfolio template, but if you have suggestions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

LICENSE

This project is free to use for personal and commercial purposes.

Attribution appreciated but not required!

TIPS FOR SUCCESS

1. Personalize everything - Make it uniquely yours
2. Keep it updated - Add new projects regularly
3. Quality over quantity - Showcase your best work
4. Test on devices - Check mobile, tablet, and desktop
5. Get feedback - Ask others to review your portfolio
6. Optimize images - Keep file sizes small
7. Proofread content - Check for typos and grammar
8. Use real projects - Replace placeholder content with your work

SUPPORT & CONTACT

If you have questions or need help:

- Email: your.email@example.com
- GitHub: github.com/yourusername
- LinkedIn: linkedin.com/in/yourusername
- Twitter: @yourusername

LEARNING RESOURCES

Want to learn more about the technologies used?

- HTML: developer.mozilla.org/en-US/docs/Web/HTML
- CSS: developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript: developer.mozilla.org/en-US/docs/Web/JavaScript
- Web Accessibility: w3.org/WAI/

ACKNOWLEDGMENTS

- Design inspiration from modern portfolio websites
- Built with modern web standards
- Focused on accessibility and performance
- Community feedback and best practices

Built with ❤️ using vanilla HTML, CSS, and JavaScript

No frameworks. No dependencies. Just pure web technologies.

Version History

- v1.0 (2025) - Initial release with full features

Thank you for using this portfolio template!

Good luck with your portfolio! 🚀
