import { Router }
from "express";

import {
  googleLogin
}
from "./controller";

const router = Router();

router.post(
  "/google",
  googleLogin
);

export default router;