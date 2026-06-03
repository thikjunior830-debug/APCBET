import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    provider: { type: String, default: "manual" },
    providerMatchId: String,
    sport: { type: String, required: true },
    league: { type: String, required: true },
    homeTeam: { type: String, required: true },
    awayTeam: { type: String, required: true },
    startsAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ["scheduled", "live", "settled", "cancelled", "suspended"],
      default: "scheduled",
    },
    score: {
      home: { type: Number, default: 0 },
      away: { type: Number, default: 0 },
    },
    markets: [
      {
        key: String,
        label: String,
        suspended: { type: Boolean, default: false },
        selections: [
          {
            key: String,
            label: String,
            odds: Number,
            result: { type: String, enum: ["pending", "won", "lost", "void"], default: "pending" },
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Match", matchSchema);
