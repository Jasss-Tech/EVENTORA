import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * CREATE EVENT
 * POST /api/events
 */
export const createEvent = async (req, res) => {
  try {
    const {
      name,
      date,
      time,
      location,
      revenue,
      expense,
      image,
      societyId,
    } = req.body;

    // 🔒 Get user from auth middleware
    const userId = req.user.id;

    // ✅ Required-field validation (NO createdById here)
    if (
      !name ||
      !date ||
      !time ||
      !location ||
      revenue == null ||
      expense == null
    ) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const parsedDate = new Date(date);
    const profit = Number(revenue) - Number(expense);

    const event = await prisma.event.create({
      data: {
        name,
        date: parsedDate,
        time,
        location,
        revenue: Number(revenue),
        expense: Number(expense),
        profit,
        image: image || null,
        societyId: societyId ? Number(societyId) : null,
        createdById: userId, // ✅ FIX
      },
    });

    return res.status(201).json(event);
  } catch (error) {
    console.error("CREATE EVENT ERROR:", error);

    return res.status(500).json({
      message: "Failed to create event",
      error: error.message,
    });
  }
};


/**
 * GET ALL EVENTS
 * GET /api/events
 */
export const getAllEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: {
        date: "asc",
      },
    });

    return res.json(events);
  } catch (error) {
    console.error("GET EVENTS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch events",
      error: error.message,
    });
  }
};

/**
 * GET EVENT BY ID
 * GET /api/events/:id
 */
export const getEventById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const event = await prisma.event.findUnique({
      where: { id },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    return res.json(event);
  } catch (error) {
    console.error("GET EVENT BY ID ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch event",
      error: error.message,
    });
  }
};

/**
 * UPDATE EVENT
 * PUT /api/events/:id
 */
export const updateEvent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const event = await prisma.event.findUnique({
      where: { id },
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // 🔒 Ownership OR SUPER_ADMIN check
    if (
      event.createdById !== req.user.id &&
      req.user.role !== "SUPER_ADMIN"
    ) {
      return res.status(403).json({
        message: "You are not allowed to edit this event",
      });
    }

    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        ...req.body,
        revenue: Number(req.body.revenue),
        expense: Number(req.body.expense),
        profit:
          Number(req.body.revenue) - Number(req.body.expense),
      },
    });

    return res.json(updatedEvent);
  } catch (error) {
    console.error("UPDATE EVENT ERROR:", error);
    return res.status(500).json({ message: "Failed to update event" });
  }
};


/**
 * DELETE EVENT
 * DELETE /api/events/:id
 */
export const deleteEvent = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const event = await prisma.event.findUnique({
      where: { id },
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // 🔒 Ownership OR SUPER_ADMIN check
    if (
      event.createdById !== req.user.id &&
      req.user.role !== "SUPER_ADMIN"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this event",
      });
    }

    await prisma.event.delete({
      where: { id },
    });

    return res.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("DELETE EVENT ERROR:", error);
    return res.status(500).json({ message: "Failed to delete event" });
  }
};


/**
 * EVENT ANALYTICS SUMMARY
 * GET /api/events/analytics/summary
 */
/**
 * EVENT ANALYTICS SUMMARY (WITH FILTERS)
 * GET /api/events/stats/summary
 */
