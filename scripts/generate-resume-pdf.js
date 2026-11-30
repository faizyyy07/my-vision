const fs = require('fs');
const path = require('path');

function escapePdfText(str) {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

class SimplePdfBuilder {
  constructor(width = 595.28, height = 841.89) {
    this.width = width;
    this.height = height;
    this.pages = [];
    this.currentPageOps = [];
  }

  addPage() {
    if (this.currentPageOps.length > 0) {
      this.pages.push(this.currentPageOps);
      this.currentPageOps = [];
    }
  }

  text(str, x, y, font = '/F1', size = 10, color = [0.1, 0.1, 0.1]) {
    const [r, g, b] = color;
    this.currentPageOps.push(
      `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg BT ${font} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdfText(str)}) Tj ET`
    );
  }

  line(x1, y1, x2, y2, color = [0.48, 0.1, 0.23], lineWidth = 1) {
    const [r, g, b] = color;
    this.currentPageOps.push(
      `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG ${lineWidth} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`
    );
  }

  rect(x, y, w, h, strokeColor = [0.85, 0.85, 0.85], fillColor = [0.97, 0.97, 0.97]) {
    const [sr, sg, sb] = strokeColor;
    const [fr, fg, fb] = fillColor;
    this.currentPageOps.push(
      `${sr.toFixed(3)} ${sg.toFixed(3)} ${sb.toFixed(3)} RG ${fr.toFixed(3)} ${fg.toFixed(3)} ${fb.toFixed(3)} rg 0.75 w ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re B`
    );
  }

  build() {
    if (this.currentPageOps.length > 0) {
      this.pages.push(this.currentPageOps);
      this.currentPageOps = [];
    }

    const objects = [];
    const addObject = (content) => {
      objects.push(content);
      return objects.length; // 1-based index
    };

    // 1: Catalog (will point to Pages at obj 2)
    const catalogObj = addObject('<< /Type /Catalog /Pages 2 0 R >>');
    
    // We will placeholder obj 2 for Pages
    const pagesObjNum = addObject(''); // placeholder

    // Fonts: F1 = Helvetica-Bold, F2 = Helvetica, F3 = Helvetica-Oblique
    const fontBold = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
    const fontRegular = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const fontItalic = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>');

    const pageObjNums = [];

    for (const pageOps of this.pages) {
      const streamContent = pageOps.join('\n');
      const streamLen = Buffer.byteLength(streamContent, 'utf8');
      
      const contentsObj = addObject(
        `<< /Length ${streamLen} >>\nstream\n${streamContent}\nendstream`
      );

      const pageObj = addObject(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${this.width} ${this.height}] /Contents ${contentsObj} 0 R /Resources << /Font << /F1 ${fontBold} 0 R /F2 ${fontRegular} 0 R /F3 ${fontItalic} 0 R >> >> >>`
      );
      pageObjNums.push(pageObj);
    }

    // Now update Pages object (obj 2)
    objects[1] = `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`;

    // Serialize PDF
    let out = '%PDF-1.4\n';
    const offsets = [];

    for (let i = 0; i < objects.length; i++) {
      offsets.push(Buffer.byteLength(out, 'utf8'));
      out += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    }

    const startXref = Buffer.byteLength(out, 'utf8');
    out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const off of offsets) {
      out += `${off.toString().padStart(10, '0')} 00000 n \n`;
    }

    out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF\n`;
    return Buffer.from(out, 'utf8');
  }
}

// Generate Mohammed Faiz Complete Resume
const doc = new SimplePdfBuilder(595.28, 841.89);

const MAROON = [0.478, 0.098, 0.231]; // #7A193B
const DARK = [0.12, 0.12, 0.12];
const MUTED = [0.38, 0.38, 0.40];
const ACCENT = [0.88, 0.11, 0.28];

// ──────────────────────────────────────────────
// PAGE 1
// ──────────────────────────────────────────────
doc.addPage();

// Header
doc.text('MOHAMMED FAIZ', 40, 805, '/F1', 22, MAROON);
doc.text('Computer Science Engineering Student | Full Stack Developer | AI Builder', 40, 788, '/F1', 9.5, DARK);

doc.text('Bengaluru, Karnataka, India  |  +91 9663404058  |  lotiyafaiz@gmail.com', 40, 772, '/F2', 8.5, MUTED);
doc.text('Portfolio: faizlotiya.tech  |  GitHub: github.com/faizyyy07  |  LinkedIn: linkedin.com/in/mohammed-faiz-827033291', 40, 759, '/F2', 8.5, MUTED);

doc.line(40, 748, 555, 748, MAROON, 1.5);

// Section 1: Professional Summary
doc.text('01. PROFESSIONAL SUMMARY', 40, 734, '/F1', 10, MAROON);
doc.line(40, 728, 555, 728, MAROON, 0.5);

doc.text(
  'Computer Science Engineering student with hands-on experience in full-stack web applications, RESTful backend systems, and applied',
  40, 715, '/F2', 8.5, DARK
);
doc.text(
  'computer vision. Skilled in designing scalable web architectures, secure JWT authentication workflows, and cloud deployments on Vercel.',
  40, 703, '/F2', 8.5, DARK
);
doc.text(
  'Experienced with Agentic AI, LangChain, RAG systems, and modern software engineering best practices. Strong algorithmic foundations in',
  40, 691, '/F2', 8.5, DARK
);
doc.text(
  'Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, and Computer Networks.',
  40, 679, '/F2', 8.5, DARK
);

// Section 2: Education
doc.text('02. EDUCATION', 40, 658, '/F1', 10, MAROON);
doc.line(40, 652, 555, 652, MAROON, 0.5);

doc.text('Bachelor of Engineering (B.E.) in Computer Science & Engineering', 40, 638, '/F1', 9.5, DARK);
doc.text('2023 - 2027 (Expected)', 455, 638, '/F1', 8.5, MAROON);
doc.text('AMC Engineering College | Visvesvaraya Technological University (VTU), Bengaluru', 40, 626, '/F2', 8.5, MUTED);
doc.text('Relevant Coursework: DSA, Design & Analysis of Algorithms, DBMS, Operating Systems, Computer Networks, Compilers,', 40, 614, '/F2', 8.2, DARK);
doc.text('Artificial Intelligence, Object-Oriented Programming (OOP), Cloud Computing architectures.', 40, 603, '/F2', 8.2, DARK);

// Section 3: Technical Skills
doc.text('03. TECHNICAL SKILLS', 40, 584, '/F1', 10, MAROON);
doc.line(40, 578, 555, 578, MAROON, 0.5);

// 6 Skill boxes in grid
doc.rect(40, 528, 250, 42);
doc.text('PROGRAMMING LANGUAGES', 48, 558, '/F1', 8, MAROON);
doc.text('Java, Python, C, C++, JavaScript (ES6+), TypeScript, SQL', 48, 542, '/F2', 8, DARK);

doc.rect(305, 528, 250, 42);
doc.text('FRONTEND & MOBILE', 313, 558, '/F1', 8, MAROON);
doc.text('React.js, Next.js (App Router), React Native, Tailwind CSS, HTML5, CSS3', 313, 542, '/F2', 8, DARK);

doc.rect(40, 476, 250, 42);
doc.text('BACKEND & DATABASES', 48, 506, '/F1', 8, MAROON);
doc.text('Node.js, Express.js, RESTful APIs, GraphQL, MongoDB Atlas, MySQL, JWT', 48, 490, '/F2', 8, DARK);

doc.rect(305, 476, 250, 42);
doc.text('ARTIFICIAL INTELLIGENCE', 313, 506, '/F1', 8, MAROON);
doc.text('Computer Vision (OpenCV, MediaPipe), Agentic AI, RAG, LangChain, MCP', 313, 490, '/F2', 8, DARK);

doc.rect(40, 424, 250, 42);
doc.text('DEVOPS & CLOUD', 48, 454, '/F1', 8, MAROON);
doc.text('AWS, Docker, Kubernetes, Jenkins CI/CD, Git, GitHub, Postman, Vercel', 48, 438, '/F2', 8, DARK);

doc.rect(305, 424, 250, 42);
doc.text('ENGINEERING FOUNDATIONS', 313, 454, '/F1', 8, MAROON);
doc.text('DSA, System Design (HLD/LLD), Database Normalization, Microservices', 313, 438, '/F2', 8, DARK);

// Section 4: Featured Projects
doc.text('04. FEATURED PROJECTS', 40, 400, '/F1', 10, MAROON);
doc.line(40, 394, 555, 394, MAROON, 0.5);

// Project 1: SignBridge
doc.text('SignBridge - Real-Time Sign Language Gesture Recognition', 40, 378, '/F1', 9.5, DARK);
doc.text('Python | OpenCV | MediaPipe | TensorFlow', 360, 378, '/F1', 8, MAROON);
doc.text('- Engineered a real-time computer vision system to bridge communication barriers for deaf and hard-of-hearing individuals.', 48, 364, '/F2', 8.2, DARK);
doc.text('- Tracks 21 continuous 3D hand keypoints via MediaPipe and OpenCV, classifying gestures with sub-20ms inference latency.', 48, 352, '/F2', 8.2, DARK);
doc.text('- Integrated real-time natural language text translation synchronized with client-side speech synthesis audio feedback.', 48, 340, '/F2', 8.2, DARK);

// Project 2: CSE Faculty Feedback System
doc.text('CSE Faculty Evaluation & Feedback Management System', 40, 318, '/F1', 9.5, DARK);
doc.text('Node.js | Express.js | MongoDB Atlas | JWT', 355, 318, '/F1', 8, MAROON);
doc.text('- Architected a confidential academic feedback and evaluation platform for departmental faculty performance tracking.', 48, 304, '/F2', 8.2, DARK);
doc.text('- Implemented secure JWT session tokens with strict role-based access control, eliminating paper-based feedback vulnerabilities.', 48, 292, '/F2', 8.2, DARK);
doc.text('- Built MongoDB aggregation pipelines computing department-wide percentiles, metrics, and automated accreditation reports.', 48, 280, '/F2', 8.2, DARK);

// Project 3: Vizilti
doc.text('Vizilti - Commercial Salon & Studio Web Platform', 40, 258, '/F1', 9.5, DARK);
doc.text('Next.js | React | Tailwind CSS | WhatsApp API', 345, 258, '/F1', 8, MAROON);
doc.text('- Designed and deployed a responsive commercial web solution for a styling studio client in Bengaluru on Vercel.', 48, 244, '/F2', 8.2, DARK);
doc.text('- Integrated automated WhatsApp appointment dispatch flows, transforming static contact forms into high-conversion bookings.', 48, 232, '/F2', 8.2, DARK);
doc.text('- Optimized responsive UI galleries and Google Maps geolocation routing, achieving sub-second mobile page load performance.', 48, 220, '/F2', 8.2, DARK);

// Project 4: Stryde
doc.text('Stryde - Smart Assistive Movement Cane (Ideathon Prototype)', 40, 198, '/F1', 9.5, DARK);
doc.text('Embedded C++ | Sensors | Haptics', 400, 198, '/F1', 8, MAROON);
doc.text('- Conceptualized an intelligent assistive mobility wearable and cane for visually impaired individuals in an engineering ideathon.', 48, 184, '/F2', 8.2, DARK);
doc.text('- Architected ultrasonic distance echo polling (HC-SR04) and IMU tilt detection with non-auditory haptic alert vibration profiles.', 48, 172, '/F2', 8.2, DARK);
doc.text('- Successfully presented and defended system architecture, sensor telemetry, and hardware testing before faculty evaluators.', 48, 160, '/F2', 8.2, DARK);

// Section 5: Experience
doc.text('05. WORK EXPERIENCE', 40, 138, '/F1', 10, MAROON);
doc.line(40, 132, 555, 132, MAROON, 0.5);

doc.text('Freelance Software Developer', 40, 118, '/F1', 9, DARK);
doc.text('2024 - Present | Bengaluru', 440, 118, '/F1', 8, MAROON);
doc.text('- Built custom web solutions for local business clients, conducting requirements analysis, UI prototyping, and production releases.', 48, 106, '/F2', 8.2, DARK);
doc.text('- Engineered responsive Next.js frontends with automated WhatsApp booking dispatch and responsive catalog routing.', 48, 94, '/F2', 8.2, DARK);
doc.text('- Optimized core web vitals and multi-device performance, consistently delivering sub-second page loads.', 48, 82, '/F2', 8.2, DARK);

doc.text('Languages: English (Fluent), Hindi (Fluent), Gujarati (Native), Kannada (Conversational)', 40, 52, '/F1', 8, MUTED);

// Write out to public/resume.pdf
const pdfBytes = doc.build();
const outPath = path.join(__dirname, '..', 'public', 'resume.pdf');
fs.writeFileSync(outPath, pdfBytes);
console.log('Successfully wrote complete resume PDF to:', outPath, 'Bytes:', pdfBytes.length);
