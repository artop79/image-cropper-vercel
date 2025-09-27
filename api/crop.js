import sharp from "sharp";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    const cropped = await sharp(buffer)
      .resize(1080, 1440, { fit: "cover" })
      .toBuffer();

    res.setHeader("Content-Type", "image/jpeg");
    res.send(cropped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Image processing failed" });
  }
}


