# Login

React JS app built with Vite and npm. Requires Node.js 18+.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. `/` redirects to `/login`; `/login` opens the supplied Login screen directly.

```sh
npm run build
npm run preview
```

Source is organized into `src/pages`, `src/components`, `src/routes`, and `src/styles`. The fidelity manifest maps the supplied Figma screen to its route. Figma node IDs are retained as `data-fid` attributes.

The supplied extraction has no interactions or destination screens. The email and password fields use native validation; submitting valid fields displays a notice that authentication is not connected. The password recovery and account prompt remain text because no targets are supplied.

The background image is marked in the extraction but no asset or URL is supplied, so its surface uses the supplied white root color. SF Pro is loaded from Apple's font CDN, requiring network access (or a locally installed SF Pro Display font). No test framework was present in the original repository.

<!-- design-engineer:implement/job-123bb560-5962-40a3-a471-77e9d529f80c -->
## Test implemented screens

This implementation was generated from the Figma design context for these screens on branch `implement/job-123bb560-5962-40a3-a471-77e9d529f80c`:

- Login

1. Clone this branch and install dependencies using the repository's documented package manager.
2. Start the React JS (web) app using the existing README command.
3. Open every implemented screen through the navigation flow and verify the initial route, links, transitions, and back behavior.
4. Verify each screen's layout, typography, spacing, interactions, and responsive behavior against Figma.
5. Run the repository's documented test and lint commands before accepting the pull request.
