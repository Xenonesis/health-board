Create a **production-quality Medical Inquiry Form for MediserveIndia**, a medical-tourism patient assistance platform focused on patients seeking treatment in India.

The form must feel **premium, trustworthy, simple, healthcare-focused, highly responsive, and easy for international patients to complete**.

Use the following tech stack:

* Next.js
* TypeScript
* Tailwind CSS
* shadcn/ui
* React Hook Form
* Zod validation
* Supabase PostgreSQL
* Supabase Auth
* Supabase Storage for medical reports

Do not create unnecessary complexity. Follow the **KISS principle**.

---

# 1. Main Goal

The form's purpose is:

**Patient → Enter details → Select treatment → Explain medical condition → Upload reports → Submit inquiry → Lead appears in Admin CRM**

The form should be optimized for conversion and should not overwhelm the patient.

Main heading:

**Get Medical Assistance in India**

Supporting text:

**Share your medical requirements and reports with us. Our patient assistance team will review your inquiry and contact you through WhatsApp.**

---

# 2. UI/UX Requirements

Create a modern multi-step form instead of displaying every field on one long page.

Use this step flow:

**Step 1 — Personal Details**
**Step 2 — Medical Information**
**Step 3 — Medical Reports**
**Step 4 — Review & Submit**

At the top, show a clear progress indicator:

`Personal Details → Medical Information → Reports → Review`

Requirements:

* Mobile-first design
* Fully responsive
* Clean healthcare interface
* Premium typography
* Strong visual hierarchy
* Generous spacing
* Accessible labels
* Clear validation states
* Large touch-friendly controls
* No unnecessary animations
* No excessive gradients
* No glassmorphism overload
* No AI-slop design
* Professional healthcare appearance
* Smooth but subtle transitions between steps
* User should clearly understand what to do at every point

Use cards/sections where appropriate.

---

# 3. Step 1 — Personal Details

Heading:

**Tell Us About Yourself**

Description:

**We need a few basic details so our patient assistance team can contact you.**

Fields:

### Full Name

* Required
* Text input
* Placeholder: `Enter your full name`

### Email Address

* Required
* Email validation
* Placeholder: `you@example.com`

### Phone Number

* Required
* International phone input
* Country code selector
* Placeholder appropriate for selected country

### WhatsApp Number

* Required
* International number
* Country code selector

Add checkbox:

`My WhatsApp number is the same as my phone number`

If checked, automatically copy the phone number.

### Country

* Required
* Searchable country dropdown

Examples:

* India
* Bangladesh
* Nigeria
* Kenya
* UAE
* Saudi Arabia
* Iraq
* Afghanistan
* Nepal
* Uzbekistan
* Tanzania
* Ethiopia
* Others

Do NOT hardcode only these countries; provide a complete searchable country list.

### City

* Optional
* Text input

### Age

* Required
* Number input
* Reasonable validation

### Gender

Options:

* Male
* Female
* Other
* Prefer not to say

Keep the UX respectful and simple.

---

# 4. Step 2 — Medical Information

Heading:

**Tell Us About Your Medical Needs**

Description:

**Provide the information you currently have. You can upload medical documents in the next step.**

---

## Treatment Required

Required searchable select.

Treatments should be fetched dynamically from the Supabase `treatments` table.

Example options:

* Cancer Treatment
* Heart Surgery
* Liver Transplant
* Kidney Transplant
* Bone Marrow Transplant
* Knee Replacement
* Hip Replacement
* IVF
* Neurosurgery
* Cosmetic Surgery
* Dental Treatment

Also provide:

**Other / Not Sure**

If `Other / Not Sure` is selected, show:

`Please describe the treatment or medical assistance you need`

---

## Diagnosis / Medical Condition

Required textarea.

Placeholder:

`Please briefly describe the patient's diagnosis or medical condition.`

Add supporting text:

`If you don't know the exact diagnosis, describe the symptoms or medical issue.`

---

## Medical History

Optional textarea.

Placeholder:

`Previous treatments, surgeries, ongoing medications, or relevant medical history`

---

## Current Condition

Optional textarea.

Placeholder:

`Describe the patient's current condition`

---

## Preferred Hospital

Optional searchable selector.

Fetch published hospitals dynamically from Supabase.

Default option:

`No preference`

Supporting text:

`Leave this as "No preference" if you would like MediserveIndia to assist you.`

---

