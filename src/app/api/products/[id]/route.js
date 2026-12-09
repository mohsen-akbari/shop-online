import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";

import { wrapWithTryCatch } from "@/utils/api.utils";
import { extractUserId } from "@/utils/edge-auth.utils";

export async function GET(request, { params }) {
  return wrapWithTryCatch(async () => {
    const foundUser = await findUser(request);

    if (!foundUser) {
      return NextResponse.json(
        {
          error: ".ابتدا وارد حساب کاربری خود شوید",
        },
        { status: 401 },
      );
    }
    try {
      const { id } = params;

      const product = await prisma.product.findUnique({ where: { id: id } });

      return NextResponse.json(product, { status: 200 });
    } catch (error) {
      console.error(error);

      return NextResponse.json(
        {
          error: "خطا در دریافت محصول",
        },
        { status: 500 },
      );
    }
  });
}

async function findUser(request) {
  const userId = await extractUserId(request);

  if (!userId) {
    return null;
  }

  const foundUser = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!foundUser) {
    return null;
  }

  return foundUser;
}
