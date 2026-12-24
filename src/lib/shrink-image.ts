import { ApiError } from "./api";

/** Large enough to read the small print of a licence. */
const DOCUMENT_SIDE = 1600;

/**
 * Makes a photo small enough to send. Drawing it again also drops hidden details
 * that phones add to photos, such as where the picture was taken.
 */
export async function shrinkImage(file: File, maxSide = DOCUMENT_SIDE): Promise<Blob> {
  let image: ImageBitmap;
  try {
    image = await createImageBitmap(file);
  } catch {
    throw new ApiError("We could not open this image. Choose a JPG, PNG or WebP file.", 0);
  }
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot prepare the image.");
  context.fillStyle = "#ffffff"; // see-through images would turn black as a JPG
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The image is empty."))), "image/jpeg", 0.85);
  });
}