## Preferred City in India

Optional selector.

Examples:

* Delhi NCR
* Mumbai
* Chennai
* Bengaluru
* Hyderabad
* Kolkata
* Gurugram
* No Preference
* Other

---

## Expected Travel Timeline

Optional.

Options:

* As soon as possible
* Within 1 month
* 1–3 months
* 3–6 months
* Just exploring options
* Not sure

This does NOT create a full travel or visa module.

---

## Additional Notes

Optional textarea.

Placeholder:

`Anything else you would like our team to know?`

Character count should be visible.

---

# 5. Step 3 — Medical Reports

Heading:

**Upload Medical Reports**

Supporting text:

**Upload any reports that may help us understand the medical case. You can also submit the inquiry without reports and provide them later.**

Medical report upload must therefore be **optional**.

Supported file types:

* PDF
* JPG
* JPEG
* PNG

Use a configurable maximum file size, preferably around 10 MB per file unless project configuration specifies otherwise.

Allow multiple file upload.

UI should provide a proper drag-and-drop area:

**Drag and drop medical reports here**

or

**Browse Files**

Show:

* File name
* File type/icon
* File size
* Upload progress
* Success state
* Error state
* Remove button

Users should be able to remove a selected document before submitting.

Do not implement OCR.

Do not implement a DICOM viewer.

Do not make medical reports publicly accessible.

Use a **private Supabase Storage bucket**.

---

# 6. Medical Report Security

This is mandatory.

Medical documents must:

* Use private Supabase Storage
* Never expose unrestricted public URLs
* Be associated with the correct patient and inquiry
* Only be accessible by the patient who owns them and authorized admin/staff
* Use secure server-side authorization
* Use Supabase RLS where applicable
* Validate file types server-side
* Validate file sizes server-side
* Generate secure temporary/signed URLs where document viewing is required
* Never trust client-side authorization alone

---

# 7. Step 4 — Review & Submit

Heading:

**Review Your Inquiry**

Show a clean summary grouped into:

### Patient Details

* Full Name
* Country
* City
* Email
* Phone
* WhatsApp
* Age
* Gender

### Medical Details

* Treatment
* Diagnosis
* Medical History
* Current Condition
* Preferred Hospital
* Preferred City
* Travel Timeline
* Additional Notes

### Medical Reports

Display all uploaded filenames.

Each section should have an:

**Edit**

action that returns the user to the relevant form step without losing existing data.

---

# 8. Consent

Before submission provide required checkbox:

`I confirm that the information provided is accurate to the best of my knowledge and I consent to MediserveIndia using this information to assist with my medical inquiry.`

Provide links/placeholders for:

* Privacy Policy
* Terms & Conditions

Do NOT include misleading consent wording.

---

# 9. Submit CTA

Primary button:

**Submit Medical Inquiry**

During submission:

* Disable button
* Show loading state
* Prevent duplicate submissions
* Preserve input if submission fails

Do not show fake success before the database transaction completes.

---

# 10. Successful Submission

After successful submission show a polished success screen.

Heading:

**Your Medical Inquiry Has Been Submitted**

Message:

**Thank you for contacting MediserveIndia. Our patient assistance team will review your information and medical reports.**

Show:

### Inquiry Reference

Example:

`MSI-2026-001245`

Generate a user-friendly unique reference number automatically.

Then provide:

**View My Inquiry**

and

**Chat With Us on WhatsApp**

The WhatsApp CTA should use WhatsApp Click-to-Chat.

Generate a prefilled message similar to:

`Hello MediserveIndia, I recently submitted medical inquiry {INQUIRY_REFERENCE} and would like assistance regarding my case.`

Do NOT implement email notifications.

Do NOT implement WhatsApp Business API automation.

---

# 11. Guest vs Logged-in Behavior

Preferred MVP approach:

A patient should be encouraged to log in or create an account before the final inquiry is created.

If the user is already authenticated:

* Pre-fill available profile information
* Do not ask them to re-enter data unnecessarily

If not authenticated:

Allow completion of the form where practical, then request account creation/sign-in at an appropriate stage without destroying their entered data.

Avoid forcing authentication immediately on the first screen if doing so hurts conversion.

Implement this flow cleanly according to existing application authentication architecture.

---

# 12. Database

Use proper normalized Supabase/PostgreSQL storage.

The main inquiry record should contain fields conceptually similar to:

