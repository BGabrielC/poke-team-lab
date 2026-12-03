import { ImageResponse } from "next/og";
import { getPokemon } from "@/lib/pokeapi";
import { formatPokemonName, type PokemonSummary } from "@/lib/pokemon";
import { parseTeamParam } from "@/lib/team";

export const runtime = "nodejs";

const SIZE = { width: 1200, height: 630 };
const BRAND = "#ef4444";

async function loadPokemon(ids: number[]): Promise<PokemonSummary[]> {
  const results = await Promise.all(
    ids.map(async (id) => {
      try {
        return await getPokemon(id);
      } catch {
        return null;
      }
    }),
  );

  return results.filter((entry): entry is PokemonSummary => entry !== null);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = parseTeamParam(searchParams.get("team"));
  const pokemon = await loadPokemon(ids);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "64px",
        background: "linear-gradient(135deg, #0b0b12 0%, #1b1020 100%)",
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "56px",
            height: "56px",
            borderRadius: "999px",
            background: BRAND,
            fontSize: "28px",
            fontWeight: 700,
          }}
        >
          P
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "40px", fontWeight: 700 }}>
            Team Coverage Lab
          </span>
          <span style={{ fontSize: "22px", opacity: 0.6 }}>
            {pokemon.length > 0
              ? `${pokemon.length} Pokémon`
              : "Type coverage for your Pokémon team"}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          marginTop: "24px",
        }}
      >
        {pokemon.length > 0 ? (
          pokemon.map((entry) => (
            <div
              key={entry.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "160px",
              }}
            >
              {/* biome-ignore lint/performance/noImgElement: Satori requires img */}
              <img
                src={entry.artwork ?? entry.sprite ?? ""}
                alt=""
                width={150}
                height={150}
              />
              <span style={{ fontSize: "18px", marginTop: "-8px" }}>
                {formatPokemonName(entry.name)}
              </span>
            </div>
          ))
        ) : (
          <span style={{ fontSize: "28px", opacity: 0.5 }}>
            Build a team of six and analyse its type coverage
          </span>
        )}
      </div>
    </div>,
    SIZE,
  );
}
