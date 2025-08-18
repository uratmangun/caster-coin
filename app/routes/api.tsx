import { json } from "@remix-run/cloudflare";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/cloudflare";

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
  timestamp: string;
}

// Sample data store (in production, use a database)
const users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Carol Davis", email: "carol@example.com" },
];

// GET /api - List all users
export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  
  const limit = parseInt(searchParams.get("limit") || "10");
  const offset = parseInt(searchParams.get("offset") || "0");
  
  const paginatedUsers = users.slice(offset, offset + limit);
  
  return json({
    success: true,
    message: "Users retrieved successfully",
    data: {
      users: paginatedUsers,
      total: users.length,
      limit,
      offset,
    },
    timestamp: new Date().toISOString(),
  });
}

// POST /api - Create new user
export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return json(
      {
        success: false,
        message: `Method ${request.method} not allowed`,
        timestamp: new Date().toISOString(),
      },
      { status: 405 }
    );
  }

  try {
    const body = await request.json() as { name?: string; email?: string };
    
    if (!body.name || !body.email) {
      return json(
        {
          success: false,
          message: "Name and email are required",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const newUser = {
      id: users.length + 1,
      name: body.name,
      email: body.email,
    };
    
    users.push(newUser);
    
    return json(
      {
        success: true,
        message: "User created successfully",
        data: newUser,
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return json(
      {
        success: false,
        message: "Internal server error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