```text
id
reference_number
patient_id
treatment_id
preferred_hospital_id
country
city
age
gender
phone
whatsapp
diagnosis
medical_history
current_condition
preferred_city
travel_timeline
additional_notes
status
assigned_to
next_follow_up_at
created_at
updated_at
```

Medical documents should use a separate `medical_reports` table, conceptually:

```text
id
inquiry_id
patient_id
file_name
storage_path
file_type
file_size
created_at
```

Do not duplicate information unnecessarily if patient profile information already lives in the `profiles` or `patients` table.

Follow the existing project database architecture if it already exists.

---

# 13. Default Inquiry Status

Every new medical inquiry should initially receive:

**New**

Do NOT expose internal CRM operations to patients.

Admin can later change status to values such as:

* New
* Contacted
* Reports Pending
* Reports Received
* Under Review
* Hospital Coordination
* Treatment Proposal Shared
* Follow-up
* Converted
* Lost
* Closed

---

# 14. Admin Integration

Once submitted, the inquiry must immediately appear in:

**Admin → Leads**

Lead row should display:

* Inquiry Reference
* Patient Name
* Country
* Treatment
* WhatsApp Number
* Status
* Assigned Staff
* Created Date

Admin should be able to open the inquiry and see:

* Patient information
* Complete medical information
* Uploaded reports
* Lead status
* Lead notes
* Assignment
* Follow-up date
* WhatsApp CTA

The form is not complete if data only reaches the frontend and is not integrated into the actual CRM.

---

# 15. WhatsApp Click-to-Chat

After submission and inside the patient portal provide:

**Chat on WhatsApp**

Admin Lead Detail should also have:

**Open WhatsApp**

Clicking should open:

```text
https://wa.me/{number}?text={encoded_message}
```

Messages should be URL encoded.

No email notification functionality should be created.

---

# 16. Validation

Use React Hook Form + Zod.

Provide both:

* Client-side validation
* Server-side validation

Validation must include:

* Required fields
* Valid email
* Valid phone/WhatsApp
* Age limits
* Maximum text lengths
* File format
* File size
* Maximum file count
* Database IDs
* Invalid/malicious input

Do not rely exclusively on HTML `required`.

---

# 17. Error Handling

Create clear user-friendly error states.

Examples:

`Please enter your full name.`

`Enter a valid WhatsApp number.`

`This file type is not supported.`

`The selected file exceeds the upload limit.`

`We couldn't submit your inquiry. Your information has been preserved. Please try again.`

Never expose raw:

* Supabase errors
* SQL errors
* Stack traces
* Internal IDs
* Server information

to users.

---

# 18. Autosave / Data Preservation

Where practical, preserve form progress between steps.

If the page refreshes accidentally, try to restore unsent form data through an appropriate safe mechanism.

Do NOT persist sensitive uploaded medical report contents insecurely in browser storage.

---

# 19. Accessibility

Follow WCAG-friendly patterns.

Requirements:

* Labels associated with fields
* Keyboard navigation
* Visible focus states
* Accessible error messages
* `aria-describedby` where useful
* Proper headings
* Sufficient contrast
* Screen-reader-friendly progress indicator
* Buttons with explicit labels
* Do not rely solely on color for status/error communication

---

# 20. Responsive Behaviour

### Mobile

Use one-column form.

Progress display can become compact.

Sticky bottom action may contain:

**Continue**

but must not hide content.

### Tablet

Maintain comfortable centered form width.

### Desktop

Recommended main form width approximately:

`700–900px`

Optionally show a subtle supporting sidebar containing:

* Secure & Confidential
* Patient Assistance
* WhatsApp Support

Do not distract from form completion.

---

# 21. Trust Elements

Include subtle trust messaging such as:

**Your medical information is kept private and is only used to assist with your inquiry.**

Another optional microcopy:

**Need help completing this form? Chat with our patient assistance team on WhatsApp.**

Do not make unsupported claims such as:

* Guaranteed treatment
* Guaranteed cure
* 100% success
* Best doctors in India

unless these claims are explicitly supported elsewhere.

---

# 22. Loading States

Provide proper loading/skeleton states for:

* Treatments
* Hospitals
* Country selector if dynamically loaded
* Existing patient information
* Uploading reports
* Form submission

Avoid layout shifts.

---

# 23. Empty/Fallback States

If treatments cannot load:

Show:

