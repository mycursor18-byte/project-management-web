📄 Business Requirement Document (BRD)

Project Title: Digitalization Project Management & Change Management Website
Prepared For: Çelebi Aviation Holding
Prepared By: Celebi Digital
Date: 18-09-2025

1. Introduction

The purpose of this document is to define the business requirements for a Project Management & Change Management Website. The system will enable effective tracking, monitoring, and management of organizational projects and change requests. The website will provide analytics dashboards, project management modules, and change management modules to improve visibility, accountability, and decision-making.

2. Objectives

Provide a Project Management Dashboard with detailed analytics for tracking project status, progress, and priorities.

Create a Project Management Module where staff can add, edit, and update project details.

Develop a Change Management Module to manage, monitor, and approve change requests effectively.

Ensure a centralized platform that integrates both Project Master List and Change Management List data.

3. Scope

The website will have three main components:

3.1 Project Management Dashboard

Visual analytics (charts, graphs, KPIs) showing:

Projects by Status (LIVE, FRD, TBE, etc.)

Projects by Country & Priority

Project Timelines (Start & End Dates)

Project Managers and their assigned workloads

Delayed vs On-Time projects

Export functionality (Excel, PDF)

3.2 Project Management Module

CRUD (Create, Read, Update, Delete) operations for project records.

Fields: Sr.No, Load Type, Country, Project Name, Priority, App, Dashboard availability, Status, Dates, Project Manager, Remarks.

Role-based access (Admin, Project Manager, Staff).

Notifications for status updates and nearing deadlines.

3.3 Change Management Module

CRUD operations for change requests.

Fields: CM Number, Company, Change Request Category, Project Name, Description, Requestor, Request Date, Change Item, Priority, Risk Level, Change Process Status, Implementation Status, Dates.

Workflow for approvals (Draft → Review → Approved → Implemented).

Risk & priority classification dashboard.

Change history log for audit.

4. Functional Requirements

User Authentication & Role Management

Dashboard with filters (Country, Priority, Project Manager, Status)

Real-time data entry & updates

Reporting & Export options

Audit trail for changes in project & change requests

Mobile & Desktop responsive design

5. Non-Functional Requirements

Performance: Dashboard should load within 3 seconds.

Scalability: Support up to 10,000 projects and change requests.

Security: Role-based access, data encryption, secure login.

Usability: Intuitive UI, minimal training required.

Integration: Future integration with PowerApps / SharePoint / MS Teams possible.

6. Data Sources

Project Master List → Source for Project Management Module

Change Management List → Source for Change Management Module

7. Stakeholders

Project Managers

Department Heads

Change Request Owners

IT Team (Admins)

Senior Leadership (Dashboard Viewers)

8. Deliverables

Web Application with Dashboard, Project Management Module, and Change Management Module.

User Guide & Training Materials.

Admin Console for managing users and roles.