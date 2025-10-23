"use server";

// Server Action - runs on the server
export async function createUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  // Simulate database operation
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate validation
  if (!name || !email) {
    throw new Error("Name and email are required");
  }

  return {
    id: Math.floor(Math.random() * 1000),
    name,
    email,
    createdAt: new Date().toISOString(),
  };
}

// Server Action with revalidation
export async function deleteUser(userId: string) {
  // Simulate database deletion
  await new Promise((resolve) => setTimeout(resolve, 500));

  return { success: true, deletedId: userId };
}

// Server Action with redirect
export async function redirectToProfile(userId: string) {
  // Simulate some processing
  await new Promise((resolve) => setTimeout(resolve, 300));

  // In a real app, you would use redirect() from next/navigation
  return { redirect: `/profile/${userId}` };
}
