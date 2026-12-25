import "server-only";
import postgres from "postgres";

// نؤجل الاتصال حتى أول استعلام. لا نحتاج قاعدة حية أثناء بناء الصفحات الثابتة.
function createClient() {
  if (!process.env.DATABASE_URL) throw new Error("Missing DATABASE_URL");
  return postgres(process.env.DATABASE_URL, {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
  });
}
let client: ReturnType<typeof createClient> | undefined;
export function database() {
  client ??= createClient();
  return client;
}
