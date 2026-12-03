import { NextResponse } from "next/server";
import { getPokemon } from "@/lib/pokeapi";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  if (!/^\d+$/.test(id)) {
    return NextResponse.json(
      { message: "Invalid Pokémon id" },
      { status: 400 },
    );
  }

  try {
    const pokemon = await getPokemon(Number.parseInt(id, 10));
    return NextResponse.json(pokemon);
  } catch {
    return NextResponse.json({ message: "Pokémon not found" }, { status: 404 });
  }
}
