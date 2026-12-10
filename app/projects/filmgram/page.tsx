import { permanentRedirect } from "next/navigation";

export default function FormerProjectUrl() {
  permanentRedirect("/projects?project=housecut");
}
