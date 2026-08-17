import { Schema, model, models, type InferSchemaType } from "mongoose";

const ingredientSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    // null = global seeded ingredient; otherwise scoped to the creating user's custom list
    ownerId: { type: Schema.Types.ObjectId, ref: "User", default: null },
    defaultUnit: { type: String, required: true }, // e.g. "g", "ml", "unit"
  },
  { timestamps: true }
);

// Exact-match duplicate safeguard, scoped per owner (global list vs. each user's custom list)
ingredientSchema.index({ name: 1, ownerId: 1 }, { unique: true });
// Typeahead search spans both global and user-custom ingredients
ingredientSchema.index({ name: "text" });

export type IngredientDoc = InferSchemaType<typeof ingredientSchema>;
export const Ingredient = models.Ingredient || model("Ingredient", ingredientSchema);