export const getEventAnalytics = async (req, res) => {
  try {
    const { year, month, societyId } = req.query;

    const where = {};

    // 📅 Year filter
    if (year && !month) {
      where.date = {
        gte: new Date(`${year}-01-01`),
        lte: new Date(`${year}-12-31`),
      };
    }

    // 📆 Month + Year filter
    if (year && month) {
      where.date = {
        gte: new Date(`${year}-${month}-01`),
        lte: new Date(`${year}-${month}-31`),
      };
    }

    // 🏛️ Society filter
    if (societyId) {
      where.societyId = Number(societyId);
    }

    const events = await prisma.event.findMany({ where });

    // ---------- AGGREGATIONS ----------
    const totalEvents = events.length;
    const totalRevenue = events.reduce((sum, e) => sum + e.revenue, 0);
    const totalExpense = events.reduce((sum, e) => sum + e.expense, 0);
    const totalProfit = events.reduce((sum, e) => sum + e.profit, 0);

    // ---------- MONTHLY PROFIT ----------
    const monthlyMap = {};

    events.forEach((event) => {
      const monthLabel = event.date.toLocaleString("en-US", {
        month: "short",
        year: "numeric",
      });

      monthlyMap[monthLabel] =
        (monthlyMap[monthLabel] || 0) + event.profit;
    });

    const monthlyProfit = Object.entries(monthlyMap).map(
      ([month, profit]) => ({
        month,
        profit,
      })
    );

    // ---------- TOP EVENTS ----------
    const topEvents = [...events]
      .sort((a, b) => b.profit - a.profit)
      .slice(0, 5)
      .map((e) => ({
        id: e.id,
        name: e.name,
        profit: e.profit,
      }));

    // ---------- BAR CHART DATA ----------
    const eventBreakdown = events.map((e) => ({
      name: e.name,
      revenue: e.revenue,
      expense: e.expense,
    }));

    return res.json({
      totalEvents,
      totalRevenue,
      totalExpense,
      totalProfit,
      monthlyProfit,
      topEvents,
      eventBreakdown,
    });
  } catch (error) {
    console.error("ANALYTICS ERROR:", error);
    return res.status(500).json({
      message: "Failed to load analytics",
    });
  }
};

/**
 * AI PROFIT PREDICTION
 * POST /api/events/ai/predict-profit
 */
export const predictProfit = async (req, res) => {
  try {
    const { revenue, expense } = req.body;

    if (revenue == null || expense == null) {
      return res.status(400).json({
        message: "Revenue and expense are required",
      });
    }

    // Fetch historical data
    const events = await prisma.event.findMany({
      select: {
        revenue: true,
        expense: true,
        profit: true,
      },
    });

    // Fallback if not enough data
    if (events.length < 2) {
      return res.json({
        predictedProfit: Number(revenue) - Number(expense),
        confidence: "LOW (insufficient data)",
      });
    }

    /**
     * SIMPLE LINEAR REGRESSION:
     * profit ≈ a * revenue + b * expense + c
     */
    let sumRev = 0,
      sumExp = 0,
      sumProfit = 0;

    events.forEach((e) => {
      sumRev += e.revenue;
      sumExp += e.expense;
      sumProfit += e.profit;
    });

    const avgRev = sumRev / events.length;
    const avgExp = sumExp / events.length;
    const avgProfit = sumProfit / events.length;

    // Heuristic weights (baseline AI)
    const a = avgProfit / avgRev || 0.6;
    const b = -avgProfit / avgExp || -0.4;

    const predictedProfit =
      a * Number(revenue) + b * Number(expense);

    res.json({
      predictedProfit: Math.round(predictedProfit),
      confidence: "MEDIUM",
      model: "Linear Regression (baseline)",
    });
  } catch (error) {
    console.error("AI PREDICTION ERROR:", error);
    res.status(500).json({
      message: "Failed to predict profit",
    });
  }
};

/**
 * AI RISK DETECTION
 * POST /api/events/ai/risk
 */
export const predictRisk = async (req, res) => {
  try {
    const { revenue, expense } = req.body;

    if (revenue == null || expense == null) {
      return res.status(400).json({
        message: "Revenue and expense are required",
      });
    }

    const rev = Number(revenue);
    const exp = Number(expense);
    const profit = rev - exp;

    let riskLevel = "LOW";
    let reason = "Healthy profit margin";

    if (profit < 0) {
      riskLevel = "HIGH";
      reason = "Expense exceeds revenue";
    } else if (profit / rev < 0.1) {
      riskLevel = "MEDIUM";
      reason = "Low profit margin (<10%)";
    }

    res.json({
      revenue: rev,
      expense: exp,
      predictedProfit: profit,
      riskLevel,
      reason,
      model: "Rule-based AI (financial heuristic)",
    });
  } catch (error) {
    console.error("AI RISK ERROR:", error);
    res.status(500).json({
      message: "Failed to predict risk",
    });
  }
};
