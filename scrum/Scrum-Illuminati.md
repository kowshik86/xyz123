# Scrum Notes

## <Date> 20/08/2025

**Sai Ritesh**-Wireframes Implemented: Created placeholder pages based on Product team’s wireframes.

Report Pothole Page:
Clean form with fields (Location, Severity, Description, Photo upload).

Auto-filled report info (user, date).

Navigation bar with role-aware options.

Submit button to finalize reports.

Pothole Detail & Dashboard Pages:

Dashboard: summary cards (Reported, Under Repair, Completed), list views, and progress tracking placeholders.

Pothole Detail: static layout showing location, severity, description, photos, status, and action buttons (Start Repair, Update Progress, Mark Complete).
Consistent styling (severity color-coding, card-based design, responsive layout).

TL score (0-100) :100

**Charmi Bai**-API Review with Mobile Team: Found key differences in auth (cookies vs. tokens), image upload formats, location services, notifications (Web Push vs. FCM), and offline sync (Android-only).

Wireframes: Placeholder pages created; added reusable components 
            (Header, Navigation, Footer, PrivateRoute).

Authentication: Implemented JWT-based login/register with bcrypt and secure route protection.

Improvements: Modular components + Tailwind responsive design.

Next: Standardize API formats, finalize offline sync & notifications, continue wireframe-based page builds.

 TL score (0-100) :100

**Rasagna**-Wireframe Implementation – Profile Page

Created placeholder Profile page for municipality users.

Displays key details: Name, Email, Role, Phone, Department, Account Status, Membership Date.

Added Edit Profile option for updating details.

Integrated top navigation bar (Report Pothole, Dashboard, Map View, Logout).

Profile section highlights user’s contributions:

Submitted reports.
Progress on ongoing fixes.
Achievements/badges earned.
Layout maintains consistency with existing pages (card-based, responsive, severity/status color coding where needed).

TL score (0-100) :100

**Thanmayee**-Wireframe Implementation – Municipality Dashboard Page

Built placeholder Municipality Dashboard for staff to track/manage potholes.

Header/Nav bar: App title, user role (municipality), and links (Report Pothole, Dashboard, Map View, Profile, Logout).

Summary Cards: Counts for Reported, Under Repair, Completed.

Reported Potholes List: Card layout with location, date, reporter, severity (High/Medium/Low), and actions (View Details, Start Repair).

Responsive design with mock/static data to align with wireframe.

Routing/navigation connected with other placeholder pages.

TL score (0-100) :90

**Pooja Sree**-Wireframe Implementation – Home Page

Created placeholder Home Page for Pothole Mapper application.

Header/Nav bar: App title with options for Report Pothole, Dashboard, Map View, Profile, Logout.

Quick Summary Section: Displays counts of potholes (Reported, Under Repair, Completed).

Call-to-Action: Encourages users to report new potholes.

Sign-In Option: Provides access to detailed tracking, reporting, and management features.

Clean, simple interface designed to focus on road safety and efficient pothole management.

TL score (0-100) :90

**Nishanth Roy**-
Wireframe Implementation – Login & Signup Page

Built authentication UI with React + Tailwind CSS.

Sign In Form:
Inputs for Email + Password.

“Sign In” button.

Link to Sign Up for new users.

Sign Up Form:

Inputs for Full Name, Email, Password, Confirm Password.

“Create Commuter Account” button.

Info note explaining Commuter vs Municipality account rules.

Link to Sign In for existing users.

clean, responsive placeholder design matching Product team’s wireframe.

TL score (0-100) :90

## <Date> 30/08/2025

Sai Ritesh – Deployment & Cloud Setup

Deployed application code to cloud environment.

Configured setup for smooth accessibility and integration.

Ensured initial testing after deployment.

TL Score: 100

Charmi Bai – Reusable Components

Designed and implemented reusable UI components (Header, NavBar, Footer, etc.).

Improved code modularity and maintainability.

Ensured responsive design with Tailwind.

TL Score: 100

Rasagna – Database Setup

Set up database for pothole reports and user management.

Defined schema for commuters and municipality users.

Configured DB connections with backend.

TL Score: 100

Pooja Sree – Map Integration APIs

Researched and identified APIs for map integration (location tracking & pothole plotting).

Validated feasibility for real-time updates.

Documented API usage for team reference.

TL Score: 100

Thanmayee – JWT Token Implementation

Worked on JWT-based authentication.

Secured routes for commuters and municipality users.

Integrated with backend auth flow.

TL Score: 100

Nishanth Roy – Mock Code Testing

Performed testing with mock data/code to validate features.

Helped identify early bugs in UI and API connections.

Ensured stability before deployment.

TL Score: 100

* <updates on currently assigned tasks>
* <url to any pull requests>
* <url to any newly assigned tasks during the scrum>


