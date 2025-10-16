import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../../db";
import { testimonials, likes } from "../../../../../db/schema";
import { eq, and } from "drizzle-orm";
import { sql } from "drizzle-orm";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // Aguardar os params (Next.js 15 requer await)
    const { id: testimonialId } = await context.params;

    if (!testimonialId) {
      return NextResponse.json(
        { error: "ID do depoimento não fornecido" },
        { status: 400 }
      );
    }

    // Session ID simples
    const userAgent = request.headers.get("user-agent") || "unknown";
    const timestamp = Math.floor(Date.now() / 60000); // Muda a cada minuto

    const userSession = Buffer.from(`${userAgent}-${timestamp}`)
      .toString("base64")
      .slice(0, 100);

    // Verificar like existente
    const existingLike = await db
      .select()
      .from(likes)
      .where(
        and(
          eq(likes.testimonialId, testimonialId),
          eq(likes.userSession, userSession)
        )
      )
      .limit(1);

    if (existingLike.length > 0) {
      // Remover like
      await db
        .delete(likes)
        .where(
          and(
            eq(likes.testimonialId, testimonialId),
            eq(likes.userSession, userSession)
          )
        );

      const [updatedTestimonial] = await db
        .update(testimonials)
        .set({
          likes: sql`${testimonials.likes} - 1`,
          updatedAt: new Date(),
        })
        .where(eq(testimonials.id, testimonialId))
        .returning();

      return NextResponse.json({
        testimonial: updatedTestimonial,
        liked: false,
      });
    } else {
      // Adicionar like
      await db.insert(likes).values({
        testimonialId,
        userSession,
      });

      const [updatedTestimonial] = await db
        .update(testimonials)
        .set({
          likes: sql`${testimonials.likes} + 1`,
          updatedAt: new Date(),
        })
        .where(eq(testimonials.id, testimonialId))
        .returning();

      return NextResponse.json({
        testimonial: updatedTestimonial,
        liked: true,
      });
    }
  } catch (error) {
    console.error("Error toggling like:", error);
    return NextResponse.json(
      { error: "Erro ao curtir depoimento" },
      { status: 500 }
    );
  }
}
