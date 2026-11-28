// Bước 1 của đăng nhập Decap CMS: chuyển hướng sang trang xin quyền của GitHub.
// Cần 2 biến môi trường trên Cloudflare Pages: GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET.
export async function onRequestGet(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/callback`;

  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", env.GITHUB_OAUTH_CLIENT_ID);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("scope", "repo,user");

  return Response.redirect(authorizeUrl.toString(), 302);
}
