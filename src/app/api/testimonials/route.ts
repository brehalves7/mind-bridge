import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../db";
import { testimonials } from "../../../db/schema";
import { desc } from "drizzle-orm";

// GET - Buscar todos os depoimentos
export async function GET() {
  try {
    const allTestimonials = await db
      .select()
      .from(testimonials)
      .orderBy(desc(testimonials.createdAt));

    return NextResponse.json(allTestimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json(
      { error: "Erro ao buscar depoimentos" },
      { status: 500 }
    );
  }
}

// POST - Criar novo depoimento
export async function POST(request: NextRequest) {
  try {
    const { content, category } = await request.json();

    // Validação básica
    if (!content || !category) {
      return NextResponse.json(
        { error: "Conteúdo e categoria são obrigatórios" },
        { status: 400 }
      );
    }

    if (content.length < 5) {
      return NextResponse.json(
        { error: "O depoimento deve ter pelo menos 5 caracteres" },
        { status: 400 }
      );
    }

    // Inserir no banco
    const [newTestimonial] = await db
      .insert(testimonials)
      .values({
        content: content.trim(),
        category,
        likes: 0,
      })
      .returning();

    return NextResponse.json(newTestimonial);
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return NextResponse.json(
      { error: "Erro ao criar depoimento" },
      { status: 500 }
    );
  }
}
