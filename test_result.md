#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
##   - task: "EmailJS forms (contact + appointment) with real keys"
    implemented: true
    working: true
    file: "lib/emailjs.js, components/forms/ContactForm.jsx, components/forms/AppointmentForm.jsx, .env.local -> frontend/.env"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: true
          agent: "main"
          comment: "Keys saved via platform secrets (written to /app/frontend/.env); /app/.env.local is a symlink to it so Next.js loads them (dev + build). One real test per form: EmailJS 200 OK; appointment success screen now scrolls into view on mobile; contact success toast shown (verified with intercepted request, no extra emails). Keys embedded in out/ build. Real inbox delivery to be confirmed by user. Do NOT send more real emails without user permission."

metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================
user_problem_statement: >
  Static Next.js 15 (App Router, output: 'export', trailingSlash) Bulgarian marketing site for Outsource Point
  (call-center outsourcing). No backend / no API routes / no database. Current round: full UI test with strong
  focus on the MOBILE version, verify the intermittent font problem is gone, fast loading, everything ready for upload.

backend:
  - task: "No backend (static export, no API routes)"
    implemented: true
    working: "NA"
    file: "N/A"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Project is intentionally a static site (no /api routes, no DB). Nothing to test on backend."

frontend:
  - task: "Self-hosted Montserrat font (fix intermittent fallback font)"
    implemented: true
    working: true
    file: "app/layout.js, app/fonts/montserrat-latin-cyrillic.woff2"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Root cause: next/font/google downloaded the font from Google at build/dev time; when that failed the site fell back to Arial (or build failed). Now next/font/local with a 47KB subset (Latin+Cyrillic, Bulgarian forms, weights 100-900). No Google Fonts requests. Verified computed font = Montserrat on 14 pages."
  - task: "Mobile layout - no horizontal scroll 320-768px"
    implemented: true
    working: true
    file: "app/page.js, components/layout/PageHeader.jsx, app/globals.css, big CTA buttons in several pages"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: true
          agent: "testing"
          comment: "RE-TEST PASS: 19 routes x 320/360/390/414 -> scrollWidth === innerWidth everywhere. NPS H1 = 30px at 390, /kol-tsentar-uslugi/ & /za-nas/ = 36px at 390, NPS & kol-tsentar = 48px at 1920. Minor: /politika-za-poveritelnost/ H1 at 360 has scrollWidth 333 > clientWidth 328 (word 'поверителност' 13 letters, below the 14 threshold) but text right edge 349 < 360 viewport, not cut, no h-scroll."
        - working: true
          agent: "main"
          comment: "Home hero CTA button was 342px wide -> horizontal scroll at 360px. Added max-[374px] padding/text rules to big buttons, max-[359px] smaller h1, heading word-wrap < 360px. Scan: no horizontal scroll on 17 routes at 320/360/375/390/414/768."
        - working: false
          agent: "testing"
          comment: "/blog/nps-i-udovletvorenost-na-klientite/ H1 overflow at 360/390 (word 'удовлетвореност' at 36px wider than container). All other routes passed."
        - working: true
          agent: "main"
          comment: "PageHeader now picks the title size automatically: titles with a word of 14+ letters use text-3xl below 640px (sm:text-4xl, md:text-5xl unchanged); other titles unchanged (text-4xl). Own scan: 19 routes incl. all 6 blog posts -> no horizontal scroll at 320/360/390/414."
  - task: "Lazy-loaded mobile menu (Sheet) + services submenu"
    implemented: true
    working: true
    file: "components/layout/Navigation.jsx, components/layout/MobileMenu.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Mobile menu panel moved to MobileMenu.jsx and loaded via next/dynamic (prefetched after load / on pointerdown). Opens on first tap, services submenu with 3 items, closes after link tap."
  - task: "Performance: hero mobile image + preload, responsive images, toaster only on form pages, lazy Google map"
    implemented: true
    working: true
    file: "components/HeroPreload.jsx, lib/images.js, components/FormToaster.jsx, components/LazyMap.jsx, public/.htaccess"
    stuck_count: 0
    priority: "medium"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Lighthouse mobile on static build: Perf 97 on home/services/chat/blog/contacts, CLS 0, TBT 30-50ms, BP 100, SEO 100."
  - task: "All pages, navigation, dropdown, FAQ, forms validation, 404"
    implemented: true
    working: true
    file: "app/**"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Regression check after refactor."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 2
  run_ui: true

