import { Schema, model, models, type InferSchemaType } from "mongoose";

export const MEAL_SLOTS = ["breakfast", "lunch", "dinner"] as const;

const calendarEntrySchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    weekStart: { type: Date, required: true }, // normalized to Monday 00:00 of that week
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 }, // 0 = Monday
    mealSlot: { type: String, enum: MEAL_SLOTS, required: true },
    recipeId: { type: Schema.Types.ObjectId, ref: "Recipe", required: true }, // one recipe per slot (MVP limitation)
  },
  { timestamps: true }
);

// One recipe per calendar slot per user
calendarEntrySchema.index({ ownerId: 1, weekStart: 1, dayOfWeek: 1, mealSlot: 1 }, { unique: true });

export type CalendarEntryDoc = InferSchemaType<typeof calendarEntrySchema>;
export const CalendarEntry = models.CalendarEntry || model("CalendarEntry", calendarEntrySchema);
