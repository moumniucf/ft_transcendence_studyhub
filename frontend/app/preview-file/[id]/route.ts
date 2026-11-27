import { cookies } from "next/headers";


export async function GET(
    request: Request, { params }: { params: Promise<{ id: string }> } 

) {

  const { id } = await params
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (token === undefined) {
    return Response.json(
      { message: "Missing authentication token" },
      { status: 401 }
    )
  }
  const backendUrl = process.env.API_INTERNAL_URL + `files/${id}/preview/`;
  const response = await fetch(backendUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return response
}