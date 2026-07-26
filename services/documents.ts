import { api } from "@/lib/api";

export async function uploadDocument(file: any) {
  console.log("========== IMAGE ==========");
  console.log(file);

  const formData = new FormData();

  formData.append(
    "file",
    {
      uri: file.uri,
      name: file.fileName ?? file.name ?? "image.jpg",
      type: file.mimeType ?? file.type ?? "image/jpeg",
    } as any,
  );

  const response = await api.post(
    "/documents/upload",
    formData,
    {
      transformRequest: (data) => data,
      headers: {
        Accept: "application/json",
      },
    },
  );

  return response.data;
}