**Unable to load treatments right now. You may select "Other / Not Sure" and describe your requirement.**

If hospitals cannot load:

Keep:

**No preference**

available.

A non-critical API failure should not unnecessarily prevent the patient from submitting an inquiry.

---

# 24. Performance

Keep this form fast.

Requirements:

* Avoid excessive JS
* Lazy-load heavy components
* Optimize selectors
* Do not load unnecessary admin code
* Compress/optimize UI assets
* Prevent unnecessary re-renders
* Avoid a huge client-side dependency merely for one component

---

# 25. Security

Implement:

* Authentication checks
* Authorization
* RLS
* CSRF-safe architecture according to framework patterns
* Rate limiting / abuse protection where appropriate
* Server-side validation
* Secure file handling
* Private medical files
* No public patient data
* No client-controlled `patient_id`
* No trust in hidden inputs for authorization
* Sanitization/secure rendering of user-provided text
* Environment variables for secrets
* Never expose Supabase service-role key to browser

---

# 26. Design Direction

Use a visual style suitable for a modern international healthcare platform.

Suggested characteristics:

* White or subtle neutral surfaces
* Professional healthcare accent color from existing MediserveIndia branding
* Soft borders
* Moderate card radius
* Subtle shadows
* Excellent typography
* Clean icons
* Plenty of whitespace

Do NOT copy another company's UI.

Do NOT create a generic template-looking page.

Create a distinctive **MediserveIndia** visual identity consistent with the rest of the application.

---

# 27. Components

Break the implementation into reusable focused components.

Suggested architecture:

```text
MedicalInquiryForm
├── InquiryProgress
├── PersonalDetailsStep
├── MedicalDetailsStep
├── MedicalReportsStep
├── InquiryReviewStep
├── InternationalPhoneInput
├── CountrySelect
├── TreatmentSelect
├── HospitalSelect
├── MedicalReportUploader
├── ConsentField
└── InquirySuccess
```

Avoid one giant component.

---

# 28. Code Quality

Requirements:

* TypeScript strictness
* No `any` unless truly justified
* Reusable types
* Shared Zod schemas
* Clean server/client boundaries
* Small focused components
* No duplicate logic
* No dead imports
* No dead files
* No console logs in production
* Meaningful naming
* Proper loading/error states
* Follow existing project's conventions

---

# 29. Do Not Implement

Do NOT add:

* Hospital Portal
* Hospital Login
* Hospital Quotations
* Doctor Portal
* Email notifications
* Payment gateway
* Video consultation
* Travel booking
* Visa management workflow
* Insurance system
* AI medical diagnosis
* OCR
* DICOM viewer
* Live-chat system
* WhatsApp Business API
* Mobile app functionality

These are outside this MVP.

---

# 30. Final End-to-End Flow

The completed experience should work exactly like:

```text
Patient visits MediserveIndia
        ↓
Clicks "Get Medical Assistance"
        ↓
Step 1: Personal Information
        ↓
Step 2: Medical Information
        ↓
Step 3: Upload Reports
        ↓
Step 4: Review
        ↓
Consent
        ↓
Submit
        ↓
Secure database record created
        ↓
Private medical reports stored
        ↓
Unique inquiry reference generated
        ↓
Lead immediately appears in Admin CRM
        ↓
Success screen
        ↓
Patient can open WhatsApp
        ↓
Admin follows up through CRM + WhatsApp
```

---

# 31. Definition of Done

Do not consider this task complete merely because the form visually renders.

It is complete only when:

* All four steps work
* Validation works
* Back/Next navigation works
* Entered data is preserved between steps
* Treatments load dynamically
* Hospitals load dynamically
* Patient details are stored correctly
* Inquiry is stored correctly
* Reports upload securely
* Reports remain private
* Inquiry reference is generated
* New inquiry receives `New` status
* Admin CRM receives the lead
* Admin can access the lead
* Admin can securely access reports
* WhatsApp Click-to-Chat works
* No email notification is implemented
* Error states work
* Loading states work
* Mobile responsiveness works
* Authorization works
* RLS is tested
* Duplicate submissions are prevented
* TypeScript passes
* Linting passes
* Production build passes
* Existing MediserveIndia functionality is not broken

Before claiming completion, test the complete journey from a fresh patient session through Admin Lead Detail.

The final result should feel like a **real production MediserveIndia patient intake system**, not a static demo form.
