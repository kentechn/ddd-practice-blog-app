import { Hono } from "hono";
import { addCommentUseCase } from "../../application/article/usecases/index.js";

const articleRouter = new Hono();


articleRouter.post("/:id/comments", async (c) => {
  const articleId = c.req.param("id");
  const userId = c.req.header("user-id");
  const { content } = await c.req.json();

  if (!userId) {
    return c.json({ message: "Unauthorized" }, 401);
  }
  
  const result = await addCommentUseCase.execute({
    articleId,
    userId,
    content,
  });

  const body = {
    id: result.id,
    content: result.content,
  };

  return c.json(body);
});

export default articleRouter;
