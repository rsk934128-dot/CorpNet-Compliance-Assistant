# CorpNet Compliance Assistant

CorpNet Compliance Assistant is an AI-powered web application designed to help businesses manage their corporate compliance obligations effortlessly. By leveraging generative AI, the app analyzes legal documents, identifies compliance tasks, and helps users track deadlines and requirements, ensuring they stay ahead of legal and regulatory demands.

This application is built with Next.js, Firebase, and Google's Generative AI.

## Key Features

- **AI-Powered Document Analysis:**
  - **Summarization:** Get concise, AI-generated summaries of lengthy legal documents like Terms & Conditions or partnership agreements.
  - **Obligation Identification:** Automatically extract actionable tasks, requirements, and deadlines from document text.
  - **Gap Analysis:** Compare your current company practices against the terms in a document to identify potential compliance gaps.

- **Automated Compliance Tracking:**
  - All identified tasks and obligations are automatically saved to a centralized **Compliance Tracker**.
  - Users can view all their tasks from different documents in one place and manage their status.

- **User Authentication:** Secure and easy login using Google accounts, powered by Firebase Authentication.

- **Scalable Firestore Backend:** All data, including user information, companies, documents, and compliance tasks, is stored securely in Firestore, with a data model designed for security and scalability.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Backend & Database:** [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **AI / Generative AI:** [Google AI & Genkit](https://firebase.google.com/docs/genkit)
- **UI & Styling:** [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)

## Getting Started

This is a Next.js project bootstrapped with `create-next-app`.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/corpnet-compliance-assistant.git
   ```
2. Navigate to the project directory:
   ```bash
   cd corpnet-compliance-assistant
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.
