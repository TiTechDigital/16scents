import { connectToLocalDb, connectToAtlasDb } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { db: localDb } = await connectToLocalDb();
    const { db: atlasDb } = await connectToAtlasDb();

    const [localProducts, localUsers, atlasProducts, atlasUsers] =
      await Promise.all([
        localDb.collection("products").countDocuments({}),
        localDb.collection("users").countDocuments({}),
        atlasDb.collection("products").countDocuments({}),
        atlasDb.collection("users").countDocuments({}),
      ]);

    return NextResponse.json({
      success: true,
      metrics: {
        productsCount: localProducts + atlasProducts,
        usersCount: localUsers + atlasUsers,
      },
    });
  } catch (error) {
    console.error("Error building admin metrics:", error);
    return NextResponse.json(
      { error: "Failed to load admin metrics" },
      { status: 500 },
    );
  }
}
