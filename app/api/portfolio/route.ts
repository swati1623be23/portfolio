import { NextResponse, NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import Portfolio from "@/lib/models/portfolio";
import { defaultPortfolioContent, type PortfolioContent } from "@/lib/portfolio-content";
import { checkAuthentication, unauthorizedResponse } from "@/lib/auth-middleware";

let initialized = false;
const portfolioFilePath = path.join(process.cwd(), "data", "portfolio.json");

function normalizePortfolioData(value?: Partial<PortfolioContent> | null): PortfolioContent {
  return {
    ...defaultPortfolioContent,
    ...value,
    hero: {
      ...defaultPortfolioContent.hero,
      ...(value?.hero ?? {}),
      stats:
        Array.isArray(value?.hero?.stats) && value!.hero!.stats.length > 0
          ? value!.hero!.stats
          : defaultPortfolioContent.hero.stats,
    },
  } as PortfolioContent;
}

async function readPortfolioFile(): Promise<PortfolioContent> {
  try {
    const fileContent = await fs.readFile(portfolioFilePath, "utf-8");
    if (!fileContent.trim()) {
      return defaultPortfolioContent;
    }

    return normalizePortfolioData(JSON.parse(fileContent) as Partial<PortfolioContent>);
  } catch {
    await fs.mkdir(path.dirname(portfolioFilePath), { recursive: true });
    await fs.writeFile(portfolioFilePath, JSON.stringify(defaultPortfolioContent, null, 2) + "\n", "utf-8");
    return defaultPortfolioContent;
  }
}

async function writePortfolioFile(portfolio: PortfolioContent): Promise<PortfolioContent> {
  await fs.mkdir(path.dirname(portfolioFilePath), { recursive: true });
  const serialized = JSON.stringify(portfolio, null, 2) + "\n";
  await fs.writeFile(portfolioFilePath, serialized, "utf-8");
  return portfolio;
}

// Startup diagnostics
function logStartupInfo() {
  if (initialized) return;
  initialized = true;

  console.log("\n");
  console.log("=== PORTFOLIO API STARTUP DIAGNOSTICS ===");
  console.log("[STARTUP] MongoDB URI configured:", !!process.env.MONGODB_URI);
  console.log("[STARTUP] ADMIN_EMAIL configured:", !!process.env.ADMIN_EMAIL);
  console.log("[STARTUP] ADMIN_PASSWORD configured:", !!process.env.ADMIN_PASSWORD);
  console.log("[STARTUP] JWT_SECRET configured:", !!process.env.JWT_SECRET);
  console.log("[STARTUP] NODE_ENV:", process.env.NODE_ENV);
  console.log("========================================\n");
}

// Seed initial portfolio data if none exists
async function seedPortfolioIfNeeded() {
  try {
    await connectToDatabase();
    const existingPortfolio = await Portfolio.findOne({});

    if (!existingPortfolio) {
      console.log("[PORTFOLIO] Creating initial portfolio document...");
      await Portfolio.create(defaultPortfolioContent);
      console.log("[PORTFOLIO] Portfolio seeded successfully");
    }
  } catch (error) {
    console.error("[PORTFOLIO] Error seeding portfolio:", error);
  }
}

export async function GET() {
  try {
    logStartupInfo();

    const db = await connectToDatabase();
    if (!db) {
      const savedPortfolio = await readPortfolioFile();
      return NextResponse.json(savedPortfolio);
    }

    await seedPortfolioIfNeeded();

    const portfolio = await Portfolio.findOne({});

    if (!portfolio) {
      const savedPortfolio = await readPortfolioFile();
      return NextResponse.json(savedPortfolio);
    }

    // Convert to plain object and remove MongoDB internal fields if needed
    const portfolioData = portfolio.toObject();
    return NextResponse.json(portfolioData as PortfolioContent);
  } catch (error) {
    console.error("Portfolio fetch error:", error);
    return NextResponse.json(await readPortfolioFile());
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("[PORTFOLIO] Save request received");

    // Check authentication
    const admin = checkAuthentication(request);
    if (!admin) {
      console.log("[PORTFOLIO] Unauthorized save attempt");
      return unauthorizedResponse();
    }

    console.log("[PORTFOLIO] Authenticated admin:", admin);

    const db = await connectToDatabase();
    const body = normalizePortfolioData((await request.json()) as Partial<PortfolioContent>);

    if (!db) {
      console.warn("[PORTFOLIO] Database not configured; saving portfolio to local JSON fallback.");
      const savedPortfolio = await writePortfolioFile(body);
      return NextResponse.json({
        success: true,
        message: "Portfolio updated successfully using local fallback storage",
        data: savedPortfolio,
      });
    }

    console.log("[PORTFOLIO] Updating portfolio document...");

    // Find and update the existing portfolio, or create if none exists
    const updatedPortfolio = await Portfolio.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
    });

    console.log("[PORTFOLIO] Portfolio saved successfully");

    return NextResponse.json({ success: true, message: "Portfolio updated successfully", data: updatedPortfolio });
  } catch (error) {
    console.error("[PORTFOLIO] Save error:", error);
    return NextResponse.json({ error: "Failed to save portfolio" }, { status: 500 });
  }
}
