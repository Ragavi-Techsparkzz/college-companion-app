import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const subjects = await sql`
      SELECT * FROM subjects 
      WHERE user_id = ${session.user.id}
      ORDER BY name
    `;

    return Response.json(subjects);
  } catch (error) {
    console.error('Error fetching subjects:', error);
    return Response.json({ error: "Failed to fetch subjects" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, code, instructor, credits, color = '#3B82F6' } = body;

    if (!name) {
      return Response.json({ error: "Subject name is required" }, { status: 400 });
    }

    const subject = await sql`
      INSERT INTO subjects (user_id, name, code, instructor, credits, color)
      VALUES (${session.user.id}, ${name}, ${code}, ${instructor}, ${credits}, ${color})
      RETURNING *
    `;

    return Response.json(subject[0]);
  } catch (error) {
    console.error('Error creating subject:', error);
    if (error.message.includes('subjects_user_id_code_key')) {
      return Response.json({ error: "Subject code already exists" }, { status: 400 });
    }
    return Response.json({ error: "Failed to create subject" }, { status: 500 });
  }
}