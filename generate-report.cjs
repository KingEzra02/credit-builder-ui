const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ margin: 40, size: 'A4' });
const output = fs.createWriteStream('CreditBuilder_AWS_Deployment_Report.pdf');
doc.pipe(output);

// Helper styles
const primaryColor = '#1e3a8a';
const secondaryColor = '#334155';
const accentColor = '#047857';

// Header / Title
doc.fontSize(20).fillColor(primaryColor).text('Credit Builder - AWS Deployment & Incident Report', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(10).fillColor(secondaryColor).text(`Date: ${new Date().toLocaleDateString()} | Author: Ezra Magagane`, { align: 'center' });
doc.moveDown(1.5);

// Section 1: Overview
doc.fontSize(14).fillColor(primaryColor).text('1. Project & System Overview');
doc.fontSize(10).fillColor('#000000');
doc.text('• Application: Full-stack Fintech Credit-Builder Application');
doc.text('• Architecture: Spring Boot 3 (Java 17), React + Vite (Tailwind CSS), PostgreSQL, Nginx');
doc.text('• Cloud Hosting: AWS EC2 (Ubuntu LTS)');
doc.text('• Elastic Public IP: 13.247.61.55');
doc.text('• Final Status: 100% Operational & Verified in Production');
doc.moveDown(1.2);

// Section 2: Architecture Setup
doc.fontSize(14).fillColor(primaryColor).text('2. Production Architecture & Routing');
doc.fontSize(10).fillColor('#000000');
doc.text('• Frontend: Built static SPA hosted at /var/www/credit-builder and served via Nginx (Port 80).');
doc.text('• Backend API: Spring Boot JAR managed as a systemd background service (credit-builder.service) running on localhost:8080.');
doc.text('• Database: Local PostgreSQL instance on port 5432 with dedicated credit_builder_db database.');
doc.text('• Nginx Reverse Proxy: Routes / to static web assets and proxies /api/* requests to the backend.');
doc.moveDown(1.2);

// Section 3: Step-by-Step Deployment Log
doc.fontSize(14).fillColor(primaryColor).text('3. Step-by-Step Deployment Execution');
doc.fontSize(10).fillColor('#000000');

const steps = [
  'Phase 1: AWS Infrastructure Provisioning - Launched Ubuntu EC2 instance, attached Elastic IP 13.247.61.55, and configured Security Group inbound ports (22, 80, 8080).',
  'Phase 2: Server Environment Preparation - Installed OpenJDK 17, PostgreSQL, and Nginx on the server via apt.',
  'Phase 3: Database Configuration - Initialized credit_builder_db, updated postgres user credentials, and granted full database privileges.',
  'Phase 4: Frontend Responsiveness & Modal Fixes - Resolved UI clipping on TransactionsPage.tsx by centering the container (max-w-lg), enforcing z-index (z-50), and adding bottom scroll padding (pb-32) to prevent BottomNav overlap.',
  'Phase 5: Local Production Packaging - Compiled frontend assets (npm run build) and packaged backend executable (mvnw.cmd clean package -DskipTests).',
  'Phase 6: Artifact Uploads - Transferred app.jar and dist/ directory securely to EC2 via SCP.',
  'Phase 7: Systemd Daemon Setup - Created /etc/systemd/system/credit-builder.service with automated recovery and environment parameters.',
  'Phase 8: Nginx Web Server & Proxy - Configured /etc/nginx/sites-available/credit-builder to serve SPA routing and reverse-proxy API endpoints.'
];

steps.forEach(step => {
  doc.text(`• ${step}`, { paragraphGap: 4 });
});
doc.moveDown(1.2);

// Section 4: Incident & Troubleshooting Log
doc.addPage();
doc.fontSize(14).fillColor(primaryColor).text('4. Incident & Troubleshooting Log');
doc.moveDown(0.5);

const incidents = [
  {
    issue: 'SSH Permission Error (Windows ACLs): "Permissions 0644 for key are too open"',
    cause: 'Windows inherited access controls exposed the .pem private key to unauthorized user groups.',
    resolution: 'Applied "icacls credit-builder-key.pem /inheritance:r" and granted exclusive read rights.'
  },
  {
    issue: 'Database Authentication Failure: "password authentication failed for user \'user\'"',
    cause: 'Spring Boot pulled the default environment user "user" instead of "postgres".',
    resolution: 'Supplied explicit datasource credentials and systemd launch arguments targeting the postgres role.'
  },
  {
    issue: 'JWT Secret Placeholder Failure: "Could not resolve placeholder \'JWT_SECRET\'"',
    cause: 'Property mismatch between JwtService expecting app.jwt.secret while properties declared jwt.secret.',
    resolution: 'Configured a 256-bit HMAC secret directly via app.jwt.secret.'
  },
  {
    issue: 'UI Clipping: Transaction submission button hidden beneath bottom navigation',
    cause: 'Modal sheet stretched 100vw on desktop viewports and lacked sufficient z-index and bottom padding.',
    resolution: 'Restructured modal container with max-w-lg, centered alignment, z-50, and bottom clearance padding.'
  },
  {
    issue: 'Shell Context Mix-Up: "\'sudo\' is not recognized as an internal or external command"',
    cause: 'Linux-specific administration commands were executed within the local Windows terminal prompt.',
    resolution: 'Connected to the active EC2 Ubuntu SSH terminal before executing server-level commands.'
  }
];

incidents.forEach((inc, idx) => {
  doc.fontSize(10).fillColor(accentColor).text(`Incident #${idx + 1}: ${inc.issue}`, { bold: true });
  doc.fillColor('#000000').text(`• Root Cause: ${inc.cause}`);
  doc.text(`• Resolution Applied: ${inc.resolution}`, { paragraphGap: 6 });
});

doc.moveDown(1);
doc.fontSize(12).fillColor(primaryColor).text('5. Verification & Acceptance');
doc.fontSize(10).fillColor('#000000');
doc.text('All post-deployment tests succeeded. Static routing, user authentication, transaction persistence, and credit score calculation operate with 100% verification on AWS.');

doc.end();
console.log('PDF generated successfully: CreditBuilder_AWS_Deployment_Report.pdf');