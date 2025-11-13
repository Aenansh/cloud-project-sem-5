"use server";

import { ID, Query } from "node-appwrite";
import { createAdminClient, createSessionClient } from "../appwrite";
import { appwriteConfig } from "../appwrite/config";
import { parseStringify } from "../utils";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/*
1. user enters full name and email
2. check if the user already exist using the email
3. send otp to user's email
4. have a secret key to create a session
5. create a user document if new user
6. return user's accountId that will be used to complete the login
7. verify the otp and authenticate user
*/

const getUserByEmail = async (email: string) => {
  const { databases } = await createAdminClient();
  const results = await databases.listDocuments(
    appwriteConfig.dbId,
    appwriteConfig.userCollId,
    [Query.equal("email", [email])]
  );

  return results.total > 0 ? results.documents[0] : null;
};

export const handleError = async(error: unknown, message: string) => {
  console.log(error, message);
  throw error;
};

export const sendEmailOTP = async ({ email }: { email: string }) => {
  const { account } = await createAdminClient();
  try {
    const session = await account.createEmailToken(ID.unique(), email);
    return session.userId;
  } catch (error) {
    handleError(error, "Failed to send an OTP!");
  }
};

export const createAccount = async ({
  fullName,
  email,
}: {
  fullName: string;
  email: string;
}) => {
  const existingUser = await getUserByEmail(email);

  const accountId = await sendEmailOTP({ email });

  if (!accountId) throw new Error("Failed to send an OTP!");

  if (!existingUser) {  
    const { databases } = await createAdminClient();
    await databases.createDocument(
      appwriteConfig.dbId,
      appwriteConfig.userCollId,
      ID.unique(),
      {
        fullName,
        email,
        avatar: "https://avatar.iran.liara.run/public",
        accountId,
      }
    );
  }
  return parseStringify({ accountId });
};

export const verifySecret = async ({
  accountId,
  password,
}: {
  accountId: string;
  password: string;
}) => {
  try {
    const { account } = await createAdminClient();

    const session = await account.createSession(accountId, password);
    (await cookies()).set("appwrite-session", session.secret, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: true,
    });

    return parseStringify({ sessionId: session.$id });
  } catch (error) {
    handleError(error, "Failed to verify OTP!");
  }
};

export const getCurrentUser = async () => {
  const { databases, account } = await createSessionClient();
  const result = await account.get();

  const user = await databases.listDocuments(
    appwriteConfig.dbId,
    appwriteConfig.userCollId,
    [Query.equal("accountId", [result.$id])]
  );

  if (user.total <= 0) return null;
  return parseStringify(user.documents[0]);
};

export const loginUser = async ({ email }: { email: string }) => {
  try {
    const userExists = await getUserByEmail(email);

    if (!userExists)
      return parseStringify({
        accountId: null,
        error: "No user with this email exists!",
      });

    await sendEmailOTP({ email });
    return parseStringify({ accountId: userExists.accountId });
  } catch (error) {
    handleError(error, "Couldn't sign-in the user!");
  }
};

export const logoutUser = async () => {
  const { account } = await createSessionClient();

  try {
    await account.deleteSession("current");
    (await cookies()).delete("appwrite-session");
  } catch (error) {
    handleError(error, "Failed to logout user");
  } finally {
    redirect("/sign-in");
  }
};
