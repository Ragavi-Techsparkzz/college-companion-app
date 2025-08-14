import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const subject = url.searchParams.get('subject');
    const search = url.searchParams.get('search');

    let query = 'SELECT * FROM assignments WHERE user_id = $1';
    const params = [session.user.id];
    let paramCount = 1;

    if (status) {
      paramCount++;
      query += ` AND status = $${paramCount}`;
      params.push(status);
    }

    if (subject) {
      paramCount++;
      query += ` AND subject = $${paramCount}`;
      params.push(subject);
    }

    if (search) {
      paramCount++;
      query += ` AND (LOWER(title) LIKE LOWER($${paramCount}) OR LOWER(description) LIKE LOWER($${paramCount}))`;
      params.push(`%${search}%`);
    }

    query += ' ORDER BY due_date ASC';

    const assignments = await sql(query, params);
    return Response.json(assignments);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    return Response.json({ error: "Failed to fetch assignments" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, subject, due_date, priority = 'medium' } = body;

    if (!title || !subject || !due_date) {
      return Response.json({ error: "Title, subject, and due date are required" }, { status: 400 });
    }

    const assignment = await sql`
      INSERT INTO assignments (user_id, title, description, subject, due_date, priority)
      VALUES (${session.user.id}, ${title}, ${description}, ${subject}, ${due_date}, ${priority})
      RETURNING *
    `;

    return Response.json(assignment[0]);
  } catch (error) {
    console.error('Error creating assignment:', error);
    return Response.json({ error: "Failed to create assignment" }, { status: 500 });
  }
}