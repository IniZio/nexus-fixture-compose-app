import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <main>
      <h1>Nexus Fixture App</h1>
      <p>This is a test fixture for Nexus XCUITests. Port 3000 (app) and 5432 (db) should appear in the sidebar.</p>
    </main>
  ),
})
