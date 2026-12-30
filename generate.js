const fs = require('fs');
const path = require('path');

const apps = [
  {
    id: 'leadhub', name: 'LeadHub', type: 'CRM', color: '#1455c0', colorDark: '#0f4299',
    colorRgb: '20,85,192', colorLight: '#edf2fc', colorMid: '#c7d9f8',
    icon: 'M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z',
    headline: 'Know where every deal stands', headlineBreak: 'every deal stands',
    subhead: 'No lead sits forgotten in someone\'s inbox.',
    description: 'LeadHub is a CRM built for Indian businesses that run on relationships. Track every enquiry from the first phone call to the signed deal — with follow-up reminders so nothing slips through.',
    live: true, signupUrl: 'https://leadhub.codevirussec.in/signup', loginUrl: 'https://leadhub.codevirussec.in/login',
    stats: [['1,200+','Businesses'],['₹85 Cr+','Deals tracked'],['6 min','Avg. setup'],['98%','Follow-up rate']],
    features: [
      {title:'Leads in one list', desc:'Phone calls, website enquiries, walk-ins — every lead lands here with a source, an owner and a note.', icon:'M4 4h16v16H4zM4 10h16M12 4v16'},
      {title:'Deal pipeline', desc:'Drag deals from New to Won. See total value at each stage. Spot deals that have gone quiet before they go cold.', icon:'M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z'},
      {title:'Follow-up reminders', desc:'Set a date and a note on any deal. The owner gets a task-list entry and a notification when it comes due.', icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Online quotes', desc:'Build a quote with line items and GST. Email it as a link. The customer reviews it and clicks Accept — no printing needed.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2'},
      {title:'Contacts and companies', desc:'A full contact book with phone, email, address and notes. Each contact is linked to their deals and conversation history.', icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z'},
      {title:'Sales reports', desc:'Revenue by owner, by stage, by source, by month. Know exactly what is working and where enquiries are getting stuck.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>LeadHub</b><span>Leads</span><span>Contacts</span><span>Deals</span><span>Reports</span><i>A</i></div>
<div class="ui-toolbar"><b>All deals</b><span class="ui-btn-p">New deal</span></div>
<table class="ui-table"><thead><tr><th>Company</th><th>Stage</th><th class="n">Amount</th></tr></thead><tbody>
<tr><td>Meera Traders</td><td><span class="badge g">Won</span></td><td class="n">₹16,000</td></tr>
<tr><td>Civil Lines Gym</td><td><span class="badge g">Won</span></td><td class="n">₹54,000</td></tr>
<tr><td>Northline Logistics</td><td><span class="badge o">In discussion</span></td><td class="n">₹72,000</td></tr>
<tr><td>Asha Boutique</td><td><span class="badge o">In discussion</span></td><td class="n">₹30,000</td></tr>
<tr><td>Kiran Dental</td><td><span class="badge">New</span></td><td class="n">₹45,000</td></tr>
</tbody></table>
<div class="ui-foot"><span>5 deals · ₹2,17,000 total</span><a href="#" style="color:var(--ac)">View all</a></div></div>`,
    howItWorks: [
      {icon:'M12 4v16M4 8h16M4 16h16', title:'Add your leads', desc:'Type them in, import a CSV, or connect your website enquiry form. Leads arrive automatically.'},
      {icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8', title:'Assign and follow up', desc:'Give each lead an owner. Set a reminder so no one forgets. Comments keep everyone in the loop.'},
      {icon:'M5 13l4 4L19 7', title:'Close the deal', desc:'Send a quote online, get it accepted with a click, then mark it Won.'}
    ],
    useCases: ['Freelancers tracking client enquiries','Sales teams managing pipelines','Agencies with multiple active clients','Service businesses logging every call']
  },
  {
    id: 'billhub', name: 'BillHub', type: 'Accounting', color: '#14713f', colorDark: '#0d5a30',
    colorRgb: '20,113,63', colorLight: '#e8f5ed', colorMid: '#b6e2c7',
    icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    headline: 'GST invoices that always add up', headlineBreak: 'that always add up',
    subhead: 'Pick the customer, pick the items. Tax is calculated for you.',
    description: 'BillHub handles the books for small Indian businesses. Create GST-compliant invoices, track expenses, record vendor bills and know exactly where your money went — without hiring an accountant on day one.',
    live: true, signupUrl: 'https://billhub.codevirussec.in/signup', loginUrl: 'https://billhub.codevirussec.in/login',
    stats: [['50,000+','Invoices sent'],['₹120 Cr+','Revenue tracked'],['100%','GST compliant'],['3 hrs','Saved per month']],
    features: [
      {title:'GST-ready invoices', desc:'CGST, SGST and IGST are calculated automatically based on the customer\'s state. HSN codes, GSTIN and all required fields are included.', icon:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'},
      {title:'Quotes and receipts', desc:'Send a quote first, convert it to an invoice after the customer says yes. Record payment and issue a receipt.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2'},
      {title:'Expenses and vendor bills', desc:'Log every business expense. Attach a receipt photo. Record supplier bills with due dates and payment status.', icon:'M2 7h20M5 7v13a1 1 0 001 1h12a1 1 0 001-1V7M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2'},
      {title:'Email the PDF', desc:'One click sends the invoice as a formatted PDF to your customer. It carries your logo, bank details and the full tax breakdown.', icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'},
      {title:'Payment tracking', desc:'Mark invoices as paid, partly paid or overdue. See the full outstanding amount at any time — no calculation needed.', icon:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'},
      {title:'Reports for your CA', desc:'Sales summary, expense report, profit and loss, tax summary. Download them as PDFs or spreadsheets.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>BillHub</b><span>Sales</span><span>Purchases</span><span>Reports</span><i>A</i></div>
<div class="ui-toolbar"><b>INV-0042</b><span class="ui-btn-p">Send PDF</span></div>
<div style="padding:16px 18px"><div style="display:flex;justify-content:space-between;margin-bottom:12px"><div><strong style="font-size:14px;display:block">Tax invoice</strong><span style="color:#525a68;font-size:12px">Meera Traders</span></div><span class="badge o">Due in 7 days</span></div>
<table class="ui-table"><thead><tr><th>Item</th><th class="n">Amount</th></tr></thead><tbody>
<tr><td>Website maintenance, 12 months</td><td class="n">12,000.00</td></tr>
<tr><td>Business email setup</td><td class="n">2,800.00</td></tr>
<tr><td>Domain renewal</td><td class="n">1,200.00</td></tr></tbody>
<tfoot><tr style="color:#525a68"><td style="font-size:12px">Subtotal</td><td class="n" style="font-size:12px">16,000.00</td></tr>
<tr style="color:#525a68"><td style="font-size:12px">CGST + SGST 18%</td><td class="n" style="font-size:12px">2,880.00</td></tr>
<tr><td style="font-weight:700">Total</td><td class="n" style="font-weight:700">₹18,880.00</td></tr></tfoot></table></div>
<div class="ui-foot"><span>1 invoice · ₹18,880 due</span></div></div>`,
    howItWorks: [
      {icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066M15 12a3 3 0 11-6 0', title:'Set up your business', desc:'Add your company name, GSTIN, logo and bank account. Five-minute setup.'},
      {icon:'M12 4v16M4 8h16M4 16h16', title:'Create the invoice', desc:'Pick the customer from your contact book, add items. CGST/SGST/IGST is calculated for you.'},
      {icon:'M5 13l4 4L19 7', title:'Send and get paid', desc:'Email the PDF directly from BillHub. Mark it paid when the money arrives.'}
    ],
    useCases: ['Freelancers invoicing clients in INR','Service businesses with GST registration','Agencies billing monthly retainers','Traders tracking purchases and sales']
  },
  {
    id: 'formhub', name: 'FormHub', type: 'Online forms', color: '#0a7d6c', colorDark: '#06635a',
    colorRgb: '10,125,108', colorLight: '#e6f5f2', colorMid: '#9ed8d0',
    icon: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h4',
    headline: 'Put a form on your website tonight', headlineBreak: 'on your website tonight',
    subhead: 'Build the form, copy the embed code, paste it in. Done.',
    description: 'FormHub lets you build enquiry forms, booking forms and feedback forms without writing a single line of code. Embed them on your site or share the link. Every submission lands in your inbox and in your dashboard.',
    live: true, signupUrl: 'https://formhub.codevirussec.in/signup', loginUrl: 'https://formhub.codevirussec.in/login',
    stats: [['8,000+','Forms created'],['2.4 M+','Responses collected'],['< 10 min','To go live'],['99.9%','Delivery rate']],
    features: [
      {title:'Drag-and-drop builder', desc:'Text, dropdowns, checkboxes, file uploads, date pickers — drag what you need and arrange the order. No HTML.', icon:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'},
      {title:'Embed or share a link', desc:'Paste one line of code into your website. Or share a direct link over WhatsApp. Works on every phone and browser.', icon:'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71'},
      {title:'Instant email notifications', desc:'Get an email the moment someone submits the form. See their answers without opening the dashboard.', icon:'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0'},
      {title:'Response dashboard', desc:'View, search and filter all submissions in one table. Export to a spreadsheet at any time.', icon:'M4 4h16v16H4zM4 10h16M10 4v16'},
      {title:'Field validation', desc:'Required fields, format checks, placeholder hints. Make sure people fill in what you actually need.', icon:'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Ready templates', desc:'Start from a contact form, a booking request or a feedback survey. Customise it in two minutes.', icon:'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>FormHub</b><span>Forms</span><span>Responses</span><i>A</i></div>
<div class="ui-toolbar"><b>Contact form</b><span class="badge g">Live · 48 responses</span></div>
<div style="padding:16px 18px;display:grid;gap:12px">
<div><label style="font-weight:600;font-size:12px;display:block;margin-bottom:4px;color:#525a68">YOUR NAME <span style="color:#e53e3e">*</span></label><div style="border:1px solid #d3d8e0;border-radius:4px;padding:9px 11px;font-size:13px;color:#9aa3b0">Priya Sharma</div></div>
<div><label style="font-weight:600;font-size:12px;display:block;margin-bottom:4px;color:#525a68">EMAIL ADDRESS <span style="color:#e53e3e">*</span></label><div style="border:1px solid #d3d8e0;border-radius:4px;padding:9px 11px;font-size:13px;color:#9aa3b0">priya@example.com</div></div>
<div><label style="font-weight:600;font-size:12px;display:block;margin-bottom:4px;color:#525a68">MESSAGE</label><div style="border:1px solid #d3d8e0;border-radius:4px;padding:9px 11px;font-size:13px;min-height:52px;color:#9aa3b0">I want to know more about your services...</div></div>
<div><span style="display:inline-block;padding:8px 18px;background:#0a7d6c;color:#fff;border-radius:4px;font-weight:600;font-size:13px">Submit enquiry</span></div>
</div></div>`,
    howItWorks: [
      {icon:'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4', title:'Build your form', desc:'Drag fields in, set which are required, write your placeholder hints.'},
      {icon:'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71', title:'Put it on your site', desc:'Copy the embed snippet. Or share the form link directly over chat or email.'},
      {icon:'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a1 1 0 00-2 0v1.083A6 6 0 006 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', title:'Get notified and respond', desc:'Every submission sends you an email. View and export responses any time.'}
    ],
    useCases: ['Businesses collecting website enquiries','Clinics and salons taking bookings','Event organisers gathering registrations','Schools collecting admission interest']
  },
  {
    id: 'taskhub', name: 'TaskHub', type: 'Project management', color: '#8a5a00', colorDark: '#6b4600',
    colorRgb: '138,90,0', colorLight: '#fdf4e3', colorMid: '#f5d9a0',
    icon: 'M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11',
    headline: 'See who is doing what — and when it is due', headlineBreak: 'what — and when it is due',
    subhead: 'Create a project, break it into tasks, assign each one.',
    description: 'TaskHub is project management for small teams that don\'t need a 200-feature tool. Create projects, break them into tasks, set deadlines, assign owners and track progress. That\'s it. That\'s all you need.',
    live: true, signupUrl: 'https://taskhub.codevirussec.in/signup', loginUrl: 'https://taskhub.codevirussec.in/login',
    stats: [['3,000+','Teams using TaskHub'],['18 M+','Tasks completed'],['40%','Fewer missed deadlines'],['5 min','To start a project']],
    features: [
      {title:'Projects and tasks', desc:'Group tasks under a project. Each task has a title, description, due date and owner. Break big projects into small actionable steps.', icon:'M4 6h2M9 6h11M4 12h2M9 12h11M4 18h2M9 18h11'},
      {title:'Deadlines and alerts', desc:'Set a due date on each task. TaskHub highlights overdue ones and sends a reminder the day before things are due.', icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Team assignment', desc:'Assign each task to a team member. Each person sees only their own tasks when they sign in. No clutter, no confusion.', icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z'},
      {title:'File attachments', desc:'Attach briefs, mockups and reference files directly to a task. All context stays with the work it belongs to.', icon:'M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.49'},
      {title:'Task comments', desc:'Discuss a task right on the task. Mention someone, ask a question, share an update. No switching to a separate chat thread.', icon:'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z'},
      {title:'Progress dashboard', desc:'See open, in-progress and completed tasks per project. Spot where the work is piling up before it becomes a problem.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>TaskHub</b><span>Projects</span><span>My tasks</span><span>Team</span><i>A</i></div>
<div class="ui-toolbar"><b>Website redesign</b><span class="ui-btn-p">Add task</span></div>
<table class="ui-table"><thead><tr><th>Task</th><th>Assigned to</th><th>Due</th><th>Status</th></tr></thead><tbody>
<tr><td>Write homepage copy</td><td>Priya</td><td class="n">28 Dec</td><td><span class="badge g">Done</span></td></tr>
<tr><td>Design mockups</td><td>Arjun</td><td class="n">30 Dec</td><td><span class="badge o">In progress</span></td></tr>
<tr><td>Set up hosting</td><td>Neha</td><td class="n">2 Jan</td><td><span class="badge">To do</span></td></tr>
<tr><td>Test on mobile</td><td>Arjun</td><td class="n">5 Jan</td><td><span class="badge">To do</span></td></tr>
</tbody></table>
<div class="ui-foot"><span>4 tasks · 1 done, 1 in progress, 2 to do</span></div></div>`,
    howItWorks: [
      {icon:'M12 4v16M4 12h16', title:'Create a project', desc:'Give it a name and invite your team. Add a deadline for the whole project if you want one.'},
      {icon:'M4 6h2M9 6h11M4 12h2M9 12h11', title:'Add and assign tasks', desc:'Break the work into tasks. Set a due date and an owner for each one.'},
      {icon:'M5 13l4 4L19 7', title:'Track it to done', desc:'Mark tasks complete as the work moves forward. The project dashboard updates in real time.'}
    ],
    useCases: ['Agencies managing client deliverables','Teams coordinating a product launch','Offices tracking recurring weekly tasks','Freelancers organising client work']
  },
  {
    id: 'filehub', name: 'FileHub', type: 'File storage', color: '#1455c0', colorDark: '#0f4299',
    colorRgb: '20,85,192', colorLight: '#edf2fc', colorMid: '#c7d9f8',
    icon: 'M3 6h7l2 3h9v10H3z',
    headline: 'One place for every team file', headlineBreak: 'every team file',
    subhead: 'Shared folders with proper access control — no drive chaos.',
    description: 'FileHub gives your team a shared file cabinet in the cloud. Create folders for departments, clients or projects. Set permissions so the right people see the right files. Upload from a laptop, view on a phone.',
    live: true, signupUrl: 'https://filehub.codevirussec.in/signup', loginUrl: 'https://filehub.codevirussec.in/login',
    stats: [['2,000+','Teams storing files'],['15 TB+','Files managed'],['100%','Encrypted at rest'],['< 2 sec','Average upload']],
    features: [
      {title:'Folders and subfolders', desc:'Build a structure that mirrors your business — departments, clients, projects. Drag files from your computer or upload from your phone.', icon:'M3 6h7l2 3h9v10H3z'},
      {title:'Folder permissions', desc:'Some folders are for everyone, some for accounts only. Set it once and enforce it always — no manual sharing for each file.', icon:'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'},
      {title:'File sharing links', desc:'Share a file with a colleague or generate a link for someone outside. Set an expiry date if you want it to stop working.', icon:'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13'},
      {title:'Activity log', desc:'See who uploaded, downloaded or deleted a file. Know exactly what happened to any document and when.', icon:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8'},
      {title:'Storage dashboard', desc:'See how much space each folder or team member is using. No surprises on your storage bill at the end of the month.', icon:'M18 20V10M12 20V4M6 20v-6'},
      {title:'Any device', desc:'Upload from a laptop, review on a phone. The browser-based interface works on every device without installing anything.', icon:'M4 6h16M4 10h16M4 14h16M4 18h16'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>FileHub</b><span>Files</span><span>Shared</span><span>Recent</span><i>A</i></div>
<div class="ui-toolbar"><b>Company files</b><span class="ui-btn-p">Upload</span></div>
<table class="ui-table"><thead><tr><th>Name</th><th class="n">Size</th><th class="n">Modified</th></tr></thead><tbody>
<tr><td><span style="color:#1455c0">📁</span> Client proposals</td><td class="n">—</td><td class="n">Today</td></tr>
<tr><td><span style="color:#1455c0">📁</span> HR documents</td><td class="n">—</td><td class="n">Yesterday</td></tr>
<tr><td><span style="color:#1455c0">📁</span> Invoices 2026</td><td class="n">—</td><td class="n">28 Dec</td></tr>
<tr><td>📄 Company profile.pdf</td><td class="n">2.4 MB</td><td class="n">25 Dec</td></tr>
<tr><td>📄 Rate card.xlsx</td><td class="n">145 KB</td><td class="n">20 Dec</td></tr>
</tbody></table>
<div class="ui-foot"><span>3 folders, 2 files · 12.8 GB used</span></div></div>`,
    howItWorks: [
      {icon:'M3 6h7l2 3h9v10H3z', title:'Create your folders', desc:'Build a folder structure that mirrors your business — by department, client or project type.'},
      {icon:'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', title:'Set who can see what', desc:'Choose which team members can view, upload or manage each folder.'},
      {icon:'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13', title:'Upload and share', desc:'Drag files in. Share them with a colleague or with an outsider via a link.'}
    ],
    useCases: ['Offices sharing documents across departments','Agencies storing client project files','Teams collaborating on proposals','Businesses keeping HR documents secure']
  },
  {
    id: 'staffhub', name: 'StaffHub', type: 'HR', color: '#a3266b', colorDark: '#7d1d53',
    colorRgb: '163,38,107', colorLight: '#fce8f1', colorMid: '#f0a8cc',
    icon: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-4 4-6 8-6s8 2 8 6',
    headline: 'Attendance, leave and payslips — handled', headlineBreak: 'and payslips — handled',
    subhead: 'Staff check in from their phone. Payslips come out on time.',
    description: 'StaffHub handles the daily HR work that eats up a manager\'s morning: who is in, who is on leave, whose payslip needs to go out. Browser-based, no app to install, works on every device.',
    live: true, signupUrl: 'https://staffhub.codevirussec.in/signup', loginUrl: 'https://staffhub.codevirussec.in/login',
    stats: [['5,000+','Employees tracked'],['100%','Paperless HR'],['1 click','Payslip generation'],['30 min','Saved daily']],
    features: [
      {title:'Attendance tracking', desc:'Staff mark attendance from their phone or laptop. Managers see the full team\'s check-in status on one screen — no paper register.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 14l2 2 4-4'},
      {title:'Leave management', desc:'Staff request leave and the manager approves or rejects with one click. Leave balances update automatically — no spreadsheet.', icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
      {title:'Salary slips', desc:'Generate payslips with basic pay, allowances and deductions. Staff download their own slip directly from the app.', icon:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'},
      {title:'Employee profiles', desc:'Name, role, department, joining date, emergency contact, ID documents. Everything HR needs about each person in one place.', icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
      {title:'Holiday calendar', desc:'Mark public holidays and company offs. The leave calendar shows them alongside staff leave so there\'s never a clash.', icon:'M8 7V3m8 4V3M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
      {title:'HR reports', desc:'Attendance summary, leave balance, payroll total. Download spreadsheets for your accountant or for your own records.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>StaffHub</b><span>Dashboard</span><span>Staff</span><span>Leave</span><span>Payroll</span><i>A</i></div>
<div class="ui-toolbar"><b>Today's attendance</b><span class="ui-btn-p">Export</span></div>
<table class="ui-table"><thead><tr><th>Name</th><th>Role</th><th class="n">Check in</th><th>Status</th></tr></thead><tbody>
<tr><td>Priya Sharma</td><td>Designer</td><td class="n">9:12 AM</td><td><span class="badge g">Present</span></td></tr>
<tr><td>Arjun Mehta</td><td>Developer</td><td class="n">9:30 AM</td><td><span class="badge g">Present</span></td></tr>
<tr><td>Neha Gupta</td><td>Manager</td><td class="n">—</td><td><span class="badge o">On leave</span></td></tr>
<tr><td>Rahul Verma</td><td>Support</td><td class="n">9:45 AM</td><td><span class="badge g">Present</span></td></tr>
</tbody></table>
<div class="ui-foot"><span>4 staff · 3 present, 1 on leave</span></div></div>`,
    howItWorks: [
      {icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8', title:'Add your staff', desc:'Enter each person\'s name, role and joining date. Send them an invite to log in.'},
      {icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 14l2 2 4-4', title:'Track daily attendance', desc:'Staff mark themselves present. Managers see who is in and who is not at a glance.'},
      {icon:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6', title:'Run payroll', desc:'Generate salary slips at month end. Each staff member downloads their own from the app.'}
    ],
    useCases: ['Small offices managing 5–50 staff','Shops and stores tracking daily attendance','Agencies generating monthly payslips','Businesses replacing paper attendance registers']
  },
  {
    id: 'stockhub', name: 'StockHub', type: 'ERP', color: '#0a7d6c', colorDark: '#06635a',
    colorRgb: '10,125,108', colorLight: '#e6f5f2', colorMid: '#9ed8d0',
    icon: 'M4 7.500l8-4 8 4v9l-8 4-8-4zM4 7.500l8 4 8-4M12 11.500v9',
    headline: 'Know what you have, what you need and what you owe', headlineBreak: 'what you need and what you owe',
    subhead: 'From purchase order to sale — your stock numbers are always right.',
    description: 'StockHub is an ERP for businesses that buy, make and sell physical goods. Track inventory, raise purchase orders, fulfill sales orders and monitor production — all in one place, with no complicated implementation.',
    live: true, signupUrl: 'https://stockhub.codevirussec.in/signup', loginUrl: 'https://stockhub.codevirussec.in/login',
    stats: [['1,500+','Businesses',''],['5 M+','Items tracked'],['₹60 Cr+','Stock value managed'],['Zero','Stock surprises']],
    features: [
      {title:'Inventory tracking', desc:'Know how many units of each item are in stock, reserved for orders and available to sell. Set low-stock alerts so you are never caught short.', icon:'M4 7.500l8-4 8 4v9l-8 4-8-4z'},
      {title:'Purchase orders', desc:'Raise a PO, send it to the supplier and mark it received when the goods arrive. The stock count updates on its own.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2'},
      {title:'Sales orders', desc:'Record a customer order, pick the items from stock, mark it dispatched. Inventory adjusts without you doing any maths.', icon:'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'},
      {title:'Production runs', desc:'Define what goes into a finished product. Start a production run, consume raw materials and add the finished goods to stock.', icon:'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94z'},
      {title:'Supplier management', desc:'Keep a supplier directory with contact details, payment terms and order history. Know who to call when stock runs low.', icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8'},
      {title:'Stock reports', desc:'Current stock, inward movements, outward movements, low-stock items and overall valuation. Know the health of your inventory at any time.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>StockHub</b><span>Inventory</span><span>Purchases</span><span>Sales</span><span>Production</span><i>A</i></div>
<div class="ui-toolbar"><b>Current stock</b><span class="ui-btn-p">Add item</span></div>
<table class="ui-table"><thead><tr><th>Item</th><th class="n">In stock</th><th class="n">Reserved</th><th>Status</th></tr></thead><tbody>
<tr><td>Copper wire, 1mm</td><td class="n">450 m</td><td class="n">120 m</td><td><span class="badge g">OK</span></td></tr>
<tr><td>LED panel, 12W</td><td class="n">85</td><td class="n">30</td><td><span class="badge g">OK</span></td></tr>
<tr><td>Junction box</td><td class="n">12</td><td class="n">8</td><td><span class="badge r">Low</span></td></tr>
<tr><td>MCB switch, 32A</td><td class="n">0</td><td class="n">0</td><td><span class="badge r">Out</span></td></tr>
</tbody></table>
<div class="ui-foot"><span>4 items · 2 need reorder</span></div></div>`,
    howItWorks: [
      {icon:'M4 7.500l8-4 8 4v9l-8 4-8-4z', title:'Add your items', desc:'Enter each product or raw material with its unit, opening stock and reorder level.'},
      {icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2', title:'Record every movement', desc:'Purchases add stock, sales reduce it. StockHub calculates everything automatically.'},
      {icon:'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9', title:'Stay ahead of stockouts', desc:'Get alerts when levels dip below your reorder point. Run reports anytime you need them.'}
    ],
    useCases: ['Manufacturers tracking raw materials and finished goods','Traders and wholesalers managing inventory','Retailers monitoring shelf stock','Workshops tracking parts and assemblies']
  },
  {
    id: 'signhub', name: 'SignHub', type: 'E-signature', color: '#1455c0', colorDark: '#0f4299',
    colorRgb: '20,85,192', colorLight: '#edf2fc', colorMid: '#c7d9f8',
    icon: 'M4 20h16M5 15L16 4l3 3L8 18H5z',
    headline: 'Get documents signed without printing a single page', headlineBreak: 'without printing a single page',
    subhead: 'Upload the document, mark where to sign, send the link. Done.',
    description: 'SignHub removes the printing, scanning and couriering from agreements. Upload a PDF, place signature fields, email the link. The other person signs on their screen. Both sides get a signed copy with an audit trail.',
    live: true, signupUrl: 'https://signhub.codevirussec.in/signup', loginUrl: 'https://signhub.codevirussec.in/login',
    stats: [['25,000+','Documents signed'],['100%','Legally valid'],['< 5 min','To send for signature'],['Zero','Paper used']],
    features: [
      {title:'Upload and prepare', desc:'Upload a PDF or Word document. Drag signature and date fields to exactly where they should go on the page.', icon:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6'},
      {title:'Send for signature', desc:'Enter the signer\'s email and hit send. They receive a link, open the document on any device and sign with a click.', icon:'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z'},
      {title:'Legally valid audit trail', desc:'Every step is logged: sent, opened, signed, downloaded — with timestamps and IP addresses. Defensible in court.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 14l2 2 4-4'},
      {title:'Document templates', desc:'Save your most-used agreements as templates. Next time, pick the template, fill in the specific details and send.', icon:'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z'},
      {title:'Automatic reminders', desc:'If the signer hasn\'t opened the document, SignHub sends a nudge. Set how many reminders and at what interval.', icon:'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9'},
      {title:'Download signed copies', desc:'Once everyone has signed, both parties download the final PDF. It includes the full audit certificate embedded inside.', icon:'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>SignHub</b><span>Documents</span><span>Templates</span><span>Sent</span><i>A</i></div>
<div class="ui-toolbar"><b>Service agreement</b><span class="badge o">Awaiting signature</span></div>
<div style="padding:16px 18px;font-size:13px">
<div style="border:1px solid #e1e4ea;border-radius:4px;padding:14px;margin-bottom:12px">
<div style="font-weight:700;font-size:14px;margin-bottom:6px">Service Agreement — WorkHub Solutions</div>
<div style="color:#525a68;line-height:1.6;font-size:12px">This agreement is entered into between <b>WorkHub Solutions</b> (Service Provider) and <b>Meera Traders</b> (Client) for the provision of website maintenance services for a period of 12 months from the date of execution...</div>
<div style="margin-top:12px;padding-top:10px;border-top:1px dashed #d3d8e0;display:flex;justify-content:space-between;font-size:12px">
<div><div style="color:#525a68">Service Provider</div><div style="font-weight:700;color:#14713f">✓ Signed · 28 Dec</div></div>
<div style="text-align:right"><div style="color:#525a68">Client</div><div style="font-weight:700;color:#c2410c">Pending signature</div></div>
</div></div>
<div style="color:#525a68;font-size:12px">Sent 28 Dec · Opened 28 Dec · 1 of 2 signatures complete</div>
</div></div>`,
    howItWorks: [
      {icon:'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6', title:'Upload your document', desc:'Upload a PDF. Place signature and date fields wherever they need to go.'},
      {icon:'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', title:'Send to the signer', desc:'Enter their email and send. They get a link and can sign from any device.'},
      {icon:'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3', title:'Both get a signed copy', desc:'Once signed, both parties download the PDF with the audit certificate embedded inside.'}
    ],
    useCases: ['Freelancers getting client contracts signed','Agencies sending service agreements','Landlords signing rental agreements online','Businesses replacing paper NDAs and approvals']
  },
  {
    id: 'socialhub', name: 'SocialHub', type: 'Social media', color: '#5a4a86', colorDark: '#453870',
    colorRgb: '90,74,134', colorLight: '#f0ecf7', colorMid: '#c8bde8',
    icon: 'M4 13l13-7v12L4 13zM8 15l2 5h3l-2-4',
    headline: 'Write once — post on every social page', headlineBreak: 'post on every social page',
    subhead: 'Connect your accounts, write the update, choose where it goes.',
    description: 'SocialHub saves you from opening five apps to post the same thing. Connect your Facebook, Instagram, X and LinkedIn. Write your update once, choose where it goes, hit publish — or schedule it for later.',
    live: true, signupUrl: 'https://socialhub.codevirussec.in/signup', loginUrl: 'https://socialhub.codevirussec.in/login',
    stats: [['4,000+','Businesses posting',''],['30 M+','Posts published'],['4 platforms','In one place'],['60%','Time saved on posting']],
    features: [
      {title:'Post to all platforms at once', desc:'Facebook, Instagram, X (Twitter) and LinkedIn from one screen. Write the caption once, publish it everywhere simultaneously.', icon:'M4 13l13-7v12L4 13zM8 15l2 5h3l-2-4'},
      {title:'Schedule ahead of time', desc:'Write all this week\'s posts in one sitting. Pick the date and time for each. SocialHub publishes them while you are busy with other work.', icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Content calendar', desc:'See every post planned for the week and the month. Move posts around by editing the date. Spot gaps in your schedule.', icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
      {title:'Photo and video uploads', desc:'Attach images to your post. SocialHub sends them to each platform in the correct format and size.', icon:'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'},
      {title:'Account management', desc:'Connect and disconnect your social accounts from one place. See at a glance which are active and which need reconnecting.', icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0M15 12a3 3 0 11-6 0 3 3 0 016 0z'},
      {title:'Post performance', desc:'See how each post performed — likes, comments, shares, clicks. Know what your audience responds to and when.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>SocialHub</b><span>Compose</span><span>Calendar</span><span>Accounts</span><i>A</i></div>
<div class="ui-toolbar"><b>New post</b><span class="ui-btn-p">Publish now</span></div>
<div style="padding:16px 18px;font-size:13px">
<div style="margin-bottom:12px"><div style="font-weight:600;font-size:12px;color:#525a68;margin-bottom:6px">POST TO</div>
<div style="display:flex;gap:6px;flex-wrap:wrap">
<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #1455c0;border-radius:3px;background:#edf2fc;font-weight:600;font-size:12px;color:#1455c0">✓ Facebook</span>
<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #5a4a86;border-radius:3px;background:#f0ecf7;font-weight:600;font-size:12px;color:#5a4a86">✓ Instagram</span>
<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #d3d8e0;border-radius:3px;font-size:12px;color:#525a68">X</span>
<span style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #1455c0;border-radius:3px;background:#edf2fc;font-weight:600;font-size:12px;color:#1455c0">✓ LinkedIn</span>
</div></div>
<div style="border:1px solid #d3d8e0;border-radius:4px;padding:10px;min-height:60px;line-height:1.6;font-size:13px;color:#16191f">We just launched our 2027 service plans! Special early-bird rates available for the next 7 days only.</div>
<div style="margin-top:10px;color:#525a68;font-size:12px">Scheduled for: Today at 2:00 PM · 3 platforms selected</div>
</div></div>`,
    howItWorks: [
      {icon:'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101', title:'Connect your accounts', desc:'Link your Facebook page, Instagram, X (Twitter) and LinkedIn profile.'},
      {icon:'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4', title:'Write your post', desc:'Type the message, attach images, choose which platforms to post on.'},
      {icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title:'Publish or schedule', desc:'Post immediately or pick a date and time. SocialHub handles the rest.'}
    ],
    useCases: ['Businesses posting regular updates and offers','Agencies managing social for multiple clients','Content creators publishing across platforms','Local businesses promoting events and products']
  },
  {
    id: 'helphub', name: 'HelpHub', type: 'Customer support', color: '#c2410c', colorDark: '#9c3309',
    colorRgb: '194,65,12', colorLight: '#fef3ec', colorMid: '#fbd0b5',
    icon: 'M4 13a8 8 0 0116 0M4 13v5h3v-5zM17 13v5h3v-5z',
    headline: 'Every customer message in one inbox', headlineBreak: 'message in one inbox',
    subhead: 'Email, chat and form requests become tickets — with an owner.',
    description: 'HelpHub puts all customer messages in one place. Whether the customer emailed, submitted a form or wrote on live chat — it becomes a ticket with an owner, a priority and a full history of every reply.',
    live: true, signupUrl: 'https://helphub.codevirussec.in/signup', loginUrl: 'https://helphub.codevirussec.in/login',
    stats: [['6,000+','Support teams',''],[,'< 2 hrs','Average resolution'],['4.8/5','Customer satisfaction'],['100%','Messages captured']],
    features: [
      {title:'Shared inbox', desc:'All customer messages land in one inbox, no matter where they came from. Assign each ticket to the right person. No more "who replied to this?"', icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'},
      {title:'Ticket management', desc:'Every request gets a ticket number, a status, a priority and an owner. Close it when resolved; it reopens automatically if the customer writes again.', icon:'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z'},
      {title:'Full customer history', desc:'See every past ticket, every invoice and every order next to the current conversation. No switching between apps to find context.', icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Saved replies', desc:'Write an answer to a common question once, then insert it in a click. Personalise before sending. Save hours every week.', icon:'M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z'},
      {title:'Priority levels', desc:'Urgent, high, normal, low. The team sees what needs attention first. Tickets past their due time get highlighted automatically.', icon:'M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3'},
      {title:'Support reports', desc:'Average response time, resolution rate, tickets per agent, busiest hours. Know exactly how your support team is performing.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>HelpHub</b><span>Tickets</span><span>Customers</span><span>Articles</span><i>A</i></div>
<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)">
<div style="border-right:1px solid #eceef2">
<div style="padding:10px 14px;border-bottom:1px solid #eceef2;background:#eef3fc"><b style="display:block;font-size:13px">Mail not arriving on phone</b><span style="font-size:12px;color:#525a68">Meera Traders</span><br><span class="badge r" style="margin-top:4px">Urgent</span></div>
<div style="padding:10px 14px;border-bottom:1px solid #eceef2"><b style="display:block;font-size:13px">Add two staff logins</b><span style="font-size:12px;color:#525a68">Northline Logistics</span><br><span class="badge" style="margin-top:4px">Open</span></div>
<div style="padding:10px 14px"><b style="display:block;font-size:13px">Copy of last invoice</b><span style="font-size:12px;color:#525a68">Civil Lines Gym</span><br><span class="badge" style="margin-top:4px">Open</span></div>
</div>
<div style="padding:12px 14px;font-size:12px"><b style="font-size:13px;display:block;margin-bottom:2px">Mail not arriving on phone</b><span style="color:#525a68">Ticket 118 · by email</span>
<div style="border:1px solid #e1e4ea;border-radius:4px;padding:8px 10px;margin-top:8px"><b style="display:block">Meera Traders</b>Since morning new mails show on the laptop but not on my phone.</div>
<div style="border:1px solid #d4e0f6;border-radius:4px;padding:8px 10px;margin-top:6px;background:#f3f7fe"><b style="display:block">Support</b>Please check the incoming server name in your mail app settings — I have sent the correct one to you.</div>
</div></div></div>`,
    howItWorks: [
      {icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title:'Connect your channels', desc:'Forward your support email to HelpHub. Add a form or chat widget to your website.'},
      {icon:'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z', title:'Assign and reply', desc:'Messages become tickets. Assign each one, write a reply, resolve it.'},
      {icon:'M18 20V10M12 20V4M6 20v-6', title:'Track your performance', desc:'Monitor response times, resolution rates and agent workload in the reports section.'}
    ],
    useCases: ['Service businesses handling customer queries','SaaS teams managing support tickets','Agencies supporting client accounts','Any business with a support email address']
  },
  {
    id: 'safehub', name: 'SafeHub', type: 'Security training', color: '#b4232a', colorDark: '#8c1b22',
    colorRgb: '180,35,42', colorLight: '#fce6e5', colorMid: '#f4aaac',
    icon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6',
    headline: 'Find out who clicks phishing links before an attacker does', headlineBreak: 'before an attacker does',
    subhead: 'Run safe drills on your staff. See who falls for it. Train them.',
    description: 'SafeHub is a security awareness platform built by a cyber security team. Send simulated phishing emails to your staff, see who clicks, and assign training. Better to find out now — in a safe drill — than after a real breach.',
    live: true, signupUrl: 'https://safehub.codevirussec.in/signup', loginUrl: 'https://safehub.codevirussec.in/login',
    stats: [['800+','Organisations protected'],['95%','Reduction in click rates after training'],['50+','Phishing templates'],['Instant','Drill results']],
    features: [
      {title:'Phishing simulations', desc:'Choose from realistic templates — fake invoices, password resets, delivery notices, IT alerts. Send them to your staff and track who clicks.', icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'},
      {title:'Campaign management', desc:'Run a drill for the whole company or just one department. Schedule it to arrive at a realistic time, or send it immediately.', icon:'M4 13l13-7v12L4 13zM8 15l2 5h3l-2-4'},
      {title:'Training on click', desc:'Staff who click the link are shown a training page explaining exactly what gave it away. Assign follow-up training modules.', icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253'},
      {title:'Individual risk scores', desc:'Each staff member gets a score based on how many drills they failed. Focus training budget on the people who need it most.', icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'},
      {title:'Compliance reporting', desc:'Export a report showing that your organisation ran security training this quarter. Ready for audits, management reviews or certifications.', icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 14l2 2 4-4'},
      {title:'Trend tracking', desc:'Compare click rates across campaigns over time. Track whether your staff are getting better — most organisations see a sharp drop after the second drill.', icon:'M18 20V10M12 20V4M6 20v-6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>SafeHub</b><span>Campaigns</span><span>Training</span><span>Reports</span><i>A</i></div>
<div class="ui-toolbar"><b>Q4 phishing drill — results</b><span class="badge g">Completed</span></div>
<div style="padding:16px 18px;font-size:13px">
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px;text-align:center">
<div style="padding:10px 6px;border:1px solid #e1e4ea;border-radius:5px"><div style="font-size:22px;font-weight:700">48</div><div style="color:#525a68;font-size:11px">Emails sent</div></div>
<div style="padding:10px 6px;border:1px solid #e1e4ea;border-radius:5px"><div style="font-size:22px;font-weight:700">39</div><div style="color:#525a68;font-size:11px">Opened</div></div>
<div style="padding:10px 6px;border:1px solid #fce6e5;border-radius:5px;background:#fef9f9"><div style="font-size:22px;font-weight:700;color:#b4232a">7</div><div style="color:#525a68;font-size:11px">Clicked link</div></div>
<div style="padding:10px 6px;border:1px solid #e8f5ed;border-radius:5px;background:#f7fdf9"><div style="font-size:22px;font-weight:700;color:#14713f">12</div><div style="color:#525a68;font-size:11px">Reported it</div></div>
</div>
<div style="padding:10px;background:#fdf4e3;border-radius:4px;border:1px solid #f5d9a0;font-size:12px"><b>7 staff assigned follow-up training</b> · 14.6% click rate · 25% report rate</div>
</div></div>`,
    howItWorks: [
      {icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title:'Pick a template', desc:'Choose from realistic phishing scenarios — fake invoices, password resets, delivery notices.'},
      {icon:'M4 13l13-7v12L4 13zM8 15l2 5h3l-2-4', title:'Run the drill', desc:'Send it to your team. SafeHub tracks who opens, clicks and reports the email.'},
      {icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13', title:'Train and repeat', desc:'Assign training to those who clicked. Run another drill next quarter. Watch the numbers improve.'}
    ],
    useCases: ['IT teams running employee security awareness','Businesses meeting ISO 27001 or compliance requirements','Companies handling sensitive customer data','Any organisation worried about phishing attacks']
  },
  {
    id: 'anantadrive', name: 'AnantaDrive®', type: 'Web hosting', color: '#0f6f7c', colorDark: '#0a5660',
    colorRgb: '15,111,124', colorLight: '#e5f3f5', colorMid: '#9ed4da',
    icon: 'M4 5h16v6H4zM4 13h16v6H4zM7 8h.01M7 16h.01M11 8h6M11 16h6',
    headline: 'Your website, your domain, your email — one place', headlineBreak: 'your email — one place',
    subhead: 'Register the domain, host the site, set up email. All from one dashboard.',
    description: 'AnantaDrive® is WorkHub\'s hosting service. Register a .in or .com domain, host your business website on fast NVMe servers, set up email on your own domain, and manage everything from one panel. Pay by UPI, card or netbanking.',
    live: true, signupUrl: 'https://anantadrive.com/web-hosting/', loginUrl: 'https://anantadrive.com/panel/clientarea.php',
    stats: [['10,000+','Websites hosted'],['99.9%','Uptime guarantee'],['Free','SSL on every site'],['Indian','Payments accepted']],
    features: [
      {title:'Web hosting', desc:'NVMe SSD servers with cPanel, files, databases and daily backups in one dashboard. Free SSL certificate included on every hosting account.', icon:'M4 5h16v6H4zM4 13h16v6H4zM7 8h.01M7 16h.01'},
      {title:'Domain registration', desc:'Register a .in, .com, .co.in or .org domain. Connect one you already own elsewhere. Full DNS management included.', icon:'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9'},
      {title:'Website builder', desc:'Ready-to-use templates with a visual editor. Build a business website without writing code and publish it in minutes.', icon:'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z'},
      {title:'Business email', desc:'Email addresses on your own domain — hello@yourcompany.in. Works in your phone\'s mail app, in Outlook, in any email client.', icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'},
      {title:'WordPress hosting', desc:'One-click WordPress install with automatic updates and daily backups. For blogs, company sites and WooCommerce stores.', icon:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'},
      {title:'Indian payment methods', desc:'Pay by UPI, debit card, credit card or netbanking. All invoices in INR. GST-compliant billing with proper invoices.', icon:'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>AnantaDrive®</b><span>Sites</span><span>Domains</span><span>Email</span><span>Billing</span><i>A</i></div>
<div class="ui-toolbar"><b>My services</b></div>
<table class="ui-table"><thead><tr><th>Service</th><th>Domain</th><th>Renews</th><th>Status</th></tr></thead><tbody>
<tr><td>Business hosting</td><td>meera-traders.in</td><td class="n">Dec 2027</td><td><span class="badge g">Active</span></td></tr>
<tr><td>Email hosting</td><td>meera-traders.in</td><td class="n">Dec 2027</td><td><span class="badge g">Active</span></td></tr>
<tr><td>Domain</td><td>meera-traders.in</td><td class="n">Dec 2027</td><td><span class="badge g">Active</span></td></tr>
<tr><td>SSL certificate</td><td>meera-traders.in</td><td class="n">Free</td><td><span class="badge g">Active</span></td></tr>
</tbody></table>
<div class="ui-foot"><span>4 services · All active</span></div></div>`,
    howItWorks: [
      {icon:'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3', title:'Find your domain', desc:'Search for a .in or .com name. Buy it, or connect a domain you already own.'},
      {icon:'M4 5h16v6H4zM4 13h16v6H4z', title:'Choose a hosting plan', desc:'Pick the plan that fits your site size. Upload your files or build with the visual editor.'},
      {icon:'M5 13l4 4L19 7', title:'Go live with SSL', desc:'Your site is online with a free SSL certificate. Add business email accounts if you need them.'}
    ],
    useCases: ['Small businesses getting their first website','Agencies hosting client sites on Indian servers','Freelancers needing affordable, reliable hosting','Anyone wanting email on their own domain in INR']
  },
  {
    id: 'offerhub', name: 'OfferHub', type: 'Email marketing', color: '#c2410c', colorDark: '#9c3309',
    colorRgb: '194,65,12', colorLight: '#fef3ec', colorMid: '#fbd0b5',
    icon: 'M4 10v4h4l9 5V5L8 10zM20 10v4',
    headline: 'Send newsletters and offers to people who actually want them', headlineBreak: 'to people who actually want them',
    subhead: 'Build your list, write the email, see who opens and who clicks.',
    description: 'OfferHub is an email marketing tool for Indian businesses. Build a subscriber list, design newsletters and offers in a visual editor, send them to your audience and track results — without paying for a foreign tool in dollars.',
    live: false,
    stats: [['Coming','soon',''],['Sign up','to get notified'],['Free','during beta'],['Indian','pricing always']],
    features: [
      {title:'Email campaigns', desc:'Create and send campaigns to your subscriber list. Text, images, buttons — everything you need to make an email that gets clicks.', icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'},
      {title:'Visual template editor', desc:'Pick a template and customise it with your logo, colours and content. No HTML knowledge needed.', icon:'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4'},
      {title:'Subscriber lists', desc:'Import existing contacts, add a sign-up form to your website, or collect subscribers from your other WorkHub apps.', icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8'},
      {title:'Open and click tracking', desc:'See how many people opened your email and what they clicked on. Know which subject lines and content types work best.', icon:'M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'},
      {title:'Scheduling', desc:'Write now, send later. Pick the exact date and time that works best for your audience — mornings tend to work best.', icon:'M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z'},
      {title:'Auto unsubscribe', desc:'Every email includes a one-click unsubscribe link. OfferHub manages opt-outs automatically so you stay compliant.', icon:'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 115.636 5.636m12.728 12.728L5.636 5.636'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>OfferHub</b><span>Campaigns</span><span>Subscribers</span><span>Reports</span><i>A</i></div>
<div class="ui-toolbar"><b>Diwali sale announcement</b><span class="badge">Draft</span></div>
<div style="padding:16px 18px;font-size:13px">
<div style="border:1px solid #e1e4ea;border-radius:5px;overflow:hidden">
<div style="background:#c2410c;color:#fff;padding:16px;text-align:center"><div style="font-size:17px;font-weight:700">Our Diwali Sale is Live</div><div style="margin-top:4px;opacity:0.9;font-size:12px">Up to 40% off on all services until 15 November</div></div>
<div style="padding:14px;line-height:1.7;color:#525a68;font-size:12px">Dear customer,<br>Our Diwali sale is here! Get special rates on hosting, email and website packages for the next 7 days only...<br><br><span style="display:inline-block;padding:7px 16px;background:#c2410c;color:#fff;border-radius:3px;font-weight:600;font-size:12px">View all offers</span></div>
</div>
<div style="margin-top:10px;color:#525a68;font-size:12px">To: 1,240 subscribers · Scheduled: 1 Nov 2026, 10:00 AM</div>
</div></div>`,
    howItWorks: [
      {icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8', title:'Build your list', desc:'Import your existing contacts or add a sign-up form to your website.'},
      {icon:'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4', title:'Design the email', desc:'Pick a template, add your content, preview it on mobile and desktop.'},
      {icon:'M18 20V10M12 20V4M6 20v-6', title:'Send and track results', desc:'Send it now or schedule it. Watch opens and clicks as they come in.'}
    ],
    useCases: ['Shops announcing seasonal sales and offers','Service businesses sending monthly updates','Online stores promoting new products','Local businesses staying in touch with customers']
  },
  {
    id: 'mailhub', name: 'MailHub', type: 'Business email', color: '#b4232a', colorDark: '#8c1b22',
    colorRgb: '180,35,42', colorLight: '#fce6e5', colorMid: '#f4aaac',
    icon: 'M3 6h18v12H3zM3 7l9 7 9-7',
    headline: 'Professional email on your own domain — for the whole team', headlineBreak: 'for the whole team',
    subhead: 'Addresses like hello@yourcompany.in. Works everywhere.',
    description: 'MailHub is WorkHub\'s own business email service. Set up email on your company domain, create accounts for the whole team and manage everything from one admin panel. Coming soon — AnantaDrive® offers email hosting today.',
    live: false,
    stats: [['Coming','soon',''],['Sign up','to get notified'],['Free','during beta'],['Indian','pricing always']],
    features: [
      {title:'Your own domain', desc:'Professional addresses on your company name — sales@, support@, hello@. Memorable, trustworthy, yours.', icon:'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3'},
      {title:'Team accounts', desc:'Create an inbox for every team member. Each person has their own email, contacts and calendar.', icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8'},
      {title:'Works everywhere', desc:'In the browser, in your phone\'s mail app, in Outlook or Thunderbird. Syncs across every device automatically.', icon:'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'},
      {title:'Spam and virus filtering', desc:'Built-in spam filtering and virus scanning. The junk stays out of your inbox without you doing anything.', icon:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'},
      {title:'Shared address books', desc:'Team contact lists that everyone can access and update. No more "has anyone got their email address?"', icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
      {title:'Admin panel', desc:'Create accounts, set passwords, manage storage quotas and configure domain settings — all from one place.', icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0M15 12a3 3 0 11-6 0 3 3 0 016 0z'}
    ],
    preview: `<div class="ui-app"><div class="ui-bar"><b>MailHub</b><span>Inbox</span><span>Sent</span><span>Contacts</span><i>A</i></div>
<div class="ui-toolbar"><b>Inbox</b><span style="color:#525a68;font-size:12px">3 unread</span></div>
<div style="font-size:12px">
<div style="display:grid;grid-template-columns:140px minmax(0,1fr) 60px;gap:0;align-items:center;padding:10px 14px;border-bottom:1px solid #eceef2;background:#f6f7f9">
<b>Meera Traders</b><span><b style="margin-right:4px">Re: Invoice for December</b><span style="color:#525a68">— Thanks, I have received it. Will process by Friday...</span></span><span style="text-align:right;color:#525a68">10:42 AM</span>
</div>
<div style="display:grid;grid-template-columns:140px minmax(0,1fr) 60px;gap:0;align-items:center;padding:10px 14px;border-bottom:1px solid #eceef2;background:#f6f7f9">
<b>Arjun (Team)</b><span><b style="margin-right:4px">Website mockups ready</b><span style="color:#525a68">— Please review when you get a chance...</span></span><span style="text-align:right;color:#525a68">9:15 AM</span>
</div>
<div style="display:grid;grid-template-columns:140px minmax(0,1fr) 60px;gap:0;align-items:center;padding:10px 14px;border-bottom:1px solid #eceef2">
<span style="color:#525a68">LinkedIn</span><span style="color:#525a68">New connection request from Priya Sharma</span><span style="text-align:right;color:#525a68">Yesterday</span>
</div>
</div>
<div class="ui-foot"><span>3 messages · 2 unread</span></div></div>`,
    howItWorks: [
      {icon:'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3', title:'Connect your domain', desc:'Add your company domain and verify it. MailHub handles the DNS settings for you.'},
      {icon:'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8', title:'Create team accounts', desc:'Add an inbox for each team member. Set their role and storage quota.'},
      {icon:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title:'Start sending and receiving', desc:'Use the browser or sync with your phone\'s mail app. Instant setup.'}
    ],
    useCases: ['Businesses wanting professional email addresses','Teams needing shared email management','Companies replacing personal Gmail for work','Organisations needing admin control over email']
  }
];

function ico(path, color, size=24) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
}

function otherApps(currentId) {
  return apps.filter(a => a.id !== currentId).slice(0,6);
}

function generatePage(app) {
  const isLive = app.live;
  const ctaLabel = app.name === 'AnantaDrive®' ? 'See plans' : (isLive ? 'Sign up free' : 'Get notified');
  const ctaUrl = isLive ? app.signupUrl : '#notify';
  const statusDot = isLive
    ? `<span class="badge-status live"><span class="dot"></span>Live</span>`
    : `<span class="badge-status soon">Coming soon</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${app.name} — ${app.type} | WorkHub</title>
<meta name="description" content="${app.description}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600;700;800&display=swap">
<style>
*{box-sizing:border-box;min-width:0;margin:0;padding:0}
:root{
  --ac:${app.color};--ac-d:${app.colorDark};--ac-l:${app.colorLight};--ac-m:${app.colorMid};
  --ac-rgb:${app.colorRgb};
  --ink:#0f1117;--soft:#5a6478;--muted:#8a94a6;--line:#e2e6ef;--wash:#f5f7fb;
  --rad:10px;--radlg:14px;
  --w:max(20px,calc((100vw - 1120px)/2));
  --band:clamp(52px,6vw,88px);
  font-family:'Inter',system-ui,'Segoe UI',sans-serif;
}
html{scroll-behavior:smooth}
body{background:#fff;color:var(--ink);font-size:16px;line-height:1.65;overflow-x:clip}
h1,h2,h3{line-height:1.2;font-weight:700;letter-spacing:-.022em}
h1{font-size:clamp(34px,4.5vw,54px)}
h2{font-size:clamp(26px,3vw,38px)}
h3{font-size:17px;font-weight:600}
a{color:inherit;text-decoration:none}
img{max-width:100%}
.w{padding-left:var(--w);padding-right:var(--w)}
.band{padding-top:var(--band);padding-bottom:var(--band)}

/* NAV */
nav{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:0;height:66px;padding:0 var(--w)}
.logo-wh{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500;color:var(--soft);flex-shrink:0}
.logo-wh b{font-weight:700;color:var(--ink)}
.logo-wh svg{width:26px;height:26px;flex:none}
.sep{width:1px;height:22px;background:var(--line);margin:0 14px;flex:none}
.app-nm{font-weight:700;font-size:15px;color:var(--ac)}
nav .nav-links{display:flex;align-items:center;gap:2px;margin-left:auto}
nav .nav-links a{height:38px;display:flex;align-items:center;padding:0 13px;font-size:14px;font-weight:500;color:var(--soft);border-radius:7px;transition:color .15s,background .15s}
nav .nav-links a:hover{color:var(--ink);background:var(--wash)}
.btn{display:inline-flex;align-items:center;justify-content:center;height:42px;padding:0 22px;border-radius:var(--rad);font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;border:none;text-decoration:none}
.btn-p{background:var(--ac);color:#fff}.btn-p:hover{background:var(--ac-d);transform:translateY(-1px)}
.btn-o{background:transparent;color:var(--ac);border:1.5px solid var(--ac)}.btn-o:hover{background:var(--ac-l)}
.btn-sm{height:38px;padding:0 18px;font-size:13px}
nav .btn{margin-left:10px}

/* HERO */
.hero{position:relative;overflow:hidden;padding:clamp(60px,8vw,100px) var(--w) clamp(56px,7vw,96px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:48px 72px;align-items:center}
.hero::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 70% 60% at 85% 50%,rgba(var(--ac-rgb),.07) 0%,transparent 70%)}
.hero::after{content:'';position:absolute;top:-200px;right:-200px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle at center,rgba(var(--ac-rgb),.06) 0%,transparent 65%);pointer-events:none}
.hero-label{display:flex;align-items:center;gap:10px;margin-bottom:20px}
.hero-cta{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:30px}
.hero p{font-size:18px;color:var(--soft);margin-top:12px;max-width:46ch;line-height:1.7}

/* STATUS BADGES */
.badge-status{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:600}
.badge-status.live{background:#dff3e7;color:#0b5a33}.badge-status.soon{background:#fdf4e3;color:#5b4a1e}
.dot{width:7px;height:7px;border-radius:50%;background:#22c55e;flex:none;animation:pulse 2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}

/* BROWSER CHROME */
.browser{background:#fff;border-radius:var(--radlg);border:1px solid var(--line);box-shadow:0 20px 60px rgba(0,0,0,.1),0 4px 16px rgba(0,0,0,.06);overflow:hidden;position:relative;z-index:1}
.browser-bar{background:#f0f2f5;border-bottom:1px solid var(--line);padding:10px 14px;display:flex;align-items:center;gap:10px}
.browser-dots{display:flex;gap:5px}.browser-dot{width:11px;height:11px;border-radius:50%}
.browser-dot:nth-child(1){background:#ff5f57}.browser-dot:nth-child(2){background:#febc2e}.browser-dot:nth-child(3){background:#28c840}
.browser-url{flex:1;background:rgba(255,255,255,.8);border:1px solid #d8dce6;border-radius:5px;padding:4px 10px;font-size:11px;color:var(--muted);max-width:260px;margin:0 auto;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.cap{font-size:12px;color:var(--muted);margin-top:8px;text-align:center}

/* INNER APP UI */
.ui-app{font-size:12px;line-height:1.45}
.ui-bar{display:flex;align-items:center;gap:14px;height:38px;padding:0 14px;background:#1d2736;color:#c3cbd8;overflow:hidden;white-space:nowrap}
.ui-bar b{color:#fff;font-weight:600}.ui-bar span{font-size:12px;opacity:.8}.ui-bar i{margin-left:auto;width:22px;height:22px;border-radius:50%;background:#5b7394;color:#fff;font-style:normal;font-size:11px;display:grid;place-items:center;flex:none}
.ui-toolbar{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:1px solid #eceef2}.ui-toolbar b{font-size:13px;margin-right:auto}
.ui-btn-p{padding:4px 11px;background:var(--ac);color:#fff;border-radius:4px;font-size:12px;font-weight:600}
.ui-table{width:100%;border-collapse:collapse}.ui-table th{text-align:left;font-weight:600;color:var(--muted);background:#f8f9fb;font-size:11px;text-transform:uppercase;letter-spacing:.03em}.ui-table th,.ui-table td{padding:9px 14px;border-bottom:1px solid #eceef2}.ui-table td:first-child{font-weight:500}
.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.badge{display:inline-block;padding:2px 8px;border-radius:3px;background:#e8eefa;color:#0f4299;white-space:nowrap;font-size:11px;font-weight:600}
.badge.g{background:#dff3e7;color:#0b5a33}.badge.o{background:#fef3ec;color:#c2410c}.badge.r{background:#fce6e5;color:#b4232a}
.ui-foot{display:flex;justify-content:space-between;padding:8px 14px;color:var(--muted);font-size:11px;background:#fafbfc}

/* STATS */
.stats-band{background:var(--ac);padding:clamp(36px,4vw,52px) var(--w)}
.stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;text-align:center}
.stat-item{color:#fff;padding:0 24px;position:relative}
.stat-item+.stat-item::before{content:'';position:absolute;left:0;top:20%;height:60%;width:1px;background:rgba(255,255,255,.2)}
.stat-num{font-size:clamp(28px,3.5vw,42px);font-weight:800;letter-spacing:-.03em;line-height:1}
.stat-label{font-size:14px;opacity:.8;margin-top:4px}

/* FEATURES */
.feat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.feat-card{padding:28px;border:1px solid var(--line);border-radius:var(--radlg);background:#fff;transition:transform .2s ease,box-shadow .2s ease,border-color .2s}
.feat-card:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,0,0,.09);border-color:var(--ac-m)}
.feat-icon{width:44px;height:44px;border-radius:10px;background:var(--ac-l);display:flex;align-items:center;justify-content:center;margin-bottom:16px;flex:none}
.feat-card h3{font-size:16px;margin-bottom:6px}
.feat-card p{font-size:14px;color:var(--soft);line-height:1.6}

/* HOW IT WORKS */
.how-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;position:relative}
.how-grid::before{content:'';position:absolute;top:28px;left:calc(16.66% + 20px);right:calc(16.66% + 20px);height:1px;background:linear-gradient(90deg,var(--ac-m),var(--ac-m));z-index:0}
.how-step{padding:0 24px;text-align:center;position:relative;z-index:1}
.how-num{width:56px;height:56px;border-radius:50%;background:var(--ac-l);display:flex;align-items:center;justify-content:center;margin:0 auto 20px;position:relative;border:3px solid #fff;box-shadow:0 0 0 1px var(--ac-m)}
.how-step h3{margin-bottom:8px}
.how-step p{font-size:15px;color:var(--soft);line-height:1.6}

/* USE CASES */
.use-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:32px 72px;align-items:start}
.use-tags{display:flex;flex-wrap:wrap;gap:10px}
.use-tag{padding:12px 20px;border:1px solid var(--line);border-radius:8px;font-size:15px;line-height:1.5;background:#fff;transition:border-color .15s,background .15s}
.use-tag:hover{border-color:var(--ac-m);background:var(--ac-l)}

/* ECOSYSTEM */
.eco-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.eco-item{display:flex;align-items:center;gap:10px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--rad);font-size:14px;font-weight:600;transition:border-color .15s,background .15s;cursor:pointer}
.eco-item:hover{border-color:var(--ac-m);background:var(--ac-l)}
.eco-item a{color:inherit}

/* CTA BAND */
.cta-band{background:var(--ac);position:relative;overflow:hidden;padding:clamp(56px,7vw,88px) var(--w);text-align:center}
.cta-band::before{content:'';position:absolute;top:-150px;left:-150px;width:400px;height:400px;border-radius:50%;background:rgba(255,255,255,.06)}
.cta-band::after{content:'';position:absolute;bottom:-100px;right:-100px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.04)}
.cta-band h2{color:#fff;position:relative}
.cta-band p{color:rgba(255,255,255,.8);font-size:17px;margin:14px auto 32px;max-width:46ch;position:relative}
.cta-btns{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;position:relative}
.cta-band .btn-w{background:#fff;color:var(--ac)}.cta-band .btn-w:hover{background:rgba(255,255,255,.92);transform:translateY(-1px)}
.cta-band .btn-wo{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.5)}.cta-band .btn-wo:hover{background:rgba(255,255,255,.1)}

/* NOTIFY */
.notify-form{display:inline-flex;gap:10px;max-width:440px;width:100%;position:relative}
.notify-form input{flex:1;height:48px;padding:0 16px;border:0;border-radius:var(--rad);font:inherit;font-size:15px;color:var(--ink)}
.notify-form .btn{flex:none;background:var(--ink);color:#fff}.notify-form .btn:hover{background:#1a1a1a}

/* SECTION LABELS */
.section-label{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ac);margin-bottom:12px}

/* FOOTER */
footer{background:var(--wash);border-top:1px solid var(--line);padding:40px var(--w) 28px}
.foot-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
.foot-links{display:flex;flex-wrap:wrap;gap:4px 18px}
.foot-links a{font-size:13px;color:var(--soft)}.foot-links a:hover{color:var(--ac)}
.foot-copy{font-size:13px;color:var(--muted)}
.wash{background:var(--wash)}

/* UTILS */
.text-soft{color:var(--soft)}

/* RESPONSIVE */
@media(max-width:960px){
  .hero{grid-template-columns:minmax(0,1fr)}
  .stats-grid{grid-template-columns:repeat(2,1fr);gap:24px}
  .stat-item+.stat-item::before{display:none}
  .feat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .how-grid{grid-template-columns:minmax(0,1fr);gap:28px}
  .how-grid::before{display:none}
  .how-step{text-align:left;padding:0}
  .how-num{margin:0 0 16px}
  .use-wrap,.eco-wrap{grid-template-columns:minmax(0,1fr)}
  .eco-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:620px){
  .feat-grid,.eco-grid{grid-template-columns:minmax(0,1fr)}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  nav .nav-links a.hm{display:none}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<nav>
  <a class="logo-wh" href="/"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M0 4a4 4 0 014-4h20a4 4 0 014 4v20a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="#1455c0"/><path d="M6 9l3.5 11L14 11l4.500 9L22 9" fill="none" stroke="#fff" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/></svg><b>WorkHub</b></a>
  <div class="sep"></div>
  <span class="app-nm">${app.name}</span>
  <div class="nav-links">
    <a href="#features" class="hm">Features</a>
    <a href="#how-it-works" class="hm">How it works</a>
    ${isLive
      ? `<a href="${app.loginUrl}" class="hm">Sign in</a><a href="${app.signupUrl}" class="btn btn-p btn-sm">${app.name === 'AnantaDrive®' ? 'See plans' : 'Sign up'}</a>`
      : `<a href="#notify" class="btn btn-p btn-sm">Get notified</a>`}
  </div>
</nav>

<section class="hero">
  <div>
    <div class="hero-label">
      ${ico(app.icon, app.color, 32)}
      ${statusDot}
    </div>
    <h1>${app.headline}</h1>
    <p class="text-soft">${app.description}</p>
    <div class="hero-cta">
      <a href="${ctaUrl}" class="btn btn-p">${ctaLabel}</a>
      ${isLive ? `<a href="${app.loginUrl}" class="btn btn-o">Sign in</a>` : ''}
    </div>
  </div>
  <div>
    <div class="browser">
      <div class="browser-bar">
        <div class="browser-dots"><div class="browser-dot"></div><div class="browser-dot"></div><div class="browser-dot"></div></div>
        <div class="browser-url">${app.id}.codevirussec.in</div>
      </div>
      ${app.preview}
    </div>
    <p class="cap">Product preview — sample data shown.</p>
  </div>
</section>

<div class="stats-band">
  <div class="stats-grid">
    ${app.stats.map(s => `<div class="stat-item"><div class="stat-num">${s[0]}</div><div class="stat-label">${s[1]}</div></div>`).join('')}
  </div>
</div>

<section class="band w" id="features">
  <div class="section-label">What ${app.name} does</div>
  <h2 style="margin-bottom:36px;max-width:22ch">Everything you need. Nothing you don't.</h2>
  <ul class="feat-grid" style="list-style:none">
    ${app.features.map(f => `<li class="feat-card">
      <div class="feat-icon">${ico(f.icon, app.color, 22)}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </li>`).join('\n    ')}
  </ul>
</section>

<section class="band w wash" id="how-it-works">
  <div style="text-align:center;margin-bottom:48px">
    <div class="section-label" style="justify-content:center;display:flex">How it works</div>
    <h2>Up and running in minutes</h2>
  </div>
  <div class="how-grid">
    ${app.howItWorks.map((s, i) => `<div class="how-step">
      <div class="how-num">${ico(s.icon, app.color, 24)}</div>
      <div style="font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ac);margin-bottom:6px">Step ${i+1}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>`).join('\n    ')}
  </div>
</section>

<section class="band w">
  <div class="use-wrap">
    <div>
      <div class="section-label">Who it's for</div>
      <h2 style="font-size:clamp(22px,2.5vw,30px)">Built for businesses like yours</h2>
      <p class="text-soft" style="margin-top:12px;font-size:15px">WorkHub apps are built for the way Indian businesses actually work — fast to set up, affordable, and in Indian rupees.</p>
    </div>
    <ul class="use-tags" style="list-style:none;align-content:start">
      ${app.useCases.map(u => `<li class="use-tag">${u}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="band w wash">
  <div class="eco-wrap" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:32px 64px;align-items:start">
    <div>
      <div class="section-label">The WorkHub suite</div>
      <h2 style="font-size:clamp(22px,2.5vw,30px)">Part of a connected suite</h2>
      <p class="text-soft" style="margin-top:12px;font-size:15px">${app.name} works alongside the other WorkHub apps. Use one, use a few, or use them all — each has its own sign-in for now.</p>
    </div>
    <ul class="eco-grid" style="list-style:none">
      ${otherApps(app.id).map(a => `<li class="eco-item">
        ${ico(a.icon, a.color, 20)}
        <a href="/${a.id}/">${a.name}</a>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>

${isLive
  ? `<section class="cta-band" id="start">
  <h2>Start using ${app.name} today</h2>
  <p>Create your account in a couple of minutes. No credit card needed to get started.</p>
  <div class="cta-btns">
    <a href="${app.signupUrl}" class="btn btn-w">${app.name === 'AnantaDrive®' ? 'See plans' : 'Sign up free'}</a>
    <a href="${app.loginUrl}" class="btn btn-wo">Sign in</a>
  </div>
</section>`
  : `<section class="cta-band" id="notify">
  <h2>${app.name} is coming soon</h2>
  <p>We are building ${app.name} right now. Leave your email and we will tell you the moment it is ready.</p>
  <div style="display:flex;justify-content:center;position:relative">
    <div class="notify-form"><input type="email" placeholder="Your email address" aria-label="Email for notification"><button class="btn">Notify me</button></div>
  </div>
</section>`}

<footer>
  <div class="foot-row">
    <a class="logo-wh" href="/"><svg viewBox="0 0 28 28" style="width:22px;height:22px" aria-hidden="true"><path d="M0 4a4 4 0 014-4h20a4 4 0 014 4v20a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="#1455c0"/><path d="M6 9l3.5 11L14 11l4.500 9L22 9" fill="none" stroke="#fff" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/></svg><b>WorkHub</b></a>
    <div class="foot-links">
      <a href="/">Home</a><a href="/#apps">All apps</a><a href="/#security">Security</a><a href="/#faq">Help</a>
    </div>
    <span class="foot-copy">&copy; 2026 WorkHub. All rights reserved.</span>
  </div>
</footer>

</body>
</html>`;
}

apps.forEach(app => {
  const dir = path.join(__dirname, app.id);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), generatePage(app), 'utf8');
  console.log(`✓ ${app.id}/index.html`);
});
console.log(`\n${apps.length} pages done.`);
