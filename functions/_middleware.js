// functions/_middleware.js
export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  // 1. 放行静态资源（图片、CSS等），但注意不要放行 html
  if (url.pathname !== '/' && !url.pathname.endsWith('.html')) {
    return next();
  }

  // 2. 检查是否有 Auth 请求头
  const authHeader = request.headers.get("Authorization");
  
  // 这里的账号密码你可以自己改：admin / 123456
  const expectedAuth = "Basic " + btoa("admin:123456"); 

  if (authHeader !== expectedAuth) {
    // 如果没输入密码，直接弹窗拦截，连源码都不给看
    return new Response("需要验证身份", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="CodeGate 私人领域"',
      },
    });
  }

  // 密码正确，放行网页
  return next();
}
