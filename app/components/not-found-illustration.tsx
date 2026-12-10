import Image from "next/image";
import { connection } from "next/server";
import { randomInt } from "node:crypto";

const illustrations = ["/404-missing-page.webp", "/404-paper-plane.webp", "/404-error-report.webp"];

export async function NotFoundIllustration() {
  await connection();
  const illustration = illustrations[randomInt(illustrations.length)];

  return <Image className="lost-illustration" src={illustration} alt="" width={360} height={360} priority aria-hidden="true" />;
}
