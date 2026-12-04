# DevAtlas — Learn. Build. Master.

DevAtlas is a structured learning platform for developers. It brings programming concepts, web development notes, technology-based learning paths, project ideas, and developer resources together in one place.

**Live Website:** https://dev-atlas-mu.vercel.app  
**GitHub Repository:** https://github.com/ankitanuragi1/DevAtlas

---

## About the Project

Learning development can become confusing when topics are scattered across different websites and resources. DevAtlas aims to make learning more organized by presenting technologies and topics in a structured format.

The platform is designed to help learners:

- Learn programming and web development concepts step by step.
- Browse notes by technology and topic.
- Track learning progress.
- Explore developer roadmaps.
- Find project ideas for practical learning.
- Discover additional developer resources.

---

## Features

### 1. Structured Learning

Browse learning topics organized by technology and category, including:

- Frontend Development
- Backend Development
- Databases
- Programming Languages
- Tools and DevOps

The technology catalog currently includes HTML, CSS, JavaScript, TypeScript, React, Node.js, Express.js, MongoDB, MySQL, C++, Python, Java, Git, GitHub, and Docker.

### 2. Topic-Based Notes

Learning content is stored as MDX files. Each topic can have its own page with structured explanations and code examples.

### 3. Learning Interface

The learning interface includes topic navigation, a learning sidebar, topic information, and previous/next topic navigation.

### 4. Learning Progress

The interface includes learning progress and topic completion controls. It also provides recently viewed topics and reading-progress components.

### 5. Search

The learning interface includes topic search and a search dialog to help users find relevant learning content.

### 6. Projects

The Projects page presents project ideas with search and filtering options, including project level and category.

### 7. Roadmaps

The Roadmaps page presents developer learning paths such as Frontend Developer, Full Stack Developer, Backend Developer, JavaScript Developer, Database Developer, and Mobile Developer.

### 8. Resources

The Resources page provides categories for documentation, cheat sheets, developer tools, GitHub, learning websites, and video resources.

### 9. Theme Support

The application includes a theme provider and theme toggle for the interface.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 | React framework and application routing |
| React 19 | User interface |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS 4 | Styling and responsive layouts |
| shadcn/ui and Radix UI | UI component foundation |
| Lucide React | Icons |
| MDX | Markdown-based learning content with JSX support |
| next-themes | Theme management |
| Shiki | Code syntax highlighting |
| gray-matter | Markdown frontmatter support |
| ESLint | Code linting |

---

## Project Structure

```text
DevAtlas/
├── app/
│   ├── learn/
│   │   ├── page.tsx
│   │   └── [technology]/
│   │       ├── page.tsx
│   │       └── [topic]/
│   │           ├── page.tsx
│   │           ├── loading.tsx
│   │           ├── error.tsx
│   │           └── not-found.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── resources/
│   │   └── page.tsx
│   ├── roadmaps/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── common/
│   ├── footer/
│   ├── home/
│   ├── layout/
│   ├── learn/
│   ├── navigation/
│   ├── notes/
│   ├── search/
│   ├── theme/
│   └── ui/
├── content/
│   └── javascript/
│       └── *.mdx
├── data/
│   ├── technologies.ts
│   ├── topics.ts
│   └── topicGroups.ts
├── lib/
│   ├── content.ts
│   ├── highlight.ts
│   ├── learning/
│   └── utils.ts
├── public/
│   └── images/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

### Important Directories

| Path | Description |
| --- | --- |
| `app/` | Application pages and routes |
| `components/` | Reusable UI components |
| `components/notes/` | Components used to display learning notes |
| `components/learn/` | Learning navigation and progress components |
| `components/search/` | Search interface components |
| `content/` | MDX learning content |
| `data/` | Technology catalog and topic metadata |
| `lib/` | Content loading, highlighting, and utility functions |
| `public/` | Static assets such as images and logos |

---

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ankitanuragi1/DevAtlas.git
```

### 2. Open the Project Directory

```bash
cd DevAtlas
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

---

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

Before deployment, run:

```bash
npm run lint
npm run build
```

---

## Adding Learning Content

Learning content is stored in the `content/` directory as `.mdx` files.

For example, to add a new JavaScript topic:

```text
content/
└── javascript/
    ├── introduction.mdx
    ├── variables.mdx
    └── new-topic.mdx
```

### Step 1: Add the MDX File

Create a new file inside the relevant technology folder:

```text
content/javascript/new-topic.mdx
```

Write the lesson using Markdown and supported MDX syntax.

Example:

````mdx
# JavaScript New Topic

Explain the concept in simple language.

## Example

```js
const message = "Hello DevAtlas";
console.log(message);
```
````

### Step 2: Add Topic Metadata

Add the topic to the corresponding technology entry in `data/topics.ts`.

A topic entry follows this structure:

```ts
{
  slug: "new-topic",
  title: "New Topic",
  description: "A short explanation of the topic.",
  level: "Beginner",
  duration: "15 min",
}
```

The `slug` should match the MDX filename without the `.mdx` extension.

### Step 3: Add It to Topic Groups (If Required)

If the technology uses grouped or nested learning navigation, update `data/topicGroups.ts` so the topic appears in the intended section.

### Step 4: Test the Topic

Run the development server and open the corresponding learning page:

```text
/learn/javascript/new-topic
```

Make sure the topic appears in navigation and its content renders correctly.

---

## Content Loading

The project uses `lib/content.ts` to load MDX content from the `content/` directory.

The topic page uses the technology slug and topic slug to locate the corresponding file:

```text
content/<technology>/<topic>.mdx
```

If the content file does not exist, the topic page displays the not-found experience.

---

## Deployment

The project is configured as a Next.js application and has a live website hosted on Vercel:

https://dev-atlas-mu.vercel.app

For a Vercel deployment:

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as Next.js.
3. Use the project root as the deployment root.
4. Deploy the project.
5. Confirm that the production build completes successfully.

No environment variables are currently listed in the project's `package.json` or main application configuration. If future features require API keys or external services, add the required variables through Vercel's project settings and document them here. Never commit secret values to GitHub.

---

## Development Status

DevAtlas is an actively developed learning platform.

The repository currently contains the core Next.js application, learning routes, technology and topic metadata, MDX content loading, reusable interface components, and pages for projects, roadmaps, and resources.

Some project, roadmap, and resource entries are currently presented as static UI content or placeholder links. Their presence in the interface does not necessarily mean that every item is connected to a complete interactive workflow.

---

## Contributing

To contribute to DevAtlas:

1. Create a new branch for your change.
2. Make the required code or content updates.
3. Test the application locally.
4. Run linting and the production build.
5. Commit your changes with a clear message.
6. Open a pull request describing the change.

For learning-content contributions, keep the topic slug, MDX filename, and topic metadata consistent.

---

## License

No license file is currently specified in the repository. Please contact the repository owner before redistributing or reusing the project.

---

**DevAtlas — Learn. Build. Master.**
