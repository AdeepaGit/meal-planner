import { Schema, model, models, type InferSchemaType } from "mongoose";

const recipeIngredientSchema = new Schema(
  {
    ingredientId: { type: Schema.Types.ObjectId, ref: "Ingredient", required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false }
);

const recipeSchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    instructions: { type: String, default: "" },
    ingredients: { type: [recipeIngredientSchema], default: [] },
  },
  { timestamps: true }
);

recipeSchema.index({ ownerId: 1, title: 1 });

export type RecipeDoc = InferSchemaType<typeof recipeSchema>;
export const Recipe = models.Recipe || model("Recipe", recipeSchema);
