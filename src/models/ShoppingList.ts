import { Schema, model, models, type InferSchemaType } from "mongoose";

const shoppingListItemSchema = new Schema(
  {
    ingredientId: { type: Schema.Types.ObjectId, ref: "Ingredient", required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true }, // canonical unit after same-family normalization
    checked: { type: Boolean, default: false }, // persists across sessions
  },
  { _id: false }
);

const shoppingListSchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    weekStart: { type: Date, required: true },
    items: { type: [shoppingListItemSchema], default: [] },
  },
  { timestamps: true }
);

shoppingListSchema.index({ ownerId: 1, weekStart: 1 }, { unique: true });

export type ShoppingListDoc = InferSchemaType<typeof shoppingListSchema>;
export const ShoppingList = models.ShoppingList || model("ShoppingList", shoppingListSchema);
