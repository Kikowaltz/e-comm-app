export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  const backendUrl = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");
  return `${backendUrl}${path.startsWith("/") ? "" : "/"}${path}`;
};
