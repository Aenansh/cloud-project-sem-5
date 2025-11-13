export const appwriteConfig = {
  endpointUrl: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT!,
  dbId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE!,
  userCollId: process.env.NEXT_PUBLIC_APPWRITE_USER_COLLECTION!,
  fileCollId: process.env.NEXT_PUBLIC_APPWRITE_FILE_COLLECTION!,
  bucketId: process.env.NEXT_PUBLIC_APPWRITE_BUCKET!,
  secretKey: process.env.NEXT_APPWRITE_KEY!,
};
