import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const day = url.searchParams.get('day');

    let query = 'SELECT * FROM timetable WHERE user_id = $1';
    const params = [session.user.id];

    if (day !== null && day !== undefined) {
      query += ' AND day_of_week = $2';
      params.push(parseInt(day));
    }

    query += ' ORDER BY day_of_week, start_time';

    const timetable = await sql(query, params);
    return Response.json(timetable);
  } catch (error) {
    console.error('Error fetching timetable:', error);
    return Response.json({ error: "Failed to fetch timetable" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { subject, day_of_week, start_time, end_time, location, instructor } = body;

    if (!subject || day_of_week === undefined || !start_time || !end_time) {
      return Response.json({ 
        error: "Subject, day of week, start time, and end time are required" 
      }, { status: 400 });
    }

    if (day_of_week < 0 || day_of_week > 6) {
      return Response.json({ 
        error: "Day of week must be between 0 (Sunday) and 6 (Saturday)" 
      }, { status: 400 });
    }

    const timetableEntry = await sql`
      INSERT INTO timetable (user_id, subject, day_of_week, start_time, end_time, location, instructor)
      VALUES (${session.user.id}, ${subject}, ${day_of_week}, ${start_time}, ${end_time}, ${location}, ${instructor})
      RETURNING *
    `;

    return Response.json(timetableEntry[0]);
  } catch (error) {
    console.error('Error creating timetable entry:', error);
    return Response.json({ error: "Failed to create timetable entry" }, { status: 500 });
  }
}