import { OAuth2Client }
from "google-auth-library";

import { prisma }
from "../../config/prisma";

import { generateToken }
from "../../utils/jwt";


const client =
  new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
  );


export async function loginWithGoogle(
  token: string
) {

  const ticket =
    await client.verifyIdToken({

      idToken: token,

      audience:
        process.env.GOOGLE_CLIENT_ID

    });


  const payload =
    ticket.getPayload();

  if (!payload) {

    throw new Error(
      "Invalid Google token"
    );

  }


  const {

    email,
    name,
    picture,
    sub

  } = payload;


  let user =
    await prisma.user.findUnique({

      where: { email }

    });


  if (!user) {

    user =
      await prisma.user.create({

        data: {

          email: email!,

          name,

          avatar: picture,

          provider: "google",

          providerId: sub

        }

      });

  }


  const jwt =
    generateToken(user.id);


  return {

    token: jwt,

    user

  };

}