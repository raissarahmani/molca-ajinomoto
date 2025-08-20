import { createProtectedApp } from "../../../arch/network/router.js";

const app = createProtectedApp();

app.get("/guideline/latest", async (c) => {
  const db = c.get("db");
  const latestGuideline = await db.query.guideline.findMany({
    orderBy: (guideline, { desc }) => desc(guideline.createdAt),
  });

  return c.json({
    data: latestGuideline,
  });
});

export default app;
