import cors from "cors";
import express from "express";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/v1/summary", (_req, res) => {
    res.json({
      organization: "Acme Cloud",
      totalMonthlySpend: 48210,
      projectedSavings: 9120,
      anomaliesOpen: 3,
      recommendations: [
        {
          id: "idle-ec2",
          title: "Shut down idle compute instances",
          annualSavings: 4200,
          owner: "Platform Team"
        },
        {
          id: "rightsizing-rds",
          title: "Rightsize over-provisioned databases",
          annualSavings: 3600,
          owner: "Data Team"
        },
        {
          id: "storage-cleanup",
          title: "Delete unattached storage volumes",
          annualSavings: 1320,
          owner: "Infrastructure Team"
        }
      ]
    });
  });

  return app;
}

const port = Number(process.env.PORT ?? 4000);

if (process.env.NODE_ENV !== "test") {
  createApp().listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

