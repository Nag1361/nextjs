// app/api/tasks/route.ts

export async function GET() {
  return Response.json([
    { id: 1, title: "Learn Next.js" },
    { id: 2, title: "Build Project" }
  ]);
}