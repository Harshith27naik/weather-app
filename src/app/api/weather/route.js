import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (!city || !city.trim()) {
      return NextResponse.json(
        { error: "Please enter a city name." },
        { status: 400 }
      );
    }

    const apiKey = process.env.WEATHER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Weather API key is missing. Check .env.local." },
        { status: 500 }
      );
    }

    const url = new URL(
      "https://api.weatherapi.com/v1/current.json"
    );

    url.searchParams.set("key", apiKey);
    url.searchParams.set("q", city.trim());
    url.searchParams.set("aqi", "yes");

    const response = await fetch(url.toString(), {
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: data.error?.message || "Unable to fetch weather."
        },
        { status: response.status }
      );
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error("Weather API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}