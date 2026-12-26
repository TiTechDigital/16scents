import { connectToLocalDb, connectToAtlasDb } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // Check if the body is readable and not empty
    let body;
    try {
      const text = await request.text();
      body = text ? JSON.parse(text) : {};
    } catch (e) {
      body = {};
    }

    const { email, name, message } = body;

    if (!email || !String(email).trim()) {
      return NextResponse.json({ error: "Email-i është i detyrueshëm" }, { status: 400 });
    }

    if (!message || !String(message).trim()) {
      return NextResponse.json({ error: "Mesazhi është i detyrueshëm" }, { status: 400 });
    }

    const { db: localDb } = await connectToLocalDb();
    const { db: atlasDb } = await connectToAtlasDb();

    const messagesCollectionLocal = localDb.collection("messages");
    const messagesCollectionAtlas = atlasDb.collection("messages");
    
    const doc = {
      name: name ? String(name).trim() : "",
      email: String(email).trim().toLowerCase(),
      message: String(message).trim(),
      createdAt: new Date(),
      status: "unread"
    };

    const [localResult, atlasResult] = await Promise.all([
      messagesCollectionLocal.insertOne(doc),
      messagesCollectionAtlas.insertOne(doc)
    ]);

    return NextResponse.json(
      { 
        success: true, 
        message: "Mesazhi u dërgua me sukses", 
        localId: localResult.insertedId,
        atlasId: atlasResult.insertedId
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving contact:", error);
    return NextResponse.json({ error: "Ruajtja e kontaktit dështoi" }, { status: 500 });
  }
}