import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request, { params }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const assignment = await sql`
      SELECT * FROM assignments 
      WHERE id = ${params.id} AND user_id = ${session.user.id}
    `;

    if (assignment.length === 0) {
      return Response.json({ error: "Assignment not found" }, { status: 404 });
    }

    return Response.json(assignment[0]);
  } catch (error) {
    console.error('Error fetching assignment:', error);
    return Response.json({ error: "Failed to fetch assignment" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, subject, due_date, priority, status } = body;

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramCount = 0;

    if (title !== undefined) {
      paramCount++;
      updates.push(`title = $${paramCount}`);
      values.push(title);
    }
    if (description !== undefined) {
      paramCount++;
      updates.push(`description = $${paramCount}`);
      values.push(description);
    }
    if (subject !== undefined) {
      paramCount++;
      updates.push(`subject = $${paramCount}`);
      values.push(subject);
    }
    if (due_date !== undefined) {
      paramCount++;
      updates.push(`due_date = $${paramCount}`);
      values.push(due_date);
    }
    if (priority !== undefined) {
      paramCount++;
      updates.push(`priority = $${paramCount}`);
      values.push(priority);
    }
    if (status !== undefined) {
      paramCount++;
      updates.push(`status = $${paramCount}`);
      values.push(status);
    }

    if (updates.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    paramCount++;
    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(params.id);
    paramCount++;
    values.push(session.user.id);

    const query = `
      UPDATE assignments 
      SET ${updates.join(', ')}
      WHERE id = $${paramCount - 1} AND user_id = $${paramCount}
      RETURNING *
    `;

    const assignment = await sql(query, values);

    if (assignment.length === 0) {
      return Response.json({ error: "Assignment not found" }, { status: 404 });
    }

    return Response.json(assignment[0]);
  } catch (error) {
    console.error('Error updating assignment:', error);
    return Response.json({ error: "Failed to update assignment" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const assignment = await sql`
      DELETE FROM assignments 
      WHERE id = ${params.id} AND user_id = ${session.user.id}
      RETURNING *
    `;

    if (assignment.length === 0) {
      return Response.json({ error: "Assignment not found" }, { status: 404 });
    }

    return Response.json({ message: "Assignment deleted successfully" });
  } catch (error) {
    console.error('Error deleting assignment:', error);
    return Response.json({ error: "Failed to delete assignment" }, { status: 500 });
  }
}