test_plan:
  current_focus:
    - "Mobile layout - no horizontal scroll 320-768px"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    - agent: "main"
      message: "Static site, no backend. Please run a full UI test with MOBILE priority (360x780, 390x844, 414x896) plus desktop 1920x800. EmailJS keys are NOT configured on purpose: do not expect real emails; a submit should show an error toast gracefully."

#====================================================================================================
# Testing agent run (test_sequence 1) - full UI regression, mobile priority
#====================================================================================================
testing_agent_results:
  - task: "Mobile layout - no horizontal scroll 320-768px"
    working: false
    comment: "FAIL only on /blog/nps-i-udovletvorenost-na-klientite/ at 390 and 360 (scrollWidth 392 > innerWidth). H1 uses 'text-4xl max-[359px]:text-3xl md:text-5xl'; the unbreakable word 'удовлетвореност' (36px) is wider than the 328px container -> clipped on the right + horizontal scroll (360: word cut off at screen edge; 414 OK). All other 20 routes: no h-scroll at 360/390/414/320/768. Fix: add break-words/hyphens-auto or smaller font (e.g. text-3xl) for post h1 / PageHeader h1 below ~420px."
  - task: "Lazy-loaded mobile menu"
    working: true
    comment: "PASS at 390/360/414: opens on first tap, services submenu 3 links with correct texts, each link navigates and closes menu, Начало/За нас/Екип/Блог/Контакти/Запазете час work, X closes, works after client-side nav and on direct-open page."
  - task: "Self-hosted Montserrat font"
    working: true
    comment: "PASS: h1 font-family 'montserrat', document.fonts has loaded montserrat on all routes; no fonts.googleapis/gstatic requests from site (only from the Google Maps iframe on /kontakti/, third-party, expected)."
  - task: "All pages, navigation, dropdown, FAQ, forms validation, 404"
    working: true
    comment: "PASS: 17 routes + 2 extra posts all 200, 1 h1, no blank page; hero-mobile.webp <768 and hero.webp >=768; images all load (team *-480, services-call-center-800); FAQ 10/8 items toggle; home 12 industry links w/ valid anchors; blog 6 posts, each with 2 service cards + 3 related; Coming Soon page; contact map iframe loads; forms: empty submit blocked by HTML5 required incl. consent; valid submit -> sonner error toast top-center (EmailJS public key missing), no crash; footer links OK; go-to-top works; 404 pages (/nyama-takava/, /uslugi/, /ceni/) show custom Bulgarian 404; desktop dropdown hover/click/Escape/outside-click OK, no badge, one-line, active highlighted, appointment btn OK. Console errors are only expected 404 resource and EmailJS 'public key is required'."
    - agent: "main"
      message: "Fixed the reported H1 overflow on /blog/nps-i-udovletvorenost-na-klientite/ (PageHeader auto title size). Please re-verify horizontal scroll on ALL pages incl. all 6 blog posts at 320/360/390/414 and that normal page titles (e.g. /kol-tsentar-uslugi/, /za-nas/) still render at 36px on 390px while the NPS post title is 30px; desktop 1920 title size 48px unchanged."

  - agent: "testing"
    message: "Re-test of H1 fix: PASS on all 19 routes at 320/360/390/414, no horizontal scroll; font sizes as expected; NPS screenshots at 360/390 show full H1 inside the screen. Note: /app/.env missing so tested via http://localhost:3000 (next dev)."
    - agent: "main"
      message: "Launch prep: /ceni/ -> /kontakti/ 302 in public/.htaccess; whole .htaccess verified on temporary local Apache 2.4 (redirects, 404 status, caching, security headers, brotli/gzip). No UI code changes in this step."
