import { Request, Response }
from "express";

import {
  loginWithGoogle
}
from "./service";


export async function googleLogin(
  req: Request,
  res: Response
) {

  try {

    const { token } =
      req.body;

    const data =
      await loginWithGoogle(
        token
      );

    res.json(data);

  }

  catch(error) {

    res.status(401).json({

      message:
        "Authentication failed"

    });

  }

}