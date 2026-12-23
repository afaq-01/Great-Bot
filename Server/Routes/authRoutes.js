import { Router } from 'express';
import { login, logOut, me, signUP } from '../Controllers/authControllers.js';
import { requireAuth } from '../Middleware/auth.js';

const authRouter = Router();

authRouter.post("/signup", signUP);
authRouter.post("/login", login);
authRouter.post("/logout",logOut);
authRouter.get("/me", requireAuth, me);

export default authRouter;