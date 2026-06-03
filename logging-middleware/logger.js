const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2NzZTE5MEBjZ2NqaGFuamVyaS5pbiIsImV4cCI6MTc4MDQ4MTE4OCwiaWF0IjoxNzgwNDgwMjg4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZmZiZTQzYmItZTdjOC00MTliLWFjMTMtMmFiOTNhMjdmZWY3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGlsam90IHNpbmdoIiwic3ViIjoiNTY4NDQyZjItNGY0NS00YjQ1LWJiODctYjBhZGU4ZjExNDRlIn0sImVtYWlsIjoiMjNjc2UxOTBAY2djamhhbmplcmkuaW4iLCJuYW1lIjoiZGlsam90IHNpbmdoIiwicm9sbE5vIjoiMjMzMDA5NSIsImFjY2Vzc0NvZGUiOiJud3dzS3giLCJjbGllbnRJRCI6IjU2ODQ0MmYyLTRmNDUtNGI0NS1iYjg3LWIwYWRlOGYxMTQ0ZSIsImNsaWVudFNlY3JldCI6Im51VEN6RXZma0ZKQ3JVQ3IifQ.ogcZrD-YxcAANTuPLLdmghbN0-1DKHh6L4ddxtlp9Y4";

export async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          stack: stack || "N/A",
          level: level || "INFO",
          package: packageName || "notification_app_fe",
          message: message || "No message provided",
        }),
      }
    );

    if (!response.ok) {
      return { error: true, status: response.status };
    }

    return await response.json();
  } catch (error) {
    return { error: true, message: error.message };
  }
}
